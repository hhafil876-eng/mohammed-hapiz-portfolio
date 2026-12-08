export const motionTokens = {
  duration: { instant: 80, fast: 180, normal: 350, slow: 600 },
  easing: { smooth: 'cubic-bezier(.22,1,.36,1)' },
  distance: { small: 8, medium: 16 },
  scrub: { response: 65, frameRate: 24 },
}

export function shouldAnimate() {
  if (typeof window === 'undefined') return false
  const preference = document.documentElement.dataset.effects
  if (preference) return preference === 'on'
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData
}
