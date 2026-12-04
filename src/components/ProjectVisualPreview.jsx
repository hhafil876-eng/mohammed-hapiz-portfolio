import React from 'react'
import { Play, Sparkles, Shield, Cpu, Layers, Database } from 'lucide-react'

export default function ProjectVisualPreview({ project, isExpanded = false }) {
  if (!project) return null

  if (project.num === '04') return (
    <figure className="project-preview project-real-preview">
      <div className="preview-caption"><span>ScamShield</span><span>Live site · Sign-in screen</span></div>
      <img src="/assets/projects/scamshield.png" alt="ScamShield's live authentication portal, with email and password fields on a dark security-themed interface" width="1440" height="1000" loading="lazy" decoding="async" />
      <figcaption>Public sign-in page. An account is required to access the dashboard.</figcaption>
    </figure>
  )

  const heightClass = isExpanded ? 'h-64 sm:h-72' : 'h-48 sm:h-52'

  return (
    <div
      className={`project-preview relative w-full ${heightClass} rounded-xl overflow-hidden bg-[#0D0F12] border border-white/10 group-hover:border-[#FFD600]/35 transition-colors select-none flex flex-col`}
    >
      <span className="sr-only">
        Illustrative preview: all metrics are simulated, not measured results.
      </span>

      {/* Browser Bar */}
      <div className="h-8 bg-[#16191F] border-b border-white/[0.08] px-3.5 flex items-center justify-between text-xs text-[#9CA3AF] flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/75 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFD600]/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75 inline-block" />
        </div>

        <div className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#0D0F12] border border-white/[0.08] text-[10px] text-[#9CA3AF] max-w-[200px] sm:max-w-xs truncate font-mono">
          <span className="text-[#FFD600]">https://</span>
          <span className="truncate">
            {project.demo?.replace('https://', '') || 'preview.internal'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-mono">
          <span className="px-1.5 py-0.5 rounded bg-[#FFD600]/10 border border-[#FFD600]/25 text-[#FFD600] text-[9px]">
            SIMULATED
          </span>
        </div>
      </div>

      {/* Preview Body */}
      <div className="relative flex-1 p-3.5 sm:p-4 overflow-hidden flex flex-col justify-between font-sans">
        {/* 01: DecoSpace */}
        {project.num === '01' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FFD600]/12 text-[#FFD600] text-[10px] font-mono font-semibold border border-[#FFD600]/25">
                  SPATIAL STUDIO
                </span>
                <span className="text-[11px] text-[#9CA3AF]">Preset: Nordic Loft</span>
              </div>
              <span className="text-[10px] font-mono text-[#9CA3AF]">Grid: 16x16m</span>
            </div>

            <div className="my-auto py-2 flex items-center justify-center">
              <div className="w-full p-3.5 rounded-xl border border-dashed border-[#FFD600]/30 bg-[#121418] flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#181B21] border border-white/10 flex items-center justify-center text-[#FFD600] flex-shrink-0">
                  <Layers size={16} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F3F4F6]">Spatial Layout Engine</div>
                  <div className="text-[10px] text-[#9CA3AF]">
                    Dynamic materials &amp; lighting vectors
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-[#16191F] border border-white/[0.08] flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-1.5 text-[#D1D5DB] truncate">
                <Sparkles size={11} className="text-[#FFD600] flex-shrink-0" />
                <span className="truncate">&ldquo;Minimalist silver accents, graphite tones&rdquo;</span>
              </div>
              <span className="text-[#FFD600] font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#FFD600]/10 border border-[#FFD600]/20 flex-shrink-0">
                AI Ready
              </span>
            </div>
          </div>
        )}

        {/* 02: Portfolio CMS */}
        {project.num === '02' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F3F4F6]">
                <Database size={13} className="text-[#FFD600]" />
                <span>MERN Full-Stack Console</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                JWT Auth: Verified
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="p-2 rounded-lg bg-[#16191F] border border-white/[0.08]">
                <div className="text-[9px] text-[#9CA3AF] uppercase font-mono">Requests</div>
                <div className="text-sm font-bold text-[#F3F4F6] font-mono">14.8k</div>
              </div>
              <div className="p-2 rounded-lg bg-[#16191F] border border-white/[0.08]">
                <div className="text-[9px] text-[#9CA3AF] uppercase font-mono">Latency</div>
                <div className="text-sm font-bold text-[#FFD600] font-mono">38ms</div>
              </div>
              <div className="p-2 rounded-lg bg-[#16191F] border border-white/[0.08]">
                <div className="text-[9px] text-[#9CA3AF] uppercase font-mono">Database</div>
                <div className="text-sm font-bold text-[#D1D5DB] font-mono">Online</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] p-2 rounded-lg bg-[#16191F] border border-white/[0.08] font-mono">
              <span className="text-[#9CA3AF]">GET /api/v1/projects</span>
              <span className="text-[#FFD600]">200 OK · Deployed</span>
            </div>
          </div>
        )}

        {/* 03: BladeQuest */}
        {project.num === '03' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#FFD600]/12 text-[#FFD600] text-[10px] font-mono font-semibold border border-[#FFD600]/25">
                  PHASER CANVAS 2D
                </span>
                <span className="text-[11px] text-[#D1D5DB] font-mono">60 FPS</span>
              </div>
              <span className="text-[10px] font-mono text-[#FFD600]">3,420 Stars</span>
            </div>

            <div className="my-auto p-3 rounded-xl bg-[#16191F] border border-white/[0.08] flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#F3F4F6]">Hero: Astral Wanderer</span>
                <span className="text-[#FFD600]">HP: 850 / 850</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#272B33] overflow-hidden">
                <div className="h-full bg-[#FFD600] w-full" />
              </div>
              <div className="flex items-center justify-between text-[9px] text-[#9CA3AF] font-mono">
                <span>Dungeon: Astral Realm Floor 4</span>
                <span className="text-[#E5E7EB]">Boss: Shadow Archon</span>
              </div>
            </div>

            <div className="text-[10px] text-[#9CA3AF] font-mono truncate">
              Engine: Modular Physics Loop · Vite ES6+ Runtime
            </div>
          </div>
        )}

        {/* 04: ScamShield */}
        {project.num === '04' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F3F4F6]">
                <Shield size={13} className="text-[#FFD600]" />
                <span>Threat Intelligence Center</span>
              </div>
              <span className="text-[10px] font-mono text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-500/20">
                HIGH RISK
              </span>
            </div>

            <div className="my-auto p-3 rounded-xl bg-[#16191F] border border-white/[0.08] flex flex-col gap-1.5">
              <div className="text-[9px] font-mono text-[#9CA3AF]">Heuristic Vector Match:</div>
              <div className="text-[10px] font-mono text-[#F3F4F6] truncate">
                Detected: Spoofed Domain &amp; Credential Harvester
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono pt-1.5 border-t border-white/[0.08]">
                <span className="text-[#9CA3AF]">Risk Score: 98/100</span>
                <span className="text-[#FFD600] font-semibold">ACTION: INTERCEPTED</span>
              </div>
            </div>

            <div className="text-[10px] text-[#9CA3AF] font-mono flex items-center justify-between">
              <span>Interactive Safety Sandbox</span>
              <span className="text-emerald-400 font-mono">Live on Vercel</span>
            </div>
          </div>
        )}

        {/* 05: RAPHAEL */}
        {project.num === '05' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F3F4F6]">
                <Cpu size={13} className="text-[#FFD600]" />
                <span>Autonomous Agent Pipeline</span>
              </div>
              <span className="text-[10px] font-mono text-[#FFD600] bg-[#FFD600]/10 px-2 py-0.5 rounded border border-[#FFD600]/25">
                Eval: 98.6%
              </span>
            </div>

            <div className="my-auto p-3 rounded-xl bg-[#16191F] border border-white/[0.08] font-mono text-[10px] space-y-2">
              <div className="flex items-center gap-1.5 text-[#D1D5DB]">
                <span className="text-[#FFD600]">&gt;</span>
                <span className="truncate">Task: &ldquo;Analyze telemetry &amp; optimize cache&rdquo;</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-1 h-3">
                  {[40, 75, 90, 60, 30, 85, 100, 45, 60, 80, 50].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-1 bg-[#FFD600] rounded-full inline-block"
                    />
                  ))}
                </div>
                <span className="text-[9px] text-[#9CA3AF] flex-shrink-0">Buffer: 8k tokens</span>
              </div>
            </div>

            <div className="text-[10px] text-[#9CA3AF] font-mono truncate">
              Chain: Intent Parser → Vector Store → Executed in 120ms
            </div>
          </div>
        )}

        {/* 06: H&N Creations */}
        {project.num === '06' && (
          <div className="h-full flex flex-col justify-between text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F3F4F6]">
                <Play size={13} className="text-[#FFD600]" />
                <span>Cinematic Production Suite</span>
              </div>
              <span className="text-[10px] font-mono text-[#FFD600] bg-[#FFD600]/10 px-2 py-0.5 rounded border border-[#FFD600]/25">
                4K 60FPS
              </span>
            </div>

            <div className="my-auto p-3 rounded-xl bg-[#16191F] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono text-[#9CA3AF]">
                <span>Timeline: Abhigyan Official Reel</span>
                <span className="text-[#FFD600]">Rec.709 Mastered</span>
              </div>
              <div className="space-y-1">
                <div className="h-2.5 rounded bg-white/10 flex items-center px-1.5">
                  <span className="text-[7px] text-[#D1D5DB] font-mono">V1: A-Roll 4K</span>
                </div>
                <div className="h-2.5 rounded bg-[#FFD600]/25 flex items-center px-1.5">
                  <span className="text-[7px] text-[#FFE45C] font-mono">V2: Color Grade LUT</span>
                </div>
                <div className="h-2.5 rounded bg-[#272B33] flex items-center px-1.5">
                  <span className="text-[7px] text-[#9CA3AF] font-mono">A1: Master Sound</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-[#9CA3AF] font-mono flex items-center justify-between">
              <span>Audience Reach: 500k+</span>
              <span className="text-[#FFD600]">2nd Place State Award</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
