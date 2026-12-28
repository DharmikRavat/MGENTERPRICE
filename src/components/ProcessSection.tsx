import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { PROCESS_STEPS } from '@/data/siteData'
import { cn } from '@/lib/utils'

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = PROCESS_STEPS[activeIdx]
  const progressPct = ((activeIdx + 1) / PROCESS_STEPS.length) * 100

  return (
    <section id="process" className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-32">
      <div className="industrial-grid-fine pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
              <span className="h-[1px] w-8 bg-[#E52B24]" />
              <span>Execution Workflow</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Fire Alarm <span className="text-[#E52B24]">Installation Process</span>
            </h2>
            <p className="mt-4 text-base text-[#A7ADB5] sm:text-lg">
              A disciplined 7-step methodology from initial site survey to final testing, training,
              and documentation handover.
            </p>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#A7ADB5]">
            Step <span className="text-white">{active.label}</span> / 07
          </div>
        </div>

        {/* Animated Progress Track */}
        <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[#E52B24] via-[#FF6B21] to-[#009846]"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>

        {/* Interactive Step Selector Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {PROCESS_STEPS.map((s, idx) => {
            const isActive = idx === activeIdx
            const isDone = idx < activeIdx
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  'relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                  isActive
                    ? 'border-[#E52B24] bg-[#E52B24]/15 shadow-[0_0_24px_rgba(229,43,36,0.2)]'
                    : isDone
                      ? 'border-[#009846]/40 bg-[#15191F]/80 hover:border-[#009846]/70'
                      : 'border-white/8 bg-[#15191F]/50 hover:border-white/25'
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      'font-mono text-xs font-semibold',
                      isActive ? 'text-[#E52B24]' : isDone ? 'text-[#00c45c]' : 'text-[#A7ADB5]'
                    )}
                  >
                    {s.label}
                  </span>
                  {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-[#00c45c]" />}
                </div>
                <div className="mt-2 line-clamp-2 text-xs font-semibold leading-snug text-white">
                  {s.title}
                </div>
              </button>
            )
          })}
        </div>

        {/* Featured Active Step 3D Showcase Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.step}
              initial={{ opacity: 0, y: 18, rotateX: 4 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: '1000px' }}
              className="glass-panel grid overflow-hidden rounded-3xl lg:grid-cols-12"
            >
              <div className="relative overflow-hidden bg-[#0c0f14] lg:col-span-6">
                <img
                  src={active.image}
                  alt={active.title}
                  className="h-64 w-full object-cover sm:h-80 lg:h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080A0D]/70 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#E52B24] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg">
                  {active.step === 7 ? 'Final Step' : `Step ${active.step}`}
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF6B21]">
                  {active.subtitle}
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#A7ADB5] sm:text-lg">
                  {active.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev + 1) % PROCESS_STEPS.length)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E52B24] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff3b33] cursor-pointer"
                  >
                    <span>
                      {activeIdx === PROCESS_STEPS.length - 1 ? 'Restart Walkthrough' : 'Next Step'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {activeIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => prev - 1)}
                      className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 cursor-pointer"
                    >
                      Previous
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
