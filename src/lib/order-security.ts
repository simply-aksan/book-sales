export const MAX_ORDER_QUANTITY = 20;

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const WHATSAPP_FORMAT_RE = /[*_~`]/g;

/**
 * Sanitizes single-line untrusted input so it cannot break line-oriented
 * templates (like WhatsApp messages) or spoof markdown emphasis.
 */
export function sanitizeSingleLine(value: string, maxLength = 120): string {
  return value
    .replace(CONTROL_CHARS_RE, " ")
    .replace(/[\r\n]+/g, " ")
    .replace(WHATSAPP_FORMAT_RE, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multi-line user text while preserving clean line breaks and
 * stripping control characters and WhatsApp formatting markers.
 */
export function sanitizeMultiline(value: string, maxLength = 500): string {
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(/\r\n?/g, "\n")
    .replace(WHATSAPP_FORMAT_RE, "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n")
    .slice(0, maxLength);
}

/**
 * Restricts UTM tracking values to safe printable tokens to avoid
 * URL-parameter injection into WhatsApp order templates.
 */
export function sanitizeUtmValue(raw: string | null | undefined): string {
  if (!raw) return "";
  return raw
    .replace(/[^a-zA-Z0-9 ._\-/]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

export interface PhoneValidationResult {
  valid: boolean;
  digits: string;
  normalized: string;
  error?: string;
}

/**
 * Validates customer WhatsApp / phone numbers (9 to 15 digits, rejects dummy
 * repeating digits and unexpected characters).
 */
export function validateCustomerPhone(raw: string): PhoneValidationResult {
  const trimmed = sanitizeSingleLine(raw, 30);
  if (!trimmed) {
    return {
      valid: false,
      digits: "",
      normalized: "",
      error: "Masukkan nomor WhatsApp aktif (minimal 9 digit).",
    };
  }

  if (!/^[0-9+\-\s().]+$/.test(trimmed)) {
    return {
      valid: false,
      digits: "",
      normalized: trimmed,
      error: "Nomor WhatsApp hanya boleh berisi angka dan tanda +, -, spasi.",
    };
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) {
    return {
      valid: false,
      digits,
      normalized: trimmed,
      error: "Nomor WhatsApp harus terdiri dari 9 hingga 15 digit.",
    };
  }

  if (/^(\d)\1+$/.test(digits)) {
    return {
      valid: false,
      digits,
      normalized: trimmed,
      error: "Masukkan nomor WhatsApp yang valid dan dapat dihubungi.",
    };
  }

  return {
    valid: true,
    digits,
    normalized: trimmed,
  };
}

export interface OrderValidationInput {
  itemId: string;
  purchaseMode: "book-only" | "training-online" | "training-offline";
  quantity: number;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  notes?: string;
}

export interface OrderValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: {
    customerName: string;
    customerPhone: string;
    shippingAddress: string;
    notes: string;
    quantity: number;
  };
}

export function validateOrderInput(
  input: OrderValidationInput
): OrderValidationResult {
  const errors: Record<string, string> = {};

  const customerName = sanitizeSingleLine(input.customerName ?? "", 100);
  if (customerName.length < 2) {
    errors.customerName = "Tuliskan nama lengkap penerima paket.";
  }

  const phoneCheck = validateCustomerPhone(input.customerPhone ?? "");
  if (!phoneCheck.valid && phoneCheck.error) {
    errors.customerPhone = phoneCheck.error;
  }

  const shippingAddress = sanitizeMultiline(input.shippingAddress ?? "", 320);
  if (shippingAddress.replace(/\s+/g, "").length < 10) {
    errors.shippingAddress =
      "Lengkapi alamat pengiriman termasuk kecamatan dan kota.";
  }

  const notes = sanitizeSingleLine(input.notes ?? "", 160);

  const rawQty = Number(input.quantity);
  const quantity = Number.isInteger(rawQty)
    ? Math.min(MAX_ORDER_QUANTITY, Math.max(1, rawQty))
    : 1;
  if (!Number.isInteger(rawQty) || rawQty < 1 || rawQty > MAX_ORDER_QUANTITY) {
    errors.quantity = `Jumlah paket harus antara 1 hingga ${MAX_ORDER_QUANTITY}.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      customerName,
      customerPhone: phoneCheck.normalized,
      shippingAddress,
      notes,
      quantity,
    },
  };
}

/**
 * Computes current Year-Month in Asia/Jakarta (WIB, UTC+7) so monthly
 * sequence numbers reset reliably at midnight WIB on the 1st of each month.
 */
export function getJakartaYearMonth(date: Date = new Date()): {
  year: string;
  month: string;
  monthKey: string;
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  return {
    year,
    month,
    monthKey: `${year}-${month}`,
  };
}

/**
 * Formats an atomic monthly sequence number into `ALC-YYYY-MM-0001`.
 */
export function formatMonthlyOrderCode(
  monthKey: string,
  sequence: number
): string {
  const safeSeq = Math.max(1, Math.floor(sequence));
  return `ALC-${monthKey}-${String(safeSeq).padStart(4, "0")}`;
}
