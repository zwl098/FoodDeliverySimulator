export function createId(prefix: string): string {
  const rand = globalThis.crypto.randomUUID()
  return `${prefix}_${rand}`
}
