import { createHash } from "node:crypto";

export type AuditEventType =
  | "order_sequence"
  | "security_rate_limit"
  | "validation_error";

export type AuditResult = "success" | "rejected" | "blocked" | "error";

export interface AuditLogEntry {
  timestamp: string;
  service: string;
  event_type: AuditEventType;
  action: string;
  result: AuditResult;
  actor_hash: string;
  metadata: Record<string, string | number | boolean>;
  prev_hash: string | null;
  hash: string;
}

const SERVICE_NAME = "ayat-learning-center";
let lastHash: string | null = null;

/**
 * Produces a non-reversible truncated hash of an IP/client identifier
 * so audit logs never store raw PII.
 */
export function hashClientIdentifier(rawIdentifier: string): string {
  return createHash("sha256")
    .update(`${SERVICE_NAME}:${rawIdentifier}`)
    .digest("hex")
    .slice(0, 16);
}

/**
 * Emits structured JSON audit log lines with tamper-evident hash chaining.
 * Strictly avoids logging personal data (names, phone numbers, addresses).
 */
export function logAuditEvent(params: {
  eventType: AuditEventType;
  action: string;
  result: AuditResult;
  actorIdentifier: string;
  metadata?: Record<string, string | number | boolean>;
}): AuditLogEntry {
  const payload = {
    timestamp: new Date().toISOString(),
    service: SERVICE_NAME,
    event_type: params.eventType,
    action: params.action,
    result: params.result,
    actor_hash: hashClientIdentifier(params.actorIdentifier || "anonymous"),
    metadata: params.metadata ?? {},
  };

  const canonical = JSON.stringify(payload);
  const hash = createHash("sha256")
    .update(`${lastHash ?? "genesis"}:${canonical}`)
    .digest("hex");

  const entry: AuditLogEntry = {
    ...payload,
    prev_hash: lastHash,
    hash,
  };
  lastHash = hash;

  if (params.result === "blocked" || params.result === "error") {
    console.warn(JSON.stringify(entry));
  } else {
    console.info(JSON.stringify(entry));
  }

  return entry;
}
