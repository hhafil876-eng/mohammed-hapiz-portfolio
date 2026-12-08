import { useState, useEffect, useLayoutEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { usePortfolioMotion } from './utils/usePortfolioMotion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import CustomCursor from './components/CustomCursor'
import { cyberAudio } from './utils/audio'
import './glass-effects.css'

export default function App() {
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [effectsEnabled, setEffectsEnabled] = useState(() => {
    try { return localStorage.getItem('portfolio-effects') !== 'off' } catch { return true }
  })
  useLayoutEffect(() => {
    document.documentElement.dataset.effects = effectsEnabled ? 'on' : 'off'
    try { localStorage.setItem('portfolio-effects', effectsEnabled ? 'on' : 'off') } catch { /* Storage can be unavailable. */ }
    return () => { delete document.documentElement.dataset.effects }
  }, [effectsEnabled])
  usePortfolioMotion(effectsEnabled)

  useEffect(() => {
    // Native fragment navigation can precede React mounting and font layout.
    let cancelled = false
    const alignAnchor = () => {
      const id = window.location.hash.slice(1)
      if (!cancelled && id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }
    document.fonts.ready.then(() => requestAnimationFrame(alignAnchor))
    window.addEventListener('hashchange', alignAnchor)
    return () => { cancelled = true; window.removeEventListener('hashchange', alignAnchor) }
  }, [])

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    cyberAudio.playClick()
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F3F4F6] relative selection:bg-[#FFD600]/25 selection:text-white overflow-x-clip">
      <Navbar />
      <CustomCursor />
      <div className="glass-atmosphere" aria-hidden="true" />

      <ErrorBoundary>
        <main id="main-content" className="relative z-10">
          <section id="home" aria-label="Hero Introduction">
            <Hero effectsEnabled={effectsEnabled} />
          </section>

          <section id="about" aria-label="About Mohammed Hapiz">
            <About />
          </section>

          <section id="skills" aria-label="Technical Capabilities">
            <Skills />
          </section>

          <section id="projects" aria-label="Featured Engineering Projects">
            <Projects />
          </section>

          <section id="experience" aria-label="Experience and Trajectory">
            <Experience />
          </section>

          <section id="achievements" aria-label="Key Milestones and Leadership">
            <Achievements />
          </section>

          <section id="contact" aria-label="Contact and Collaboration Portal">
            <Contact />
          </section>
        </main>
      </ErrorBoundary>

      <Footer />
      <button className="effects-toggle" aria-pressed={effectsEnabled} onClick={() => setEffectsEnabled(value => !value)}>
        <span aria-hidden="true" /> Effects {effectsEnabled ? 'on' : 'off'}
      </button>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.22 }}
            onClick={scrollToTop}
            onMouseEnter={() => cyberAudio.playHover()}
            title="Scroll to top of page"
            aria-label="Scroll to top of page"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-[#121418] border border-white/15 hover:border-[#FFD600] text-[#FFD600] hover:text-[#FFE45C] shadow-lg flex items-center justify-center transition-colors cursor-pointer group"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
