export type FeedbackSound = 'coupon' | 'success' | 'nearby' | 'delivered'
let context: AudioContext | null = null
let lastPlayedAt = 0
const active = new Set<OscillatorNode>()
export function unlockSound(): void {
  try {
    if (!context && typeof AudioContext !== 'undefined') context = new AudioContext()
    if (context?.state === 'suspended') void context.resume().catch(() => {})
  } catch { context = null }
}
export function playFeedbackSound(kind: FeedbackSound, enabled: boolean): void {
  if (!enabled || document.visibilityState !== 'visible') return
  const now = Date.now()
  if (now - lastPlayedAt < 180) return
  unlockSound()
  const audio = context
  if (!audio || audio.state !== 'running') return
  lastPlayedAt = now
  const notes = kind === 'coupon' ? [659, 880, 1047] : kind === 'success' ? [523, 659, 784] : kind === 'nearby' ? [784, 988] : [659, 784, 1047]
  notes.forEach((frequency, index) => {
    const oscillator = audio.createOscillator()
    const gain = audio.createGain()
    const start = audio.currentTime + index * 0.075
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(0.055, start + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.17)
    oscillator.connect(gain)
    gain.connect(audio.destination)
    active.add(oscillator)
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); active.delete(oscillator) }
    oscillator.start(start)
    oscillator.stop(start + 0.18)
  })
}
export function disposeSound(): void {
  for (const oscillator of active) { try { oscillator.stop() } catch {} oscillator.disconnect() }
  active.clear()
  if (context) void context.close().catch(() => {})
  context = null
}
