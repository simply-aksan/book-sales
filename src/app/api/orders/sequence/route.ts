import { NextResponse, type NextRequest } from "next/server";
import type { PurchaseMode } from "@/components/CheckoutContext";
import {
  resolveAuthoritativeUnitPrice,
  resolveCatalogEntry,
} from "@/lib/catalog";
import { validateOrderInput } from "@/lib/order-security";
import {
  hashClientIdentifier,
  logAuditEvent,
} from "@/lib/server/audit-logger";
import {
  allocateMonthlyOrderSequence,
  checkSequenceRateLimit,
} from "@/lib/server/order-sequence";

const MAX_BODY_BYTES = 4096;
const ALLOWED_MODES = new Set<PurchaseMode>([
  "book-only",
  "training-online",
  "training-offline",
]);

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients / curl without Origin header

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const clientIp = extractClientIp(request);

  if (!isSameOriginRequest(request)) {
    logAuditEvent({
      eventType: "security_rate_limit",
      action: "origin_check",
      result: "blocked",
      actorIdentifier: clientIp,
      metadata: { reason: "cross_origin_rejected" },
    });
    return NextResponse.json(
      { error: "Permintaan lintas domain tidak diizinkan." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type harus application/json." },
      { status: 415, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rateResult = await checkSequenceRateLimit(
    hashClientIdentifier(clientIp)
  );
  if (!rateResult.allowed) {
    logAuditEvent({
      eventType: "security_rate_limit",
      action: "allocate_order_code",
      result: "blocked",
      actorIdentifier: clientIp,
      metadata: { retryAfterSec: rateResult.retryAfterSec },
    });
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan pemesanan. Silakan tunggu beberapa saat.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateResult.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Gagal membaca isi permintaan." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Ukuran data pesanan tidak valid." },
      { status: 413, headers: { "Cache-Control": "no-store" } }
    );
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid object");
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Format JSON pesanan tidak valid." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const itemId = typeof payload.itemId === "string" ? payload.itemId.trim() : "";
  const entry = resolveCatalogEntry(itemId);
  if (!entry) {
    logAuditEvent({
      eventType: "validation_error",
      action: "allocate_order_code",
      result: "rejected",
      actorIdentifier: clientIp,
      metadata: { reason: "unknown_item_id" },
    });
    return NextResponse.json(
      { error: "Produk yang dipilih tidak ditemukan di katalog resmi." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const requestedMode =
    typeof payload.purchaseMode === "string" &&
    ALLOWED_MODES.has(payload.purchaseMode as PurchaseMode)
      ? (payload.purchaseMode as PurchaseMode)
      : "book-only";

  const validation = validateOrderInput({
    itemId,
    purchaseMode: requestedMode,
    quantity: Number(payload.quantity),
    customerName:
      typeof payload.customerName === "string" ? payload.customerName : "",
    customerPhone:
      typeof payload.customerPhone === "string" ? payload.customerPhone : "",
    shippingAddress:
      typeof payload.shippingAddress === "string"
        ? payload.shippingAddress
        : "",
    notes: typeof payload.notes === "string" ? payload.notes : "",
  });

  if (!validation.valid) {
    logAuditEvent({
      eventType: "validation_error",
      action: "allocate_order_code",
      result: "rejected",
      actorIdentifier: clientIp,
      metadata: {
        itemId: entry.id,
        errorFields: Object.keys(validation.errors).join(","),
      },
    });
    return NextResponse.json(
      {
        error: "Data pesanan belum lengkap atau belum valid.",
        fields: validation.errors,
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { purchaseMode, unitPrice } = resolveAuthoritativeUnitPrice(
    entry,
    requestedMode
  );
  const totalPrice = unitPrice * validation.sanitized.quantity;

  const allocated = await allocateMonthlyOrderSequence();

  logAuditEvent({
    eventType: "order_sequence",
    action: "allocate_order_code",
    result: "success",
    actorIdentifier: clientIp,
    metadata: {
      orderCode: allocated.orderCode,
      monthKey: allocated.monthKey,
      sequence: allocated.sequence,
      itemId: entry.id,
      purchaseMode,
      quantity: validation.sanitized.quantity,
      totalPrice,
      storageMode: allocated.storageMode,
    },
  });

  return NextResponse.json(
    {
      orderCode: allocated.orderCode,
      monthKey: allocated.monthKey,
      sequence: allocated.sequence,
      itemName: entry.name,
      purchaseMode,
      unitPrice,
      totalPrice,
      storageMode: allocated.storageMode,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
