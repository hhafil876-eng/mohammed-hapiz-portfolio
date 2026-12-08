import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Brain, Camera, Cpu, Database, Search, X, ArrowRight } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const DOMAINS = [
  {
    id: 'web',
    icon: Code2,
    label: 'Full-Stack & Web',
    desc: 'Reactive interfaces, server runtimes, RESTful API architecture.',
    skills: [
      { name: 'React.js', level: 'Proficient' },
      { name: 'JavaScript (ES6+)', level: 'Proficient' },
      { name: 'Node.js', level: 'Proficient' },
      { name: 'Express.js', level: 'Proficient' },
      { name: 'Java (OOP)', level: 'Strong' },
      { name: 'Tailwind CSS', level: 'Proficient' },
      { name: 'HTML5 & CSS3', level: 'Advanced' },
      { name: 'Vite', level: 'Proficient' },
    ],
  },
  {
    id: 'cs',
    icon: Database,
    label: 'Computer Science',
    desc: 'Data structures, algorithms, databases, computer networks.',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Core' },
      { name: 'MongoDB', level: 'Proficient' },
      { name: 'SQL', level: 'Core' },
      { name: 'DBMS Principles', level: 'Core' },
      { name: 'Computer Networks', level: 'Core' },
      { name: 'REST APIs', level: 'Proficient' },
      { name: 'C Language', level: 'Core' },
      { name: 'Python Basics', level: 'Working' },
    ],
  },
  {
    id: 'ai',
    icon: Brain,
    label: 'AI & Agents',
    desc: 'Generative models, prompt engineering, agentic workflows.',
    skills: [
      { name: 'Generative AI', level: 'Advanced' },
      { name: 'Prompt Engineering', level: 'Advanced' },
      { name: 'OpenAI API Pipelines', level: 'Advanced' },
      { name: 'AI Product Prototyping', level: 'Proficient' },
      { name: 'Context Engineering', level: 'Advanced' },
      { name: 'AI-Assisted Dev', level: 'Advanced' },
      { name: 'LLM Orchestration', level: 'Working' },
    ],
  },
  {
    id: 'media',
    icon: Camera,
    label: 'Creative Media',
    desc: 'Cinematic video, visual identity design, narrative storytelling.',
    skills: [
      { name: 'Cinematic Video Editing', level: 'Advanced' },
      { name: 'Videography', level: 'Advanced' },
      { name: 'Photography', level: 'Advanced' },
      { name: 'Brand & Logo Design', level: 'Award-Winning' },
      { name: 'Color Grading', level: 'Advanced' },
      { name: 'Digital Content Creation', level: 'Advanced' },
      { name: 'CapCut & Alight Motion', level: 'Advanced' },
    ],
  },
  {
    id: 'tools',
    icon: Cpu,
    label: 'Dev Ecosystem',
    desc: 'Toolchains, version control, game engines, cloud hosting.',
    skills: [
      { name: 'Git & GitHub', level: 'Proficient' },
      { name: 'Visual Studio Code', level: 'Proficient' },
      { name: 'Postman', level: 'Proficient' },
      { name: 'Phaser Game Engine', level: 'Proficient' },
      { name: 'Three.js & WebGL', level: 'Working' },
      { name: 'Cloud Hosting (Vercel)', level: 'Proficient' },
    ],
  },
]

const CONNECTIONS = [
  ['web', 'cs'],
  ['web', 'ai'],
  ['web', 'tools'],
  ['cs', 'ai'],
  ['ai', 'tools'],
  ['media', 'cs'],
  ['media', 'tools'],
]

const LEVEL_BADGE = {
  'Award-Winning': 'text-[#FFD600] border-[#FFD600]/40 bg-[#FFD600]/10',
  Advanced: 'text-[#FFD600] border-[#FFD600]/30 bg-[#FFD600]/10',
  Proficient: 'text-[#E5E7EB] border-white/15 bg-white/[0.04]',
  Strong: 'text-[#E5E7EB] border-white/15 bg-white/[0.04]',
  Core: 'text-[#C0C0C0] border-white/10 bg-white/[0.03]',
  Working: 'text-[#9CA3AF] border-white/10 bg-white/[0.02]',
}

