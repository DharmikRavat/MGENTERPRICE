import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { COMPANY, PROJECT_STATS } from '@/data/siteData'

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const shouldReduce = useReducedMotion()
  const [count, setCount] = useState(shouldReduce ? target : 0)

  useEffect(() => {
    if (!inView) return
    if (shouldReduce) {
      setCount(target)
      return
    }
    const duration = 1600
    const startTime = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(target * eased))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, shouldReduce])

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#0c0f14] py-24 sm:py-32">
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-[440px] w-[620px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(229,43,36,0.14) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
            <span className="h-[1px] w-8 bg-[#E52B24]" />
            <span>Strategic Project Milestones</span>
            <span className="h-[1px] w-8 bg-[#E52B24]" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {COMPANY.coverageTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#A7ADB5] sm:text-lg">
            {COMPANY.coverageCities} {COMPANY.coverageRegion}
          </p>
        </div>

        {/* Animated Counters Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-8"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#E52B24]/10 blur-2xl" />
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B21]">
                {stat.category}
              </div>
              <div className="mt-3 text-5xl font-bold tracking-tight text-white sm:text-6xl">
                <span className="bg-gradient-to-br from-white via-white to-[#A7ADB5] bg-clip-text text-transparent">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </span>
              </div>
              <div className="mt-2 text-base font-medium text-[#A7ADB5]">{stat.label}</div>
              <div className="mt-5 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#E52B24] to-[#FF6B21]" />
            </motion.div>
          ))}
        </div>

        {/* Gujarat, Saurashtra & Kutch Regional Coverage Map */}
        <div className="mt-12 grid items-center gap-8 rounded-3xl border border-white/10 bg-[#15191F]/70 p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E52B24]/35 bg-[#E52B24]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white">
              <Navigation className="h-3.5 w-3.5 text-[#E52B24]" />
              <span>Regional Service Footprint</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
              31+ Cities Across Gujarat
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A7ADB5] sm:text-base">
              Headquartered in <strong className="text-white">Rajkot</strong>, M.G. ENTERPRISE
              serves government, industrial, residential, educational, healthcare, and corporate
              projects across the entire <strong className="text-white">Saurashtra</strong> and{' '}
              <strong className="text-white">Kutch</strong> regions and across Gujarat.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { title: 'Headquarters', val: 'Rajkot, Gujarat' },
                { title: 'City Footprint', val: '31+ Cities' },
                { title: 'Priority Region', val: 'Saurashtra' },
                { title: 'Priority Region', val: 'Kutch Region' },
              ].map((item, idx) => (
                <div
                  key={`${item.val}-${idx}`}
                  className="rounded-xl border border-white/8 bg-[#0c0f14]/80 px-4 py-3"
                >
                  <div className="text-[11px] uppercase tracking-wider text-[#A7ADB5]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">{item.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Crisp Stylized Vector Gujarat Coverage Map */}
          <div className="relative flex items-center justify-center lg:col-span-7">
            <div className="relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/10 bg-[#080A0D] p-4 sm:p-6">
              <svg viewBox="0 0 600 420" className="h-auto w-full" aria-label="Gujarat coverage map highlighting Rajkot, Saurashtra and Kutch">
                <defs>
                  <radialGradient id="rajkotPulse" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E52B24" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#E52B24" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="gujFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1b222c" />
                    <stop offset="100%" stopColor="#12161d" />
                  </linearGradient>
                  <linearGradient id="saurashtraGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E52B24" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#FF6B21" stopOpacity="0.16" />
                  </linearGradient>
                </defs>

                {/* Subtle radar grid */}
                {[1, 2, 3, 4].map((r) => (
                  <circle
                    key={r}
                    cx="275"
                    cy="245"
                    r={r * 58}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 6"
                  />
                ))}

                {/* Stylized Gujarat Silhouette */}
                <path
                  d="M 55 150 L 95 112 L 155 104 L 220 112 L 265 92 L 320 75 L 385 68 L 445 78 L 495 112 L 515 162 L 535 208 L 520 262 L 495 312 L 478 360 L 446 376 L 430 335 L 420 288 L 405 245 L 388 228 L 368 258 L 338 292 L 298 320 L 245 330 L 188 308 L 145 270 L 122 230 L 165 215 L 182 198 L 140 192 L 92 182 Z"
                  fill="url(#gujFill)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2"
                />

                {/* Highlighted Kutch Region */}
                <path
                  d="M 55 150 L 95 112 L 155 104 L 220 112 L 238 158 L 210 185 L 140 192 L 92 182 Z"
                  fill="url(#saurashtraGlow)"
                  stroke="#FF6B21"
                  strokeOpacity="0.6"
                  strokeWidth="1.4"
                />

                {/* Highlighted Saurashtra Peninsula */}
                <path
                  d="M 182 198 L 245 186 L 312 195 L 352 222 L 338 292 L 298 320 L 245 330 L 188 308 L 145 270 L 122 230 L 165 215 Z"
                  fill="url(#saurashtraGlow)"
                  stroke="#E52B24"
                  strokeOpacity="0.7"
                  strokeWidth="1.6"
                />

                {/* Connection arcs radiating from Rajkot HQ (only abstract coverage lines, no invented client names) */}
                {[
                  [145, 148],
                  [205, 225],
                  [205, 285],
                  [305, 265],
                  [402, 165],
                  [445, 232],
                  [462, 315],
                ].map(([tx, ty], i) => (
                  <g key={i}>
                    <path
                      d={`M 250 245 Q ${(250 + tx) / 2} ${(245 + ty) / 2 - 22} ${tx} ${ty}`}
                      fill="none"
                      stroke="rgba(255,107,33,0.48)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle cx={tx} cy={ty} r="4.5" fill="#FF6B21" />
                    <circle cx={tx} cy={ty} r="9" fill="#FF6B21" fillOpacity="0.22" />
                  </g>
                ))}

                {/* Rajkot HQ Marker */}
                <circle cx="250" cy="245" r="36" fill="url(#rajkotPulse)" />
                <circle cx="250" cy="245" r="10" fill="#E52B24" stroke="#ffffff" strokeWidth="2.5" />

                {/* Regional Labels only */}
                <text x="148" y="140" fill="#FFFFFF" fontSize="13" fontWeight="600" textAnchor="middle" letterSpacing="2" opacity="0.88">
                  KUTCH
                </text>
                <text x="242" y="298" fill="#FFFFFF" fontSize="12" fontWeight="600" textAnchor="middle" letterSpacing="2" opacity="0.82">
                  SAURASHTRA
                </text>
                <text x="435" y="170" fill="#A7ADB5" fontSize="11" fontWeight="500" textAnchor="middle" letterSpacing="2">
                  GUJARAT
                </text>
                <text x="250" y="226" fill="#FFFFFF" fontSize="13" fontWeight="700" textAnchor="middle">
                  RAJKOT HQ
                </text>
              </svg>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px] font-mono uppercase tracking-wider text-[#A7ADB5]">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#E52B24]" />
                  Rajkot Head Office
                </span>
                <span>Coverage: 31+ Cities in Gujarat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
