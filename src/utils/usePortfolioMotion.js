import { useEffect } from 'react'
import { motionTokens, shouldAnimate } from './motionTokens'

function revealStyle(element) {
  if (element.querySelector('h2')) return 'up'
  const section = element.closest('section')
  const index = [...(section?.querySelectorAll('.pro-box, .pro-box-static, .exp-entry') || [])].indexOf(element)
  switch (section?.id) {
    case 'about': return element.classList.contains('group') ? 'right' : 'left'
    case 'skills': return element.classList.contains('detail-panel') ? 'pop' : 'left'
    case 'projects': return index % 2 === 0 ? 'left' : 'right'
    case 'experience': return index % 2 === 0 ? 'right' : 'left'
    case 'achievements': return 'pop'
    case 'contact': return element.classList.contains('contact-form-col') ? 'right' : 'left'
    default: return 'up'
  }
}

function revealFrames(element) {
  const kind = element.dataset.scrollReveal
  const distance = window.innerWidth < 768 ? 18 : 44
  // Settle into the current hover state instead of snapping when the reveal ends.
  const resting = getComputedStyle(element).translate
  const end = { translate: resting === 'none' ? '0 0' : resting, scale: '1', opacity: 1 }
  if (kind === 'pop') return [
    { translate: '0 16px', scale: '.92', opacity: 0, offset: 0 },
    { translate: '0 -2px', scale: '1.012', opacity: 1, offset: .72 },
    { ...end, offset: 1 },
  ]
  const start = kind === 'left' ? `${-distance}px 0` : kind === 'right' ? `${distance}px 0` : '0 30px'
  return [{ translate: start, scale: '1', opacity: 0 }, end]
}

// Tracks pointer coordinates on plain boxes for subtle edge/surface sheen
// Content stays visible by default; fades only run when a reveal actually starts.
export function usePortfolioMotion(effectsEnabled) {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    const running = new Set()
    let observer
    let resetObserver
    let mutations
    let observed = new WeakSet()
    let frame = 0
    let activeBox = null
    let point = null

    const clearBox = () => {
      cancelAnimationFrame(frame)
      frame = 0
      activeBox?.style.removeProperty('--mx')
      activeBox?.style.removeProperty('--my')
      activeBox = null
    }

    const configure = () => {
      observer?.disconnect()
      resetObserver?.disconnect()
      mutations?.disconnect()
      observed = new WeakSet()
      running.forEach((a) => a.cancel())
      running.clear()
      clearBox()

      if (!shouldAnimate() || !('IntersectionObserver' in window) || !Element.prototype.animate) return

      const revealed = new WeakSet()
      observer = new IntersectionObserver(
        (entries) => {
          entries.filter(entry => entry.isIntersecting).forEach(({ target }, index) => {
            if (revealed.has(target)) return
            revealed.add(target)
            const anim = target.animate(
              revealFrames(target),
              { duration: target.dataset.scrollReveal === 'pop' ? 620 : 720, delay: Math.min(index * 65, 195), fill: 'backwards', easing: motionTokens.easing.smooth }
            )
            anim.id = 'portfolio-scroll-reveal'
            running.add(anim)
            anim.finished.then(() => running.delete(anim)).catch(() => {})
          })
        },
        { threshold: [0, 0.06] }
      )
      // Re-arm outside the reveal's travel distance to avoid flicker at the edge.
      resetObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) revealed.delete(entry.target)
        }
      }, { rootMargin: '80px' })

      const selector = '.reveal-box, .pro-box, .pro-box-static'
      const observeCards = (root) => {
        if (!(root instanceof Element)) return
        const candidates = root.matches(selector) ? [root] : root.querySelectorAll(selector)
        candidates.forEach((el) => {
          // Avoid doubling parent/child reveals and the hero's entrance animations.
          if (observed.has(el) || el.closest('#home') || el.parentElement?.closest('.reveal-box, .pro-box, .pro-box-static')) return
          observed.add(el)
          el.dataset.scrollReveal = revealStyle(el)
          observer.observe(el)
          resetObserver.observe(el)
        })
      }
      const main = document.querySelector('main')
      if (!main) return
      observeCards(main)
      mutations = new MutationObserver(records => {
        for (const record of records) record.addedNodes.forEach(observeCards)
      })
      mutations.observe(main, { childList: true, subtree: true })
    }

    const onPointerMove = (e) => {
      if (!fine.matches || !shouldAnimate() || e.pointerType !== 'mouse') return
      const next = e.target.closest?.('.pro-box, .pro-box-static') || null
      if (next !== activeBox) {
        clearBox()
        activeBox = next
      }
      if (!activeBox) return
      point = { x: e.clientX, y: e.clientY }
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (!activeBox || !point) return
        const rect = activeBox.getBoundingClientRect()
        activeBox.style.setProperty('--mx', `${point.x - rect.left}px`)
        activeBox.style.setProperty('--my', `${point.y - rect.top}px`)
      })
    }

    configure()
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', clearBox)
    window.addEventListener('scroll', clearBox, { passive: true })
    reduce.addEventListener('change', configure)
    fine.addEventListener('change', clearBox)
    window.addEventListener('blur', clearBox)

    return () => {
      observer?.disconnect()
      resetObserver?.disconnect()
      mutations?.disconnect()
      running.forEach((a) => a.cancel())
      clearBox()
      document.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', clearBox)
      window.removeEventListener('scroll', clearBox)
      reduce.removeEventListener('change', configure)
      fine.removeEventListener('change', clearBox)
      window.removeEventListener('blur', clearBox)
    }
  }, [effectsEnabled])
}
