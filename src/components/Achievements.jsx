import { Award, Star, Music, Video, ShieldCheck, Palette, Building2, ArrowUpRight } from 'lucide-react'
import { cyberAudio } from '../utils/audio'

const ACHIEVEMENTS = [
  {
    num: '01',
    icon: Award,
    title: 'Letter of Appreciation — CWC',
    status: 'Conferred Dec 2023',
    badge: 'Civic Leadership',
    evidence: 'Official Letter of Appreciation on institutional letterhead for volunteer technology leadership',
    portalLabel: 'Organization Portal',
    portalUrl: 'https://www.concernedforworkingchildren.org/',
    summary: 'Awarded a formal Letter of Appreciation by The Concerned for Working Children (CWC) for dedicated volunteer technology leadership and social community empowerment.',
  },
  {
    num: '02',
    icon: Star,
    title: 'Global Contributor — IBM Z Datathon',
    status: 'Global 2024',
    badge: 'Enterprise Computing',
    evidence: 'Global Contributor record for enterprise data challenge problem-solving',
    portalLabel: 'Program Portal',
    portalUrl: 'https://www.ibm.com/community/z/',
    summary: 'Recognized as an official Global Project Contributor for technical data problem solving in the IBM Z Datathon organized by IBM & The Shooting Stars Foundation.',
  },
  {
    num: '03',
    icon: Music,
    title: 'Top Lyria Artist — Music Edition',
    status: 'Honored 2024',
    badge: 'Google Ambassador',
    evidence: 'National Showcase Selection in Generative AI Audio-Visual Engineering',
    portalLabel: 'LinkedIn Profile',
    portalUrl: 'https://www.linkedin.com/in/mohammad-hapiz-4a692429a/',
    summary: 'Recognized as a Top Lyria Artist in the Google Student Ambassador Program Music Night challenge for innovative audio-visual engineering.',
  },
  {
    num: '04',
    icon: Palette,
    title: 'First Place: Brand & Logo Design',
    status: '1st Place Champion',
    badge: 'Abhigyan Fest 2024',
    evidence: 'Official VTU College Merit Certificate & 1st Place Champion Gold Trophy',
    portalLabel: 'Collegiate Portal',
    portalUrl: 'https://mitkundapura.com/',
    summary: 'Secured First Place in competitive Logo & Brand Identity Design at the Abhigyan National Techno-Cultural Fest at MIT Kundapura.',
  },
  {
    num: '05',
    icon: Video,
    title: 'Second Place: Cinematography',
    status: '2nd Place Runner-Up',
    badge: 'Abhigyan Fest 2024',
    evidence: 'Official VTU College Merit Certificate & 2nd Place Runner-Up Shield (Dec 2024)',
    portalLabel: 'Collegiate Portal',
    portalUrl: 'https://mitkundapura.com/',
    summary: 'Won Second Place in competitive Videography & Cinematography for advanced post-production pacing, lighting, and cinematic color grading.',
  },
  {
    num: '06',
    icon: Building2,
    title: 'Founder & Director — H&N Creations',
    status: 'Active Commercial Studio',
    badge: 'Commercial Enterprise',
    evidence: 'Commercial event films and 3+ years active commercial production credit across Karnataka',
    portalLabel: 'LinkedIn Profile',
    portalUrl: 'https://www.linkedin.com/in/mohammad-hapiz-4a692429a/',
    summary: 'Founded and directed an active commercial media studio delivering professional cinematography, commercial event coverage, and digital brand identities across Karnataka.',
  },
]

export default function Achievements() {
  return (
    <div className="section-wrap border-t border-white/[0.06]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal-box">
        <div>
          <span className="section-eyebrow">05 · Credentials &amp; Recognition</span>
          <h2 className="section-heading">
            Honors &amp; <em>Distinctions</em>
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121418] border border-white/10 text-xs text-[#9CA3AF] w-fit">
          <ShieldCheck size={14} className="text-[#FFD600] flex-shrink-0" aria-hidden="true" />
          <span>Organization and profile links provide context, not credential verification.</span>
        </div>
      </div>

      {/* 3-Column Plain Box Grid */}
      <div className="achievement-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((ach) => {
          const Icon = ach.icon
          return (
            <article
              key={ach.title}
              className="achievement-exhibit credential-tile p-5 flex flex-col justify-between gap-4 reveal-box group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#181B21] border border-white/10 group-hover:border-[#FFD600]/45 flex items-center justify-center text-[#FFD600] transition-colors">
                      <Icon size={16} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[#717784] group-hover:text-[#FFD600] transition-colors">
                      {ach.num}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-[#FFD600]/10 border border-[#FFD600]/25 font-mono text-[10px] text-[#FFD600]">
                    {ach.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#F3F4F6] group-hover:text-white transition-colors">
                  {ach.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#9CA3AF] leading-relaxed">{ach.summary}</p>

                <details className="credential-evidence mt-4">
                  <summary>Recognition details</summary>
                  <p className="text-xs text-[#D1D5DB] mt-2 leading-relaxed">{ach.evidence}</p>
                </details>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[11px] text-[#9CA3AF]">{ach.status}</span>
                <a
                  href={ach.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => cyberAudio.playClick()}
                  onMouseEnter={() => cyberAudio.playHover()}
                  title={`Visit ${ach.portalLabel}`}
                  aria-label={`${ach.portalLabel} — opens in new tab`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#FFD600] hover:text-[#FFE45C] transition-colors group/link"
                >
                  <span>{ach.portalLabel}</span>
                  <ArrowUpRight
                    size={12}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