export default function Skills() {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(null)

  const activeDomain = DOMAINS.find((d) => d.id === activeId)
  const trimmed = query.trim().toLowerCase()

  const searchMatches = trimmed
    ? DOMAINS.flatMap((d) =>
        d.skills
          .filter((s) => s.name.toLowerCase().includes(trimmed))
          .map((s) => ({ ...s, domain: d.label }))
      )
    : null

  const handleSelect = useCallback((id) => {
    cyberAudio.playClick()
    setActiveId((prev) => (prev === id ? null : id))
  }, [])

  const clearSearch = () => {
    setQuery('')
    cyberAudio.playClick()
  }

  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Header + Search Box */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal-box">
        <div>
          <span className="section-eyebrow">02 · Engineering Capabilities</span>
          <h2 className="section-heading">
            Technical <em>Stack</em>
          </h2>
          <p className="section-lead">
            Select any domain box to inspect capabilities, or filter across all disciplines by keyword.
          </p>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-[#FFD600]">
            <a className="underline underline-offset-4" href="#project/bladequest">Phaser in Bladequest</a>
            <a className="underline underline-offset-4" href="#project/raphael">Python in RAPHAEL</a>
          </div>
        </div>

        <div className="w-full md:w-80">
          <div className="relative flex items-center">
            <Search size={15} className="absolute left-3.5 text-[#9CA3AF] pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skill (React, AI, Python…)"
              aria-label="Filter skills by keyword"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#121418] border border-white/10 focus:border-[#FFD600] text-sm text-[#F3F4F6] placeholder-[#717784] outline-none transition-colors"
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-2.5 p-1 rounded-md text-[#9CA3AF] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Plain-Box Grid: Domain Boxes + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 5 Plain Domain Selector Boxes */}
        <div className="graph-col lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3" role="group" aria-label="Skill domains">
          {DOMAINS.map((d) => {
            const Icon = d.icon
            const isActive = activeId === d.id
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelect(d.id)}
                onMouseEnter={() => cyberAudio.playHover()}
                aria-pressed={isActive}
                aria-label={`Select ${d.label} skill domain`}
                className={`pro-box text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer group ${
                  isActive ? '!border-[#FFD600]/60 !bg-[#181B21]' : ''
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#FFD600] border-[#FFD600] text-[#090A0C]'
                        : 'bg-[#181B21] border-white/10 text-[#FFD600] group-hover:border-[#FFD600]/45'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm sm:text-base text-[#F3F4F6] flex items-center gap-2">
                      <span className="truncate">{d.label}</span>
                      <span className="font-mono text-[10px] text-[#9CA3AF] px-1.5 py-0.5 rounded bg-white/[0.04]">
                        {d.skills.length}
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] mt-1 line-clamp-2">{d.desc}</p>
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className={`flex-shrink-0 transition-transform duration-200 ${
                    isActive
                      ? 'text-[#FFD600] translate-x-0.5'
                      : 'text-[#717784] group-hover:text-[#FFD600] group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>

        {/* Right: Detail Box */}
        <div className="detail-col lg:col-span-7">
          <AnimatePresence mode="wait">
            {searchMatches ? (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="detail-panel pro-box-static p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFD600]">
                      Search Results
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#F3F4F6] mt-1">
                      &ldquo;{query}&rdquo;
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#9CA3AF]">
                    {searchMatches.length} {searchMatches.length === 1 ? 'match' : 'matches'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" aria-live="polite">
                  {searchMatches.length === 0 ? (
                    <p className="text-sm text-[#9CA3AF] col-span-full py-6 text-center">
                      No matching skills found. Try another keyword.
                    </p>
                  ) : (
                    searchMatches.map((s) => (
                      <div
                        key={`${s.domain}-${s.name}`}
                        className="p-3.5 rounded-xl bg-[#0D0F12] border border-white/[0.08] hover:border-[#FFD600]/40 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#F3F4F6] truncate">{s.name}</div>
                          <div className="font-mono text-[10px] text-[#9CA3AF] mt-0.5">{s.domain}</div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-md border font-mono text-[10px] flex-shrink-0 ${
                            LEVEL_BADGE[s.level] || LEVEL_BADGE.Core
                          }`}
                        >
                          {s.level}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            ) : activeDomain ? (
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="detail-panel pro-box-static p-6 sm:p-8"
              >
                <div className="border-b border-white/10 pb-4 mb-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFD600]">
                      Domain // {activeDomain.id.toUpperCase()}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[#F3F4F6] mt-1">
                      {activeDomain.label}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] mt-1">{activeDomain.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelect(activeDomain.id)}
                    className="px-2.5 py-1 rounded-lg bg-[#181B21] border border-white/10 hover:border-white/25 text-xs font-mono text-[#9CA3AF] hover:text-white transition-colors cursor-pointer"
                  >
                    All
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDomain.skills.map((s) => (
                    <div
                      key={s.name}
                      onMouseEnter={() => cyberAudio.playHover()}
                      className="p-3.5 rounded-xl bg-[#0D0F12] border border-white/[0.08] hover:border-[#FFD600]/45 hover:-translate-y-0.5 transition-all flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-medium text-[#F3F4F6]">{s.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md border font-mono text-[10px] flex-shrink-0 ${
                          LEVEL_BADGE[s.level] || LEVEL_BADGE.Core
                        }`}
                      >
                        {s.level}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-[#9CA3AF] mr-1">Related domains:</span>
                  {CONNECTIONS.filter(([a, b]) => a === activeDomain.id || b === activeDomain.id).map(([a, b]) => {
                    const otherId = a === activeDomain.id ? b : a
                    const other = DOMAINS.find((d) => d.id === otherId)
                    return other ? (
                      <button
                        key={otherId}
                        type="button"
                        onClick={() => handleSelect(otherId)}
                        className="pro-tag cursor-pointer"
                      >
                        {other.label}
                      </button>
                    ) : null
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="detail-panel pro-box-static p-6 sm:p-8"
              >
                <div className="border-b border-white/10 pb-4 mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFD600]">
                    Overview
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#F3F4F6] mt-1">
                    5 Core Areas
                  </h3>
                  <p className="text-sm text-[#9CA3AF] mt-1">
                    Select any discipline on the left or pick a focus area below to view detailed proficiencies.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOMAINS.map((d) => {
                    const Icon = d.icon
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => handleSelect(d.id)}
                        onMouseEnter={() => cyberAudio.playHover()}
                        className="domain-overview-btn p-4 rounded-xl bg-[#0D0F12] border border-white/[0.08] hover:border-[#FFD600]/45 hover:-translate-y-0.5 text-left transition-all flex items-center gap-3.5 cursor-pointer group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#181B21] border border-white/10 group-hover:border-[#FFD600]/40 flex items-center justify-center text-[#FFD600] flex-shrink-0">
                          <Icon size={16} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F3F4F6] group-hover:text-white truncate">
                            {d.label}
                          </div>
                          <div className="font-mono text-[11px] text-[#9CA3AF]">
                            {d.skills.length} capabilities
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
