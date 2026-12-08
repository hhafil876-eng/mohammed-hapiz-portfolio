import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motionTokens } from '../utils/motionTokens'

// The supplied 3.92s clip already contains a complete brain. These are interface
// chapters, timed to its increasing neural brightness and orbiting connections.
export const CHAPTERS = [
  { start: 0, label: 'INITIALIZING SYSTEM', title: 'Intelligence,', accent: 'in motion.', detail: 'A scroll-driven exploration of code, intelligence & craft.' },
  { start: .15, label: 'NEURAL NETWORK ACTIVE', title: 'Connections', accent: 'come alive.', detail: 'Follow the signal. Every connection opens a possibility.' },
  { start: .30, label: 'INTELLIGENCE CORE DETECTED', title: 'The intelligence', accent: 'core.', detail: 'A closer look at the systems behind the experience.' },
  { start: .50, label: 'SYSTEMS SYNCHRONIZED', title: 'Ideas become', accent: 'systems.', detail: 'Engineering, artificial intelligence and creative technology.' },
  { start: .70, label: 'IDENTITY VERIFIED', title: 'MOHAMMED', accent: 'HAPIZ.', detail: 'Computer Science Engineer | AI & Digital Solutions.' },
  { start: .90, label: 'SYSTEM ONLINE', title: 'Ready to', accent: 'build what’s next.', detail: 'Explore the work. Meet the engineer behind it.' },
]

