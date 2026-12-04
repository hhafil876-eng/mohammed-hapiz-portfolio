import { MapPin, GraduationCap, Languages, Code2, Brain, Camera } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const PILLARS = [
  {
    num: '01',
    icon: Code2,
    title: 'Engineering',
    text: 'Full-stack systems, reactive interfaces, RESTful APIs, and scalable cloud infrastructure.',
  },
  {
    num: '02',
    icon: Brain,
    title: 'AI & Agents',
    text: 'Generative AI, prompt engineering, context design, and autonomous LLM pipelines.',
  },
  {
    num: '03',
    icon: Camera,
    title: 'Creative Media',
    text: 'Cinematic video post-production, photography, brand identity, and commercial direction.',
  },
]

export default function About() {
  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Section Header */}
      <div className="mb-10 reveal-box">
        <span className="section-eyebrow">01 · About the Engineer</span>
        <h2 className="section-heading">
          Building at the intersection of <em>code</em>, <em>intelligence</em> &amp; <em>craft</em>
        </h2>
      </div>

      {/* Main 2-Column Plain Box Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Bio Box + Academic Record Box */}
        <div className="about-text-col lg:col-span-7 flex flex-col gap-6">
          <div className="pro-box p-6 sm:p-8 reveal-box">
            <div className="space-y-4 text-sm sm:text-[15px] text-[#9CA3AF] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#F3F4F6] font-semibold">Mohammed Hapiz</strong>, a software
                engineer and creative technologist based in Karnataka, India. My work centres on building
                practical, high-impact digital systems that unite computational rigour with intentional visual design.
              </p>
              <p>
                My technical focus spans full-stack web development, Java programming,{' '}
                <span className="text-[#FFD600] font-medium">generative AI workflows</span>, prompt engineering, and
                interactive browser systems — approaching every problem from first principles with clean
                architectures that scale.
              </p>
              <p>
                Beyond software, I bring years of dedicated practice in cinematography, video post-production,
                photography, and brand identity design through my commercial studio, H&amp;N Creations.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap gap-3">
              <div
                onMouseEnter={() => cyberAudio.playHover()}
                className="pro-tag gap-2"
              >
                <MapPin size={12} className="text-[#FFD600]" aria-hidden="true" />
                <span>Kundapura, Karnataka, India</span>
              </div>
              <div
                onMouseEnter={() => cyberAudio.playHover()}
                className="pro-tag gap-2"
              >
                <Languages size={12} className="text-[#FFD600]" aria-hidden="true" />
                <span>English · Hindi · Kannada</span>
              </div>
            </div>
          </div>

          {/* Academic Record Box */}
          <div className="pro-box p-6 sm:p-7 reveal-box">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#181B21] border border-white/10 flex items-center justify-center text-[#FFD600]">
                  <GraduationCap size={16} aria-hidden="true" />
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#F3F4F6] font-semibold">
                  Academic Record
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-[#FFD600]/12 border border-[#FFD600]/30 font-mono text-[10px] tracking-wider text-[#FFD600]">
                CURRENT
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#0D0F12] border border-white/[0.07] flex items-center justify-between gap-4 hover:border-white/15 transition-colors">
                <div>
                  <div className="text-sm font-semibold text-[#F3F4F6]">
                    Bachelor of Engineering — Computer Science
                  </div>
                  <div className="text-xs text-[#9CA3AF] mt-1">
                    Moodlakatte Institute of Technology · VTU · 2023 — Present
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display font-bold text-xl text-[#FFD600]">7.6</div>
                  <div className="font-mono text-[10px] text-[#9CA3AF]">CGPA</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0D0F12] border border-white/[0.07] flex items-center justify-between gap-4 hover:border-white/15 transition-colors">
                <div>
                  <div className="text-sm font-semibold text-[#F3F4F6]">
                    Pre-University Course (PUC)
                  </div>
                  <div className="text-xs text-[#9CA3AF] mt-1">
                    Excellent PU College, Sunnari · 2020 — 2021
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display font-bold text-xl text-[#F3F4F6]">81%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3 Plain Pillar Boxes */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {PILLARS.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                onMouseEnter={() => cyberAudio.playHover()}
                className="pro-box p-6 reveal-box group"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#181B21] border border-white/10 group-hover:border-[#FFD600]/45 flex items-center justify-center text-[#FFD600] transition-colors">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-[#717784] group-hover:text-[#FFD600] transition-colors">
                    {p.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#F3F4F6] group-hover:text-white transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">{p.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
