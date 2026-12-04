import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, Gamepad2, ShieldAlert, Cpu, Camera, ArrowUpRight, Github, ExternalLink, Code2 } from 'lucide-react'
import ProjectVisualPreview from './ProjectVisualPreview'
import ProjectModal from './ProjectModal'
import { cyberAudio } from '../utils/audio'

export const PROJECTS = [
  {
    num: '01',
    title: 'DecoSpace — AI Interior Studio',
    badge: 'Flagship Platform',
    status: 'Interactive Prototype',
    isPrototype: true,
    type: 'ai',
    category: 'Generative AI · Interior Architecture & Layouts',
    icon: Layers,
    problem: 'Traditional interior design planning requires expensive software, lacking real-time spatial previews and responsive design suggestions based on budget and aesthetic constraints.',
    solution: 'Conceptualized and engineered an interactive interior customization platform featuring dynamic room layout controls, real-time material presets, and prompt-driven generative recommendations.',
    contribution: 'Lead Architect — UI/UX design, interactive layout studio logic, and prompt engineering integration.',
    features: [
      'Interactive Room Layout Studio & Grid',
      'Real-time Material & Aesthetic Presets',
      'Prompt-driven AI Style Recommendations',
      'Client-side Persistence State Engine',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Generative AI', 'Prompt Engineering', 'UI/UX'],
    color: '#FFD600',
  },
  {
    num: '02',
    title: 'Personal Portfolio Management System',
    badge: 'Full-Stack System',
    status: 'Cloud Production',
    isPrototype: false,
    type: 'web',
    category: 'Full-Stack Web Development · MERN Architecture',
    icon: Code2,
    problem: 'Engineers require a performant, customizable portfolio system with a secure admin dashboard to manage projects, technical competencies, and incoming inquiries dynamically.',
    solution: 'Engineered a full-stack portfolio platform featuring an authenticated admin dashboard, protected routes, dynamic project/resume upload services, and contact routing.',
    contribution: 'Full-Stack Engineer — End-to-end implementation including RESTful API endpoints, MongoDB models, and reactive frontend UI.',
    features: [
      'Secure Admin Dashboard with Authentication',
      'Dynamic Project & Skill Metadata CRUD',
      'Protected Routes & JWT Authorization',
      'Cloud Deployment with Automated CI/CD',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Cloud Hosting'],
    color: '#C0C0C0',
  },
  {
    num: '03',
    title: 'BLADEQUEST: Realm of Stars',
    badge: 'Game Engine',
    status: 'Playable Build',
    isPrototype: false,
    type: 'games',
    category: 'Browser Game Development · 2D Canvas RPG',
    icon: Gamepad2,
    problem: 'Browser games often suffer from frame drops, unoptimized canvas rendering, and clunky collision handling on varied screen sizes.',
    solution: 'Architected a performant 2D adventure game utilizing the Phaser framework, implementing modular sprite controllers, procedural enemy AI encounters, and a star crystal game economy.',
    contribution: 'Game Programmer — Physics loops, sprite sheet animation states, encounter logic, and save-state serialization.',
    features: [
      'Fantasy Map Exploration & Collision Grid',
      'Procedural Enemy Encounter State Machine',
      'Star Crystal Economy & Character Progression',
      'Local Storage Save State Architecture',
    ],
    tech: ['JavaScript (ES6+)', 'Phaser Game Engine', 'Vite', 'HTML5 Canvas', 'CSS3'],
    github: 'https://github.com/hhafil876-eng/bladequest',
    color: '#E5E7EB',
  },
  {
    num: '04',
    title: 'ScamShield — Cyber Threat Defense',
    badge: 'Cyber Defense',
    status: 'Live Deployment',
    isPrototype: false,
    type: 'cyber',
    category: 'Cybersecurity · Threat Intelligence & Digital Safety',
    icon: ShieldAlert,
    problem: 'Digital fraud, phishing vectors, and social engineering attacks deceive internet users due to a lack of practical, interactive threat education.',
    solution: 'Designed an educational threat intelligence portal cataloging deceptive cyber patterns, interactive simulated scam scenarios, and preventive safety guidelines.',
    contribution: 'Security Researcher & UI Designer — Threat vector classification, interactive awareness UX, and defense guidelines.',
    features: [
      'Comprehensive Threat Vector Taxonomy',
      'Interactive Phishing Scenario Simulations',
      'Preventive Digital Defense Protocols',
      'Educational Threat Intelligence UX',
    ],
    tech: ['React', 'Cybersecurity', 'Web Development', 'Threat Modeling', 'Vercel'],
    github: 'https://github.com/hhafil876-eng/ScamShield',
    demo: 'https://scam-shield-gules.vercel.app/',
    color: '#FFD600',
  },
  {
    num: '05',
    title: 'RAPHAEL — Autonomous AI Assistant',
    badge: 'AI Assistant',
    status: 'Experimental Agent',
    isPrototype: true,
    type: 'ai',
    category: 'Artificial Intelligence · Conversational Orchestration',
    icon: Cpu,
    problem: 'Complex daily routines and developer workflows require multi-turn conversational understanding, memory retention, and automated API task dispatching.',
    solution: 'Created an autonomous assistant architecture exploring multi-turn conversational context buffers, prompt chain workflows, and automation scripts using LLM APIs.',
    contribution: 'AI Engineer — Prompt design, contextual conversational pipeline, and Python automation integration.',
    features: [
      'Context-aware Multi-turn Memory Engine',
      'Structured Prompt Chain Orchestration',
      'OpenAI API Pipeline Integration',
      'Automated Task Scripting Pipelines',
    ],
    tech: ['Python', 'OpenAI API', 'Prompt Engineering', 'Automation Scripts'],
    color: '#C0C0C0',
  },
  {
    num: '06',
    title: 'Creative Media Portfolio — H&N Creations',
    badge: 'Media Studio',
    status: 'Commercial Production',
    isPrototype: false,
    type: 'media',
    category: 'Cinematography · Commercial Direction · Motion Graphics',
    icon: Camera,
    problem: 'Brands and institutions need commercial-grade video production and distinctive visual identity systems to capture attention and communicate effectively.',
    solution: 'Directed and delivered extensive commercial cinematography, institutional event films, documentary coverage, and social media brand campaigns for clients across Karnataka.',
    contribution: 'Founder & Creative Director — Cinematography, color grading, motion graphics, and post-production editing.',
    features: [
      'Cinematic Color Grading & Post-Production',
      'High-Profile Campus Event Cinematography',
      'Promotional Commercials & Campaign Videos',
      'Brand Identity Systems & Poster Collateral',
    ],
    tech: ['Video Editing', 'Cinematography', 'Color Grading', 'CapCut', 'Alight Motion'],
    demo: 'https://www.linkedin.com/in/mohammad-hapiz-4a692429a/',
    demoLabel: 'LinkedIn Profile',
    color: '#E5E7EB',
  },
]

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Full-Stack' },
  { id: 'ai', label: 'AI' },
  { id: 'games', label: 'Games' },
  { id: 'cyber', label: 'Security' },
  { id: 'media', label: 'Media' },
]

function ProjectCard({ proj, onOpen, featured = false }) {
  const Icon = proj.icon

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className={`project-panel pro-box p-5 sm:p-6 flex flex-col justify-between gap-5 group ${featured ? 'project-featured' : ''}`}
      aria-label={proj.title}
    >
      {/* Top Preview Window */}
      <div className="project-card-main">
        <div className="project-card-preview mb-5 transition-transform duration-300 ease-out group-hover:scale-[1.01]">
          <ProjectVisualPreview project={proj} isExpanded={false} />
        </div>
        <div className="project-card-copy">
        {featured && <p className="featured-label">Featured build / Cybersecurity</p>}

        {/* Meta Row */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#181B21] border border-white/10 font-mono text-[11px] text-[#FFD600]">
              <Icon size={12} aria-hidden="true" />
              <span>{proj.num}</span>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#FFD600]/10 border border-[#FFD600]/25 font-mono text-[11px] text-[#FFD600]">
              {proj.badge}
            </span>
            {proj.isPrototype && (
              <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10px] text-[#9CA3AF]">
                Prototype
              </span>
            )}
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {proj.github && (
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181B21] border border-white/10 hover:border-[#FFD600] text-[#D1D5DB] hover:text-[#FFD600] flex items-center justify-center transition-colors"
                aria-label={`${proj.sourceLabel || 'GitHub'} for ${proj.title}`}
                onClick={() => cyberAudio.playClick()}
                title={proj.sourceLabel || 'GitHub'}
              >
                <Github size={14} />
              </a>
            )}
            {proj.demo && (
              <a
                href={proj.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181B21] border border-white/10 hover:border-[#FFD600] text-[#D1D5DB] hover:text-[#FFD600] flex items-center justify-center transition-colors"
                aria-label={`${proj.demoLabel || 'Live demo'} for ${proj.title}`}
                onClick={() => cyberAudio.playClick()}
                title={proj.demoLabel || 'Live demo'}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Title & Category */}
        <h3 className="font-display font-bold text-xl text-[#F3F4F6] group-hover:text-white transition-colors">
          {proj.title}
        </h3>
        <p className="font-mono text-[11px] text-[#9CA3AF] mt-1">{proj.category}</p>

        {/* Description */}
        <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">{featured ? 'How do you teach someone to spot a scam before they click? ScamShield groups common threats by the tactics they use and pairs simulated scenarios with practical safety guidance.' : proj.solution}</p>
        {featured && <p className="mt-4 text-sm text-[#D1D5DB] leading-relaxed"><span className="text-[#FFD600]">My contribution: </span>Threat classification, interface design, and interactive security education.</p>}
        </div>
      </div>

      {/* Bottom Tech Tags & Case Study CTA */}
      <div className="project-card-footer pt-4 border-t border-white/[0.08] flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {proj.tech.slice(0, 4).map((t) => (
            <span key={t} className="pro-tag">
              {t}
            </span>
          ))}
          {proj.tech.length > 4 && (
            <span className="pro-tag text-[#9CA3AF]">+{proj.tech.length - 4}</span>
          )}
        </div>

        <div className="project-card-actions">
        <button
          type="button"
          onClick={(e) => onOpen(proj, e.currentTarget)}
          onMouseEnter={() => cyberAudio.playHover()}
          className="pro-btn-secondary w-full justify-between group/btn"
          aria-label={`Open full case study for ${proj.title}`}
        >
          <span>Full Case Study</span>
          <ArrowUpRight
            size={15}
            className="text-[#FFD600] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
            aria-hidden="true"
          />
        </button>
        {featured && proj.demo && <a className="pro-btn-primary" href={proj.demo} target="_blank" rel="noopener noreferrer">View live demo <ExternalLink size={14} aria-hidden="true" /></a>}
        </div>
      </div>
    </motion.article>
  )
}

