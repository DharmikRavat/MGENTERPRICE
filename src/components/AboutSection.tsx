import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Eye, Target } from 'lucide-react'
import { COMPANY } from '@/data/siteData'
import { AboutEquipment3D } from './AboutEquipment3D'

export function AboutSection() {
  const shouldReduce = useReducedMotion()
  const [webglOk, setWebglOk] = useState(true)

  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      setWebglOk(!!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))))
    } catch {
      setWebglOk(false)
    }
  }, [])

  return (
    <section id="about" className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-32">
      <div className="industrial-grid-fine pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(255,107,33,0.14) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top split: Content + 3D Rotating Industrial Safety Equipment */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
              <span className="h-[1px] w-8 bg-[#E52B24]" />
              <span>About Company</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              About <span className="text-[#E52B24]">{COMPANY.name}</span>
            </h2>

            <p className="mt-6 text-lg font-medium leading-relaxed text-white/90">
              {COMPANY.aboutSummary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A7ADB5]">
              {COMPANY.aboutBody1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A7ADB5]">
              {COMPANY.aboutBody2}
            </p>

            {/* Core sectors */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {['Residential', 'Commercial', 'Industrial', 'Institutional'].map((sector) => (
                <span
                  key={sector}
                  className="rounded-lg border border-white/10 bg-[#15191F] px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/85"
                >
                  {sector}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
              {webglOk && !shouldReduce ? (
                <AboutEquipment3D />
              ) : (
                <div className="flex h-[380px] items-center justify-center p-6">
                  <img
                    src="/assets/equipment/fire-alarm-panels.png"
                    alt="Fire Alarm Control Panels & Detection Equipment"
                    className="max-h-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)]"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-8 sm:p-10"
          >
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#E52B24]/15 blur-3xl" />
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E52B24]/30 bg-[#E52B24]/10 text-[#E52B24]">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white">OUR VISION</h3>
            <p className="mt-4 text-base leading-relaxed text-[#A7ADB5] italic">
              "{COMPANY.vision}"
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-8 sm:p-10"
          >
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-[#FF6B21]/15 blur-3xl" />
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6B21]/30 bg-[#FF6B21]/10 text-[#FF6B21]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white">OUR MISSION</h3>
            <ul className="mt-4 space-y-3">
              {COMPANY.mission.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#A7ADB5] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E52B24]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
