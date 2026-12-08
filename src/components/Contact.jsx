import { validateInquiry } from '../utils/inquiry'
import { useEffect, useRef, useState } from 'react'
import { Linkedin, Github, MapPin, CheckCircle2, AlertCircle, Mail, Copy, Check, ArrowUpRight, Send, Code } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const CHANNELS = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Mohammad Hapiz',
    href: 'https://www.linkedin.com/in/mohammad-hapiz-4a692429a/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'hhafil876-eng',
    href: 'https://github.com/hhafil876-eng',
  },
  {
    icon: Code,
    label: 'LeetCode',
    value: 'hafiz876',
    href: 'https://leetcode.com/u/hafiz876',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hhafil876@gmail.com',
    href: 'mailto:hhafil876@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kundapura, Karnataka · Remote Ready',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', _honey: '' })
  const [errors, setErrors] = useState({})
  const [transmitting, setTransmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [submissionError, setSubmissionError] = useState(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  const pending = useRef(null)
  const feedback = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])
  useEffect(() => { feedback.current?.focus() }, [sent, submissionError])

  const validate = () => validateInquiry(form).errors

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
    if (submissionError) setSubmissionError(null)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (pending.current) return
    cyberAudio.playClick()
    if (form._honey) {
      setSubmissionError('Unable to process this submission.')
      return
    }

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      e.currentTarget.elements[Object.keys(validationErrors)[0]].focus()
      return
    }

    const controller = new AbortController()
    pending.current = controller
    const timeout = setTimeout(() => controller.abort(), 20000)
    setTransmitting(true)
    setSubmissionError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        signal: controller.signal,
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...validateInquiry(form).fields, _honey: form._honey }),
      })
      const data = await response.json().catch(() => null)
      if (response.ok && data?.success === true) {
        setSent(true)
        setForm({ name: '', email: '', message: '', _honey: '' })
        cyberAudio.playTransmit?.()
      } else {
        if (data?.errors) setErrors(data.errors)
        setSubmissionError(
          data?.message || 'The server did not confirm acceptance. Please retry or open your email app.'
        )
      }
    } catch {
      setSubmissionError(
        controller.signal.aborted
          ? 'Request timed out. Please try again or use the email link.'
          : 'Network error. Check your connection or use the email link below.'
      )
    } finally {
      clearTimeout(timeout)
      pending.current = null
      setTransmitting(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hhafil876@gmail.com')
      setCopied(true)
      setCopyError('')
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopyError('Copy unavailable. Select the email address above to copy it.')
    }
  }

  const mailtoLink = `mailto:hhafil876@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Prospective Partner'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
  )}`

  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Header */}
      <div className="mb-10 reveal-box">
        <span className="section-eyebrow">06 · Collaboration Portal</span>
        <h2 className="section-heading">
          Let’s build <em>something useful.</em>
        </h2>
        <p className="section-lead">
          Looking for a developer or a creative collaborator? I’m open to software engineering roles,
          internships, AI prototypes, and creative technology projects. Tell me what you’re working on.
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Channel Boxes */}
        <div className="lg:col-span-5 flex flex-col gap-3 reveal-box">
          {CHANNELS.map((ch, i) => {
            const Icon = ch.icon
            const content = (
              <div
                onMouseEnter={() => ch.href && cyberAudio.playHover()}
                className={`pro-box p-4 flex items-center justify-between gap-3 group ${
                  ch.href ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#181B21] border border-white/10 group-hover:border-[#FFD600]/45 flex items-center justify-center text-[#FFD600] flex-shrink-0 transition-colors">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      {ch.label}
                    </div>
                    <div className="text-sm font-medium text-[#F3F4F6] break-words">
                      {ch.value}
                    </div>
                  </div>
                </div>
                {ch.href && (
                  <ArrowUpRight
                    size={15}
                    className="text-[#717784] group-hover:text-[#FFD600] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            )

            return ch.href ? (
              <a
                key={i}
                href={ch.href}
                target={ch.href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                onClick={() => cyberAudio.playClick()}
                aria-label={`${ch.label}: ${ch.value}`}
              >
                {content}
              </a>
            ) : (
              <div key={i}>{content}</div>
            )
          })}

          <button
            type="button"
            onClick={copyEmail}
            onMouseEnter={() => cyberAudio.playHover()}
            className="pro-btn-secondary w-full mt-1"
            aria-label="Copy email address to clipboard"
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#FFD600]" />
                <span>Copied to clipboard</span>
              </>
            ) : (
              <>
                <Copy size={14} className="text-[#9CA3AF]" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>
          <p role="status" className="text-xs text-[#9CA3AF]">
            {copyError}
          </p>
          <a href="/assets/mohammed-hapiz-resume.pdf" download="Mohammed_Hapiz_Resume.pdf" className="pro-btn-secondary">Download my résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>

        {/* Right: Plain Form Box */}
        <div className="contact-form-col lg:col-span-7 pro-box-static p-6 sm:p-8 focus-within:border-[#FFD600]/45 transition-colors reveal-box">
          {sent ? (
            <div ref={feedback} tabIndex={-1} role="status" className="py-10 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FFD600]/12 border border-[#FFD600]/30 flex items-center justify-center text-[#FFD600] mb-4">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#F3F4F6]">Enquiry Accepted</h3>
              <p className="text-sm text-[#9CA3AF] mt-2 max-w-sm">
                Thank you for reaching out. I&apos;ll respond as soon as possible.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setForm({ name: '', email: '', message: '', _honey: '' })
                }}
                className="pro-btn-primary mt-6"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-busy={transmitting} className="space-y-5">
              <input
                type="text"
                name="_honey"
                value={form._honey}
                onChange={onChange}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-[#D1D5DB] mb-2"
                >
                  Name / Organization <span className="text-[#FFD600]" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name or company"
                  disabled={transmitting}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  required
                  className={`w-full px-4 py-3 rounded-xl bg-[#0D0F12] border text-sm text-[#F3F4F6] placeholder-[#717784] outline-none transition-colors ${
                    errors.name ? 'border-red-500' : 'border-white/10 focus:border-[#FFD600]'
                  }`}
                />
                {errors.name && (
                  <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle size={12} />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-[#D1D5DB] mb-2"
                >
                  Email Address <span className="text-[#FFD600]" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="name@company.com"
                  disabled={transmitting}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  required
                  className={`w-full px-4 py-3 rounded-xl bg-[#0D0F12] border text-sm text-[#F3F4F6] placeholder-[#717784] outline-none transition-colors ${
                    errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#FFD600]'
                  }`}
                />
                {errors.email && (
                  <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle size={12} />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[#D1D5DB] mb-2"
                >
                  Message &amp; Scope <span className="text-[#FFD600]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Describe the project, role, or collaboration you have in mind..."
                  disabled={transmitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  required
                  className={`w-full px-4 py-3 rounded-xl bg-[#0D0F12] border text-sm text-[#F3F4F6] placeholder-[#717784] outline-none transition-colors resize-y ${
                    errors.message ? 'border-red-500' : 'border-white/10 focus:border-[#FFD600]'
                  }`}
                />
                {errors.message && (
                  <p id="err-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle size={12} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submissionError && (
                <div
                  ref={feedback}
                  role="alert"
                  tabIndex={-1}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-xs text-red-200"
                >
                  <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p>{submissionError}</p>
                    <a
                      href={mailtoLink}
                      className="inline-block mt-1.5 underline text-[#FFD600] hover:text-[#FFE45C]"
                    >
                      Open your email app
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={mailtoLink}
                  className="text-xs font-mono text-[#9CA3AF] hover:text-[#FFD600] underline underline-offset-4 transition-colors"
                >
                  Open your email app
                </a>

                <button
                  type="submit"
                  disabled={transmitting}
                  className="pro-btn-primary"
                >
                  {transmitting ? (
                    <span>Transmitting…</span>
                  ) : (
                    <>
                      <span>{submissionError ? 'Retry' : 'Send Message'}</span>
                      <Send size={14} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
