export function fenToYuan(fen: number): number {
  return fen / 100
}

export function formatFen(fen: number): string {
  return `¥${fenToYuan(fen).toFixed(2)}`
}

export function formatFenCompact(fen: number): string {
  const yuan = fenToYuan(fen)
  return Number.isInteger(yuan) ? `¥${yuan}` : formatFen(fen)
}
