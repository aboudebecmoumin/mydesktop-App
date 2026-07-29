/** Minimal, dependency-free validation helpers for API input hardening. */

export function asString(
  value: unknown,
  { max = 2000 }: { max?: number } = {},
): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

export function isOneOf<T extends readonly string[]>(
  value: unknown,
  allowed: T,
): value is T[number] {
  return typeof value === "string" && (allowed as readonly string[]).includes(value);
}

/** Very permissive phone sanitiser: keeps digits, spaces and + only. */
export function sanitizePhone(value: unknown): string | null {
  const str = asString(value, { max: 40 });
  if (!str) return null;
  const cleaned = str.replace(/[^\d+\s()-]/g, "").trim();
  return cleaned || null;
}
