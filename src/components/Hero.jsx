import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FileDown } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const ROLES = [
  'Software Engineer & Full-Stack Developer',
  'Generative AI Specialist & Prompt Architect',
  'Creative Technologist & Media Director',
]

function useTypewriter(words, enabled, speed = 60, deleteSpeed = 28, pause = 2200) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!enabled) return
    if (isPaused) {
      const t = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pause)
      return () => clearTimeout(t)
    }
    const word = words[wordIdx]
    if (!isDeleting && display.length === word.length) {
      setIsPaused(true)
      return
    }
    if (isDeleting && display.length === 0) {
      setIsDeleting(false)
      setWordIdx((i) => (i + 1) % words.length)
      return
    }
    const t = setTimeout(() => {
      setDisplay(isDeleting ? display.slice(0, -1) : word.slice(0, display.length + 1))
    }, isDeleting ? deleteSpeed : speed)
    return () => clearTimeout(t)
  }, [display, isDeleting, wordIdx, isPaused, words, speed, deleteSpeed, pause, enabled])

  return display
}

const METRICS = [
  { val: '7.6', unit: 'CGPA', label: 'VTU Academic Rigor' },
  { val: '06', unit: 'Systems', label: 'Engineered & Deployed' },
  { val: '3+', unit: 'Years', label: 'Creative Media' },
  { val: 'KA', unit: 'India', label: 'Karnataka · Remote Ready' },
]

export default function Hero({ effectsEnabled }) {
  const systemReduced = useReducedMotion()
  const reduced = systemReduced || !effectsEnabled
  const role = useTypewriter(ROLES, !reduced)

  const goto = (id) => {
    cyberAudio.playClick()
    document.querySelector(id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }


  const itemMotion = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
        }

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Typography, Actions & Bio */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            {...itemMotion(0.05)}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-[#121418] border border-white/10 text-[11px] font-mono tracking-wider text-[#E5E7EB] mb-6"
          >
            <span className="live-dot" aria-hidden="true" />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </motion.div>

          <motion.h1
            {...itemMotion(0.1)}
            className="font-display font-bold tracking-tight text-[#F3F4F6] text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
          >
            Mohammed <span className="text-[#FFD600]">Hapiz</span>
          </motion.h1>

          <motion.div
            {...itemMotion(0.16)}
            className="mt-4 flex items-center gap-2 font-mono text-xs sm:text-sm text-[#D1D5DB] min-h-[1.5rem]"
          >
            <span className="sr-only">{ROLES[0]}</span>
            <span className="text-[#FFD600]" aria-hidden="true">—</span>
            <span aria-hidden="true">{reduced ? ROLES[0] : role || '\u00A0'}</span>
            {!reduced && <span className="caret-blink text-[#FFD600]" aria-hidden="true">|</span>}
          </motion.div>

          <motion.p
            {...itemMotion(0.22)}
            className="hero-value mt-6 font-display text-2xl sm:text-3xl text-[#F3F4F6] leading-tight max-w-xl"
          >
            I build full-stack apps, practical AI tools, and stories that move.
          </motion.p>
          <p className="mt-4 text-sm text-[#9CA3AF] leading-relaxed max-w-lg">
            Computer Science student at MIT Kundapura (VTU), combining software engineering,
            generative AI, and hands-on creative production.
          </p>

          <motion.div
            {...itemMotion(0.28)}
            className="hero-cta-row mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => goto('#projects')}
              onMouseEnter={() => cyberAudio.playHover()}
              className="pro-btn-primary group"
            >
              <span>View projects</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </button>

            <button
              onClick={() => goto('#contact')}
              onMouseEnter={() => cyberAudio.playHover()}
              className="pro-btn-secondary"
            >
              <span>Get in touch</span>
            </button>

            <a
              href="/assets/mohammed-hapiz-resume.pdf"
              download="Mohammed_Hapiz_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => cyberAudio.playClick()}
              onMouseEnter={() => cyberAudio.playHover()}
              className="pro-btn-secondary group"
              title="Download Resume PDF"
            >
              <FileDown size={15} className="text-[#FFD600] group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              <span>Resume</span>
            </a>


          </motion.div>


        </div>

        <div className="hero-portrait lg:col-span-5">
          <img
            src="/assets/hapiz-portrait.webp"
            width="681"
            height="1024"
            alt="Mohammed Hapiz"
            draggable={false}
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Bottom Telemetry Strip — 4 Plain Metric Boxes */}
      <div
        className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4"
        aria-label="Key metrics"
      >
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            {...itemMotion(0.3 + i * 0.05)}
            onMouseEnter={() => cyberAudio.playHover()}
            className="pro-box p-5 flex flex-col justify-between group"
          >
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-bold text-2xl sm:text-3xl text-[#F3F4F6] group-hover:text-[#FFD600] transition-colors">
                {m.val}
              </span>
              <span className="font-mono text-xs text-[#FFD600] uppercase tracking-wider">
                {m.unit}
              </span>
            </div>
            <span className="mt-1.5 text-xs text-[#9CA3AF] font-sans">{m.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
