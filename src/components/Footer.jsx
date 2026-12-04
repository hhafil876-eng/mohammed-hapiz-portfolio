import { Linkedin, Github, Code, FileDown } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

export default function Footer() {
  const sections = ['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact']

  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0C]" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-10">
        <div className="pro-box-static p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Identity */}
          <div className="flex items-center gap-3.5">
            <div
              className="w-10 h-10 rounded-xl bg-[#FFD600] flex items-center justify-center text-[#090A0C] font-display font-bold text-base flex-shrink-0"
              aria-hidden="true"
            >
              H
            </div>
            <div>
              <div className="font-display font-bold text-base text-[#F3F4F6]">Mohammed Hapiz</div>
              <div className="text-xs text-[#9CA3AF]">
                Developer · AI Specialist · Creative Technologist
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer Navigation">
            {sections.map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault()
                  cyberAudio.playHover()
                  document.querySelector(`#${s.toLowerCase()}`)?.scrollIntoView({
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                      ? 'auto'
                      : 'smooth',
                  })
                }}
                className="text-xs font-mono text-[#9CA3AF] hover:text-[#FFD600] transition-colors"
              >
                {s}
              </a>
            ))}
            <a
              href="/assets/mohammed-hapiz-resume.pdf"
              download="Mohammed_Hapiz_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => cyberAudio.playClick()}
              className="inline-flex items-center gap-1 text-xs font-mono text-[#FFD600] hover:text-[#FFE45C] transition-colors"
            >
              <span>Resume</span>
              <FileDown size={12} aria-hidden="true" />
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {[
              { href: 'https://www.linkedin.com/in/mohammad-hapiz-4a692429a/', label: 'LinkedIn', Icon: Linkedin },
              { href: 'https://github.com/hhafil876-eng', label: 'GitHub', Icon: Github },
              { href: 'https://leetcode.com/u/hafiz876', label: 'LeetCode', Icon: Code },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => cyberAudio.playHover()}
                className="w-9 h-9 rounded-lg bg-[#181B21] border border-white/10 hover:border-[#FFD600] text-[#D1D5DB] hover:text-[#FFD600] hover:-translate-y-0.5 flex items-center justify-center transition-all"
                aria-label={`${label} Profile`}
                title={label}
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-[11px] text-[#9CA3AF]">
          © {new Date().getFullYear()} Mohammed Hapiz · Built with React 18, Vite, Tailwind CSS &amp; Framer Motion · Karnataka, India.
        </p>
      </div>
    </footer>
  )
}
