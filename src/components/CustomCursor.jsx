import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './CustomCursor.css'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  useEffect(() => {
    const cursor = cursorRef.current
    const root = document.documentElement
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    let x = 0, y = 0, px = 0, py = 0, raf = 0, shown = false
    const hide = () => {
      shown = false
      cursor.dataset.pressed = 'false'
      cursor.hidden = true
      root.classList.remove('custom-cursor-active')
      cancelAnimationFrame(raf)
      raf = 0
    }
    const draw = () => {
      raf = 0
      if (!shown) return
      const ease = 1 // Keep the arrow tip precisely at the click position.
      px += (x - px) * ease
      py += (y - py) * ease
      cursor.style.transform = `translate3d(${px}px,${py}px,0)`
      cursor.hidden = false
      // Native cursor is hidden only after the reticle is positioned and styled.
      if (getComputedStyle(cursor).position === 'fixed' && getComputedStyle(cursor).display !== 'none') root.classList.add('custom-cursor-active')
      if (Math.abs(x - px) + Math.abs(y - py) > .1) raf = requestAnimationFrame(draw)
    }
    const updateTarget = target => {
      if (!target?.closest || target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),iframe')) return hide()
      cursor.dataset.interactive = Boolean(target.closest('a[href],button:not(:disabled),summary,[role=button]:not([aria-disabled="true"]),[role=tab]'))
    }
    const move = e => {
      if (!fine.matches || e.pointerType !== 'mouse') return hide()
      x = e.clientX; y = e.clientY
      if (!shown) { px = x; py = y }
      shown = true
      updateTarget(e.target)
      if (shown && !raf) raf = requestAnimationFrame(draw)
    }
    const scroll = () => { if (shown) updateTarget(document.elementFromPoint(x, y)) }
    const visibility = () => { if (document.hidden) hide() }
    const press = () => { if (shown) cursor.dataset.pressed = 'true' }
    const release = () => { cursor.dataset.pressed = 'false' }
    const events = [[document, 'pointermove', move], [document, 'pointerover', move],
      [document, 'pointerdown', press], [document, 'pointerup', release], [document, 'pointercancel', hide],
      [document, 'scroll', scroll], [document, 'keydown', hide], [window, 'blur', hide],
      [document.documentElement, 'pointerleave', hide], [document, 'visibilitychange', visibility]]
    events.forEach(([target, name, fn]) => target.addEventListener(name, fn, { passive: true }))
    fine.addEventListener('change', hide)
    return () => { hide(); events.forEach(([target, name, fn]) => target.removeEventListener(name, fn)); fine.removeEventListener('change', hide) }
  }, [])
  return createPortal(
    <div ref={cursorRef} className="jarvis-cursor" hidden aria-hidden="true">
      <svg className="gold-cursor-arrow" viewBox="0 0 110 128" fill="none" focusable="false">
        <defs>
          <linearGradient id="cursor-gold-face" x1="18" y1="12" x2="80" y2="111" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fffbd0" />
            <stop offset=".33" stopColor="#ffed9a" />
            <stop offset=".53" stopColor="#e9bb4b" />
            <stop offset=".66" stopColor="#a36b12" />
            <stop offset=".78" stopColor="#f5d478" />
            <stop offset="1" stopColor="#b57a1b" />
          </linearGradient>
          <linearGradient id="cursor-gold-edge" x1="8" y1="6" x2="93" y2="118" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff5b3" />
            <stop offset=".23" stopColor="#65400c" />
            <stop offset=".47" stopColor="#e8bd58" />
            <stop offset=".68" stopColor="#543005" />
            <stop offset="1" stopColor="#ffe496" />
          </linearGradient>
        </defs>
        <path d="M4 4 105 57 104 65 75 73 95 109 94 118 76 125 53 89 22 120 17 112Z" fill="url(#cursor-gold-edge)" stroke="#4e3008" strokeWidth="2" strokeLinejoin="round" />
        <path d="M4 4 105 57 69 67 94 109 76 117 52 80 20 112Z" fill="url(#cursor-gold-face)" stroke="#ffedab" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12 24 102 52 75 78 111 87 107 64 64 94 56Z" stroke="#8b5b14" strokeOpacity=".7" strokeWidth="1.2" />
        <path d="M4 4 20 112M20 112 52 80M69 67 105 57M76 117 94 109" stroke="#fff8d6" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M22 120 20 112M76 125 76 117M94 118 94 109" stroke="#d8ab45" strokeWidth="1.2" />
      </svg>
    </div>, document.body
  )
}