const projectSlugs = { '01': 'decospace', '02': 'portfolio-system', '03': 'bladequest', '04': 'scamshield', '05': 'raphael', '06': 'hn-creations' }

function projectFromUrl() {
  return PROJECTS.find(project => location.hash === '#project/' + projectSlugs[project.num]) || null
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(projectFromUrl)
  const triggerRef = useRef(null)

  useEffect(() => {
    const sync = () => setSelectedProject(projectFromUrl())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const closeProject = useCallback(() => {
    if (history.state?.portfolioProject) history.back()
    else {
      history.replaceState(history.state, '', '#projects')
      setSelectedProject(null)
      document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  const handleOpenModal = useCallback((project, element) => {
    cyberAudio.playClick()
    triggerRef.current = element
    history.pushState({ portfolioProject: true }, '', '#project/' + projectSlugs[project.num])
    setSelectedProject(project)
  }, [])

  const filtered = filter === 'all' ? [PROJECTS.find(p => p.num === '04'), ...PROJECTS.filter(p => p.num !== '04')] : PROJECTS.filter((p) => p.type === filter)

  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Section Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal-box">
        <div>
          <span className="section-eyebrow">03 · Selected Engineering Work</span>
          <h2 className="section-heading">
            Built &amp; <em>Shipped</em>
          </h2>
          <p className="section-lead">
            Six projects and prototypes across AI, full-stack web, game development, cybersecurity, and creative media.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap lg:flex-nowrap gap-1.5 p-1.5 rounded-xl bg-[#121418] border border-white/10 w-fit flex-shrink-0"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  cyberAudio.playClick()
                  setFilter(cat.id)
                }}
                onMouseEnter={() => cyberAudio.playHover()}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  active ? 'text-[#090A0C] font-semibold' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', damping: 28, stiffness: 360 }}
                    className="absolute inset-0 rounded-lg bg-[#FFD600]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Plain-Box 2-Column Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((proj) => (
            <ProjectCard key={proj.num} proj={proj} onOpen={handleOpenModal} featured={filter === 'all' && proj.num === '04'} />
          ))}
        </AnimatePresence>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={closeProject}
            triggerRef={triggerRef}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
