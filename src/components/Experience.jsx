import { Users, Lightbulb, Heart, Building2, Calendar } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const EXPERIENCES = [
  {
    num: '01',
    role: 'Founder & Creative Lead',
    org: 'H&N Creations',
    type: 'Commercial Creative Studio',
    timeframe: 'Ongoing',
    icon: Building2,
    summary: 'A creative media studio delivering commercial cinematography, post-production color grading, corporate event coverage, visual branding, and digital marketing assets.',
    points: [
      'Directed end-to-end creative production lifecycles for private and institutional events.',
      'Authored brand identity systems, promotional media, and high-engagement social collateral.',
      'Delivered cinematic color-graded video reels and promotional advertisements across Karnataka.',
    ],
    skills: ['Creative Direction', 'Cinematography', 'Video Editing', 'Brand Identity', 'Media Production'],
  },
  {
    num: '02',
    role: 'Core Media Lead · 3 Years',
    org: 'MIT Kundapura Media Club',
    type: 'Institutional Media Operations',
    timeframe: '3 Years Continuous',
    icon: Users,
    summary: 'Spearheaded campus-wide digital media coverage, directing dynamic promotional reels, capturing symposiums, and expanding social media engagement across 3 consecutive years.',
    points: [
      'Continuous three-year leadership contribution to official college media production.',
      'Produced cinematic highlight films and high-profile keynote speaker coverage.',
      'Architected media workflows for flagship technical symposiums and collegiate festivals.',
    ],
    skills: ['Content Strategy', 'Live Event Cinematography', 'Social Media Strategy', 'Editing Workflows'],
  },
  {
    num: '03',
    role: 'Active Member & Media Director',
    org: 'Udyam X — Entrepreneurship Cell',
    type: 'Incubation & Student Venture',
    timeframe: 'Collegiate Era',
    icon: Lightbulb,
    summary: 'Cultivated the student startup ecosystem through ideathon planning, creative marketing campaigns, pitch event production, and brand storytelling.',
    points: [
      'Organized and executed student Ideathons and competitive startup pitch summits.',
      'Produced high-impact campaign videos that boosted registration and visibility.',
      'Designed marketing collateral communicating entrepreneurship and innovation principles.',
    ],
    skills: ['Ideathons', 'Brand Design', 'Event Publicity', 'Entrepreneurial Strategy'],
  },
  {
    num: '04',
    role: 'Technology Educator & Volunteer',
    org: 'Panchayat Community Initiative',
    type: 'Community Impact',
    timeframe: 'Grassroots Service',
    icon: Heart,
    summary: 'Led foundational coding and computational thinking workshops for young students in rural communities through a local Panchayat social initiative.',
    points: [
      'Taught basic programming logic, problem-solving, and web fundamentals to young learners.',
      'Introduced modern AI concepts and digital tools to inspire future technologist pathways.',
      'Promoted grassroots technological access and digital literacy in underserved areas.',
    ],
    skills: ['Community Leadership', 'Pedagogy', 'Coding Education', 'Social Impact'],
  },
]

export default function Experience() {
  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Section Header */}
      <div className="mb-10 reveal-box">
        <span className="section-eyebrow">04 · Professional Trajectory</span>
        <h2 className="section-heading">
          Experience &amp; <em>Impact</em>
        </h2>
      </div>

      {/* 2x2 Plain Box Grid */}
      <div className="experience-timeline">
        {EXPERIENCES.map((exp) => {
          const Icon = exp.icon
          return (
            <article
              key={exp.org}
              className="exp-entry timeline-entry p-6 sm:p-7 flex flex-col justify-between gap-5 reveal-box group"
              data-step={exp.num}
            >
              <div>
                {/* Top Row */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#181B21] border border-white/10 group-hover:border-[#FFD600]/45 flex items-center justify-center text-[#FFD600] transition-colors flex-shrink-0">
                      <Icon size={17} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#F3F4F6] group-hover:text-white transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-xs font-mono text-[#FFD600]">{exp.org}</div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0D0F12] border border-white/[0.08] font-mono text-[11px] text-[#9CA3AF]">
                    <Calendar size={11} className="text-[#FFD600]" aria-hidden="true" />
                    <span>{exp.timeframe}</span>
                  </span>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-wider text-[#717784] mb-3">
                  {exp.num} · {exp.type}
                </div>

                <p className="text-sm text-[#9CA3AF] leading-relaxed mb-4">{exp.summary}</p>

                <ul className="space-y-2" aria-label="Key contributions">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D1D5DB]">
                      <span className="text-[#FFD600] font-mono flex-shrink-0" aria-hidden="true">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                {exp.skills.map((s) => (
                  <span
                    key={s}
                    onMouseEnter={() => cyberAudio.playHover()}
                    className="pro-tag"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
