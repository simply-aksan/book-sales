import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  formatMonthlyOrderCode,
  getJakartaYearMonth,
} from "@/lib/order-security";

export type SequenceStorageMode =
  | "redis-rest"
  | "local-file"
  | "tmp-file"
  | "memory";

export interface AllocatedOrderSequence {
  orderCode: string;
  monthKey: string;
  sequence: number;
  storageMode: SequenceStorageMode;
}

const memoryCounters = new Map<string, number>();
let fileWriteQueue: Promise<void> = Promise.resolve();

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

function getRestRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? "";
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? "";

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function runRedisCommand(
  config: { url: string; token: string },
  command: (string | number)[]
): Promise<unknown> {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });

  if (!res.ok) {
    throw new Error(`Redis REST HTTP ${res.status}`);
  }

  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error) {
    throw new Error(data.error);
  }
  return data.result;
}

async function incrementCounterInFile(
  filePath: string,
  monthKey: string
): Promise<number> {
  let nextValue = 1;

  const task = fileWriteQueue.then(async () => {
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    let data: Record<string, number> = {};
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [k, v] of Object.entries(parsed)) {
          if (typeof v === "number" && Number.isFinite(v) && v >= 0) {
            data[k] = Math.floor(v);
          }
        }
      }
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") {
        // Corrupt file fallback: start clean rather than crashing checkout
        data = {};
      }
    }

    const current = data[monthKey] ?? 0;
    nextValue = current + 1;
    data[monthKey] = nextValue;

    const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmpPath, filePath);
  });

  // Prevent a single failed write from poisoning subsequent operations in queue
  fileWriteQueue = task.catch(() => {});
  await task;

  return nextValue;
}

/**
 * Allocates the next sequential order number starting at 0001 for the
 * current Asia/Jakarta month (`YYYY-MM`).
 */
export async function allocateMonthlyOrderSequence(
  now: Date = new Date()
): Promise<AllocatedOrderSequence> {
  const { monthKey } = getJakartaYearMonth(now);

  // 1. Distributed atomic counter via Vercel KV / Upstash Redis REST if configured
  const redis = getRestRedisConfig();
  if (redis) {
    try {
      const key = `alc:order_seq:${monthKey}`;
      const raw = await runRedisCommand(redis, ["INCR", key]);
      const sequence = Number(raw);
      if (Number.isInteger(sequence) && sequence >= 1) {
        if (sequence === 1) {
          // Retain monthly counter for ~400 days
          void runRedisCommand(redis, ["EXPIRE", key, 34560000]).catch(() => {});
        }
        return {
          orderCode: formatMonthlyOrderCode(monthKey, sequence),
          monthKey,
          sequence,
          storageMode: "redis-rest",
        };
      }
    } catch {
      // Fall through cleanly to local persistence if transient Redis failure occurs
    }
  }

  // 2. Persistent local file counter (ideal for Node server / local dev / VPS)
  const localPath = path.join(process.cwd(), ".data", "order-sequence.json");
  try {
    const sequence = await incrementCounterInFile(localPath, monthKey);
    return {
      orderCode: formatMonthlyOrderCode(monthKey, sequence),
      monthKey,
      sequence,
      storageMode: "local-file",
    };
  } catch {
    // Read-only filesystem (e.g. serverless production without KV): try OS tmpdir
  }

  // 3. Ephemeral OS tmpdir counter fallback
  const tmpPath = path.join(os.tmpdir(), "ayat-learning-order-sequence.json");
  try {
    const sequence = await incrementCounterInFile(tmpPath, monthKey);
    return {
      orderCode: formatMonthlyOrderCode(monthKey, sequence),
      monthKey,
      sequence,
      storageMode: "tmp-file",
    };
  } catch {
    // Fall through to in-memory counter
  }

  // 4. Last-resort process memory counter
  const next = (memoryCounters.get(monthKey) ?? 0) + 1;
  memoryCounters.set(monthKey, next);
  return {
    orderCode: formatMonthlyOrderCode(monthKey, next),
    monthKey,
    sequence: next,
    storageMode: "memory",
  };
}

/**
 * Sliding-window rate limit guard to prevent automated flooding of sequence numbers.
 */
export async function checkSequenceRateLimit(
  actorKey: string,
  limit = 15,
  windowMs = 60_000
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const redis = getRestRedisConfig();
  if (redis) {
    try {
      const rlKey = `alc:rl:${actorKey}`;
      const count = Number(await runRedisCommand(redis, ["INCR", rlKey]));
      if (count === 1) {
        await runRedisCommand(redis, [
          "PEXPIRE",
          rlKey,
          windowMs,
        ]);
      }
      if (count > limit) {
        return { allowed: false, retryAfterSec: Math.ceil(windowMs / 1000) };
      }
      return { allowed: true, retryAfterSec: 0 };
    } catch {
      // Fallback to in-memory limiter below
    }
  }

  const now = Date.now();
  // Periodic prune to avoid unbounded map growth
  if (rateBuckets.size > 500) {
    for (const [k, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(k);
    }
  }

  const existing = rateBuckets.get(actorKey);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(actorKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  existing.count += 1;
  if (existing.count > limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}