export default function CinematicIntro() {
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const labelRef = useRef(null)
  const titleRef = useRef(null)
  const accentRef = useRef(null)
  const detailRef = useRef(null)
  const countRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const video = videoRef.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = navigator.connection
    let raf = 0, idle = 0, loadTimer = 0, decodeTimer = 0, observer
    let active = false, loaded = false, destroyed = false, staticMode = false
    let target = 0, smoothed = 0, presented = 0, previous = 0, chapter = -1
    let duration = 0, top = 0, travel = 1, requestedTime = -1
    const frameDuration = 1 / motionTokens.scrub.frameRate

    function render(progress) {
      const next = CHAPTERS.findLastIndex(item => progress >= item.start)
      root.style.setProperty('--cinema-progress', progress)
      // Counter the source's zoom-in with a restrained presentation pull-back.
      // Uniform scale only; the original aspect ratio and gold colors stay intact.
      root.style.setProperty('--cinema-scale', 1.48 - progress * .76)
      progressRef.current.style.transform = `scaleX(${progress})`
      countRef.current.textContent = `${String(next + 1).padStart(2, '0')} / 06`
      root.dataset.progress = progress.toFixed(4)
      if (next === chapter) return
      chapter = next
      root.dataset.stage = next + 1
      labelRef.current.textContent = CHAPTERS[next].label
      titleRef.current.textContent = CHAPTERS[next].title
      accentRef.current.textContent = CHAPTERS[next].accent
      detailRef.current.textContent = CHAPTERS[next].detail
      if (!staticMode && !reduced.matches) {
        for (const el of [titleRef.current, accentRef.current, detailRef.current]) {
          el.getAnimations().forEach(animation => animation.cancel())
          el.animate([{ opacity: .6, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
            { duration: motionTokens.duration.normal, easing: motionTokens.easing.smooth })
        }
      }
    }

    function measure() {
      top = root.getBoundingClientRect().top + window.scrollY
      travel = Math.max(1, root.offsetHeight - root.querySelector('.cinema-screen').offsetHeight)
      onScroll()
    }

    function wake() {
      if (!raf && active && !staticMode && !document.hidden) raf = requestAnimationFrame(tick)
    }

    function tick(now) {
      raf = 0
      if (!active || staticMode || document.hidden || destroyed) return
      const elapsed = Math.min(64, previous ? now - previous : 16)
      previous = now
      smoothed += (target - smoothed) * (1 - Math.exp(-elapsed / motionTokens.scrub.response))
      if (Math.abs(target - smoothed) < .001) smoothed = target
      if (loaded && !video.seeking) {
        const time = Math.min(duration, Math.round(smoothed * duration / frameDuration) * frameDuration)
        if (Math.abs(time - video.currentTime) > frameDuration / 2 && time !== requestedTime) {
          requestedTime = time
          video.currentTime = time
          clearTimeout(decodeTimer)
          decodeTimer = setTimeout(fallback, 4000)
        } else if (Math.abs(time - video.currentTime) <= frameDuration) {
          presented = video.currentTime / duration
          render(presented)
        }
      }
      // A seeked event wakes the scheduler when the decoder is busy. No perpetual
      // render loop: once the scroll target is reached, the frame stays frozen.
      if (!video.seeking && smoothed !== target) wake()
    }

    function onScroll() {
      if (staticMode) return
      const y = window.scrollY
      active = y + window.innerHeight >= top && y <= top + root.offsetHeight
      target = Math.max(0, Math.min(1, (y - top) / travel))
      if (active) { load(); wake() }
      else { cancelAnimationFrame(raf); raf = 0; previous = 0 }
    }

    function load() {
      if (staticMode || video.hasAttribute('src') || destroyed) return
      // Only one rendition is requested. Resizing never downloads a second copy.
      video.src = matchMedia('(max-width: 767px)').matches
        ? '/assets/jarvis/mobile.mp4' : '/assets/jarvis/desktop.mp4'
      video.load()
      loadTimer = setTimeout(fallback, 12000)
    }

    function ready() {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return fallback()
      clearTimeout(loadTimer)
      duration = Math.max(frameDuration, video.duration - frameDuration)
      loaded = true
      root.dataset.ready = 'true'
      video.pause()
      wake()
    }

    function seeked() {
      clearTimeout(decodeTimer)
      if (!duration || staticMode) return
      presented = Math.max(0, Math.min(1, video.currentTime / duration))
      render(presented)
      wake()
    }

    function fallback() {
      if (destroyed) return
      staticMode = true
      cancelAnimationFrame(raf)
      clearTimeout(loadTimer)
      clearTimeout(decodeTimer)
      video.pause()
      video.removeAttribute('src')
      video.load()
      loaded = false
      root.dataset.mode = 'static'
      root.dataset.ready = 'false'
      render(.75)
    }

    function configure() {
      if (reduced.matches || connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || '') || navigator.hardwareConcurrency <= 2) {
        fallback()
      } else {
        staticMode = false
        root.dataset.mode = 'scroll'
        measure()
      }
    }

    function visibility() {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; video.pause() }
      else { previous = 0; onScroll() }
    }

    video.addEventListener('loadeddata', ready)
    video.addEventListener('seeked', seeked)
    video.addEventListener('error', fallback)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    document.addEventListener('visibilitychange', visibility)
    reduced.addEventListener('change', configure)
    connection?.addEventListener('change', configure)

    // A direct #contact/#projects visit should not fetch the intro's video.
    staticMode = reduced.matches || Boolean(connection?.saveData) || navigator.hardwareConcurrency <= 2 || /(^|-)2g$/.test(connection?.effectiveType || '')
    if (staticMode) fallback()
    else {
      render(0)
      top = root.getBoundingClientRect().top + window.scrollY
      travel = Math.max(1, root.offsetHeight - root.querySelector('.cinema-screen').offsetHeight)
      const begin = () => {
        if (destroyed) return
        if ('IntersectionObserver' in window) {
          observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onScroll() }, { rootMargin: '100px' })
          observer.observe(root)
        } else onScroll()
      }
      if ('requestIdleCallback' in window) idle = requestIdleCallback(begin, { timeout: 1000 })
      else idle = setTimeout(begin, 250)
    }
    return () => {
      destroyed = true
      cancelAnimationFrame(raf)
      if ('cancelIdleCallback' in window) cancelIdleCallback(idle)
      clearTimeout(idle); clearTimeout(loadTimer); clearTimeout(decodeTimer)
      observer?.disconnect()
      video.removeEventListener('loadeddata', ready)
      video.removeEventListener('seeked', seeked)
      video.removeEventListener('error', fallback)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      document.removeEventListener('visibilitychange', visibility)
      reduced.removeEventListener('change', configure)
      connection?.removeEventListener('change', configure)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [])

  return (
    <section ref={rootRef} id="cinematic" className="cinema" data-mode="scroll" data-stage="1" aria-label="Cinematic introduction">
      <div className="cinema-screen">
        <h1 className="sr-only">Mohammed Hapiz — Computer Science Engineer, AI &amp; Digital Solutions</h1>
        <div className="cinema-media" aria-hidden="true">
          <img className="cinema-poster" src="/assets/jarvis/poster.webp" width="1280" height="720" fetchPriority="high" alt="" />
          <video ref={videoRef} className="cinema-video" preload="none" muted playsInline disablePictureInPicture tabIndex={-1} aria-hidden="true" />
        </div>
        <div className="cinema-shade" aria-hidden="true" />
        <div className="cinema-topline">
          <span><i /> NEURAL INTERFACE <span className="cinema-edition">/ MH.01</span></span>
          <a href="#home" className="cinema-skip">Skip intro <ArrowUpRight size={14} /></a>
        </div>
        <div className="cinema-coordinate" aria-hidden="true">HUMAN CREATIVITY<br />MACHINE INTELLIGENCE</div>
        <div className="cinema-copy">
          <p className="cinema-status"><span className="cinema-status-line" /><span ref={labelRef}>{CHAPTERS[0].label}</span></p>
          <p className="cinema-title"><span ref={titleRef}>{CHAPTERS[0].title}</span><em ref={accentRef}>{CHAPTERS[0].accent}</em></p>
          <p ref={detailRef} className="cinema-detail">{CHAPTERS[0].detail}</p>
        </div>
        <div className="cinema-bottom">
          <a href="#home" className="cinema-enter">Explore portfolio <ArrowDown size={15} /></a>
          <span className="cinema-scroll-note">SCROLL TO ADVANCE <span>↕</span></span>
          <span ref={countRef} className="cinema-count">01 / 06</span>
        </div>
        <div className="cinema-progress" aria-hidden="true"><i ref={progressRef} /></div>
      </div>
    </section>
  )
}
