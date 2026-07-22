/**
 * Rate limiting basique en mémoire (par instance serveur).
 * Suffisant pour freiner les abus simples sur un petit site.
 * ⚠️ En production multi-instances (serverless scalé), remplacez ceci
 * par un store partagé (ex: Upstash Redis) pour un vrai rate limiting global.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5; // 5 soumissions / 10 min / IP / formulaire

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (bucket.count >= MAX_REQUESTS) {
    return true;
  }

  bucket.count += 1;
  return false;
}

/** Nettoyage périodique pour éviter une fuite mémoire sur les longues durées de vie du process. */
export function pruneRateLimitBuckets(): void {
  const now = Date.now();
  for (const [key, bucket] of buckets.entries()) {
    if (now > bucket.resetAt) buckets.delete(key);
  }
}
