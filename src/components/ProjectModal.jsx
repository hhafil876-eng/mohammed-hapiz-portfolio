import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, ExternalLink, Github, CheckCircle2, Shield, Wrench, Layers, Sparkles } from 'lucide-react'
import ProjectVisualPreview from './ProjectVisualPreview'
import { cyberAudio } from '../utils/audio'
import { modalBackdrop, modalContent } from '../utils/motionVariants'

export default function ProjectModal({ project, onClose, triggerRef }) {
  const modalRef = useRef(null)
  const [shareStatus, setShareStatus] = useState('')
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href)
      setShareStatus('Link copied')
    } catch {
      setShareStatus('Copy the link from your address bar.')
    }
  }

  useEffect(() => {
    const root = document.getElementById('root')
    const wasInert = root?.inert
    if (root) root.inert = true
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      if (root) root.inert = wasInert
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      if (triggerRef?.current) {
        triggerRef.current.focus()
      }
    }
  }, [triggerRef])

  useEffect(() => {
    const modalEl = modalRef.current
    if (!modalEl) return

    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    const focusableElements = Array.from(modalEl.querySelectorAll(focusableSelectors))
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (firstElement) firstElement.focus()
    else modalEl.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        cyberAudio.playClick()
        onClose()
        return
      }

      if (e.key === 'Tab') {
        if (focusableElements.length === 0) {
          e.preventDefault()
          return
        }
        if (e.shiftKey) {
          if (document.activeElement === firstElement || !modalEl.contains(document.activeElement)) {
            e.preventDefault()
            lastElement?.focus()
          }
        } else {
          if (document.activeElement === lastElement || !modalEl.contains(document.activeElement)) {
            e.preventDefault()
            firstElement?.focus()
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!project) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      aria-describedby="modal-project-desc"
    >
      <motion.div
        variants={modalBackdrop}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={() => {
          cyberAudio.playClick()
          onClose()
        }}
        className="fixed inset-0 bg-[#090A0C]/85 backdrop-blur-sm"
        aria-hidden="true"
      />

      <motion.div
        ref={modalRef}
        tabIndex={-1}
        variants={modalContent}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative w-full max-w-2xl bg-[#121418] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 overflow-hidden max-h-[90vh] overflow-y-auto focus:outline-none"
      >
        {/* Top Accent Line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-[#FFD600]" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[11px] text-[#FFD600] font-mono tracking-wider uppercase font-semibold">
                Case Study // {project.num}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#FFD600]/12 border border-[#FFD600]/30 text-[#FFD600] text-[10px] tracking-wider uppercase font-medium">
                {project.badge}
              </span>
              {project.status && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#0D0F12] border border-white/10 text-[#9CA3AF] text-[10px] font-mono">
                  {project.status}
                </span>
              )}
            </div>
            <h3
              id="modal-project-title"
              className="font-display font-bold text-2xl sm:text-3xl text-[#F3F4F6] tracking-tight"
            >
              {project.title}
            </h3>
            <p className="text-xs text-[#9CA3AF] mt-1 font-mono">{project.category}</p>
          </div>

          <button
            onClick={() => {
              cyberAudio.playClick()
              onClose()
            }}
            aria-label="Close project case study"
            className="w-9 h-9 rounded-lg bg-[#0D0F12] border border-white/10 hover:border-[#FFD600] flex items-center justify-center text-[#9CA3AF] hover:text-white transition-colors cursor-pointer flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Visual Preview */}
        <div className="mb-6">
          <ProjectVisualPreview project={project} isExpanded />
        </div>

        {/* Breakdown Boxes */}
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-xl bg-[#0D0F12] border border-white/[0.08]">
            <h4 className="text-xs font-semibold text-[#FFD600] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-mono">
              <Shield size={13} aria-hidden="true" />
              <span>Challenge &amp; Context</span>
            </h4>
            <p id="modal-project-desc" className="text-[#D1D5DB] text-xs sm:text-sm leading-relaxed">
              {project.problem || project.desc}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0D0F12] border border-white/[0.08]">
            <h4 className="text-xs font-semibold text-[#FFD600] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-mono">
              <Layers size={13} aria-hidden="true" />
              <span>Engineered Solution</span>
            </h4>
            <p className="text-[#D1D5DB] text-xs sm:text-sm leading-relaxed">{project.solution}</p>
          </div>

          {project.contribution && (
            <div className="p-4 rounded-xl bg-[#0D0F12] border border-white/[0.08]">
              <h4 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1.5 flex items-center gap-1.5 font-mono">
                <Wrench size={13} aria-hidden="true" />
                <span>Role &amp; Contributions</span>
              </h4>
              <p className="text-[#D1D5DB] text-xs sm:text-sm leading-relaxed">
                {project.contribution}
              </p>
            </div>
          )}
        </div>

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-[#FFD600] uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
            <Sparkles size={13} aria-hidden="true" />
            <span>Core Capabilities</span>
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {project.features?.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0D0F12] border border-white/[0.08] text-xs text-[#E5E7EB]"
              >
                <CheckCircle2 size={14} className="text-[#FFD600] flex-shrink-0" aria-hidden="true" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-7">
          <h4 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2.5 font-mono">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech?.map((t) => (
              <span key={t} className="pro-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button className="pro-btn-secondary" onClick={copyLink}>Copy case study link</button>
          <span role="status" className="text-xs">{shareStatus}</span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3 pt-5 border-t border-white/10">
          <button
            onClick={() => {
              cyberAudio.playClick()
              onClose()
            }}
            className="pro-btn-secondary"
          >
            Close
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => cyberAudio.playClick()}
              className="pro-btn-secondary"
            >
              <Github size={14} />
              <span>{project.sourceLabel || 'Source Code'}</span>
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => cyberAudio.playClick()}
              className="pro-btn-primary"
            >
              <span>{project.demoLabel || (project.isPrototype ? 'Inspect Prototype' : 'Launch Live Demo')}</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </motion.div>
    </div>,
    document.body
  )
}
