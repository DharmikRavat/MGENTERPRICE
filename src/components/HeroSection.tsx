import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, Phone, Radio, ShieldCheck, Video, Flame } from 'lucide-react'
import { COMPANY } from '@/data/siteData'
import { HeroScene3D } from './HeroScene3D'
import { Magnetic } from './ui/magnetic'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  introDone: boolean
  onDockChange: (docked: boolean) => void
}

function hasWebGLSupport() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export function HeroSection({ introDone, onDockChange }: HeroSectionProps) {
  const shouldReduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const flyingLogoRef = useRef<HTMLDivElement>(null)
  const placeholderRef = useRef<HTMLDivElement>(null)
  const [webglOk, setWebglOk] = useState(true)
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    setWebglOk(hasWebGLSupport())
    const mq = window.matchMedia('(min-width: 640px)')
    const check = () => setIsDesktop(mq.matches)
    check()
    mq.addEventListener('change', check)
    return () => mq.removeEventListener('change', check)
  }, [])

  // GSAP ScrollTrigger: smoothly glide & scale the exact original logo from the Hero stage into the top-left Navbar slot
  useEffect(() => {
    const flying = flyingLogoRef.current
    const placeholder = placeholderRef.current
    const section = sectionRef.current
    if (!flying || !placeholder || !section) return

    if (shouldReduce) {
      onDockChange(true)
      return
    }

    let st: ScrollTrigger | null = null

    const setup = () => {
      st?.kill()
      const slot = document.getElementById('nav-logo-slot')
      if (!slot) return

      const fromRect = placeholder.getBoundingClientRect()
      const toRect = slot.getBoundingClientRect()

      const startTop = fromRect.top + window.scrollY
      const startLeft = fromRect.left
      const startW = fromRect.width
      const startH = fromRect.height

      const scaleX = toRect.width / startW
      const scaleY = toRect.height / startH
      const targetScale = Math.min(scaleX, scaleY)
      const dx = (toRect.left + toRect.width / 2) - (startLeft + startW / 2)
      const dy = (toRect.top + toRect.height / 2) - (startTop + startH / 2)

      gsap.set(flying, {
        position: 'fixed',
        top: startTop,
        left: startLeft,
        width: startW,
        height: startH,
        x: 0,
        y: 0,
        scale: 1,
        opacity: introDone ? 1 : 0,
        transformOrigin: 'center center',
        zIndex: 55,
      })

      st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=340',
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress
          gsap.set(flying, {
            x: dx * p,
            y: dy * p,
            scale: 1 + (targetScale - 1) * p,
            opacity: !introDone ? 0 : p >= 0.96 ? 0 : 1,
            pointerEvents: 'none',
          })
          onDockChange(p >= 0.92)
        },
        onRefresh: () => {
          if (window.scrollY > 340) {
            gsap.set(flying, { opacity: 0 })
            onDockChange(true)
          }
        },
      })

      if (window.scrollY > 340) {
        gsap.set(flying, { opacity: 0 })
        onDockChange(true)
      } else {
        onDockChange(false)
      }
    }

    const timer = window.setTimeout(setup, 60)
    window.addEventListener('resize', setup)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', setup)
      st?.kill()
    }
  }, [introDone, onDockChange, shouldReduce])

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080A0D] pt-24 pb-16"
    >
      {/* Fallback / atmospheric architectural backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/hero-fallback.jpg)' }}
      />

      {/* Interactive Three.js 3D Industrial Building (desktop/tablet with WebGL) */}
      {webglOk && isDesktop && !shouldReduce && (
        <div className="pointer-events-none absolute inset-0 opacity-85 mix-blend-screen sm:mix-blend-normal">
          <HeroScene3D />
        </div>
      )}

      {/* Cinematic dark gradient scrims ensuring crisp left-side typography contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,10,13,0.96) 0%, rgba(8,10,13,0.82) 42%, rgba(8,10,13,0.38) 76%, rgba(8,10,13,0.68) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,10,13,0.72) 0%, rgba(8,10,13,0.08) 38%, rgba(8,10,13,0.95) 100%)',
        }}
      />

      {/* Red volumetric glow edge + subtle scan line */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(229,43,36,0.28) 0%, transparent 70%)' }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E52B24]/60 to-transparent animate-hero-scan" />

      {/* Scroll-linked floating logo element (exact original PNG on crisp porcelain plate) */}
      {!shouldReduce && (
        <div
          ref={flyingLogoRef}
          aria-hidden="true"
          className="pointer-events-none flex items-center justify-center rounded-2xl logo-porcelain-plate px-3.5 py-2 sm:px-4 sm:py-2.5 will-change-transform opacity-0"
        >
          <img
            src="/assets/logo/logo-full.png"
            alt="M.G. ENTERPRISE — Fire | Safety | Security"
            className="h-full w-auto max-w-full object-contain"
            draggable={false}
          />
        </div>
      )}

      {/* Main foreground content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* Placeholder slot that anchors the flying scroll-linked hero logo */}
          <div
            ref={placeholderRef}
            className="mb-8 flex h-[74px] w-[300px] sm:h-[88px] sm:w-[360px] items-center justify-center"
          >
            {/* On mobile or reduced motion, render static logo right here */}
            {shouldReduce && (
              <div className="logo-porcelain-plate flex h-full w-full items-center justify-center rounded-2xl px-4 py-2.5">
                <img
                  src="/assets/logo/logo-full.png"
                  alt="M.G. ENTERPRISE — Fire | Safety | Security"
                  className="h-full w-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Kicker badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 18 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E52B24]/35 bg-[#E52B24]/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#E52B24] shadow-[0_0_12px_#E52B24] animate-pulse" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/90">
              Rajkot, Gujarat · 31+ Cities Coverage
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 26 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]"
          >
            <span className="block">{COMPANY.heroHeadingLine1}</span>
            <span className="mt-1 block bg-gradient-to-r from-[#E52B24] via-[#FF6B21] to-white bg-clip-text text-transparent">
              {COMPANY.heroHeadingLine2}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A7ADB5] sm:text-lg md:text-xl"
          >
            {COMPANY.heroSubheading}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('#services')}
                className="group inline-flex h-13 items-center gap-2.5 rounded-xl bg-[#E52B24] px-7 text-sm font-semibold tracking-wide text-white shadow-[0_0_32px_rgba(229,43,36,0.4)] transition hover:bg-[#ff3b33] hover:shadow-[0_0_44px_rgba(229,43,36,0.6)] cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex h-13 items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10 cursor-pointer"
              >
                <Phone className="h-4 w-4 text-[#FF6B21]" />
                <span>Contact Our Experts</span>
              </button>
            </Magnetic>
          </motion.div>

          {/* Interactive System Capability Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
            transition={{ duration: 0.75, delay: 0.62 }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { icon: Flame, label: 'Fire Alarm', sub: '24/7 Detection' },
              { icon: ShieldCheck, label: 'Suppression', sub: 'Clean Agent' },
              { icon: Video, label: 'CCTV Systems', sub: 'IP & Analogue' },
              { icon: Radio, label: 'PA & Talk-Back', sub: 'Zonal Audio' },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-panel rounded-xl px-3.5 py-3 transition hover:border-[#E52B24]/40"
              >
                <item.icon className="mb-1.5 h-4 w-4 text-[#E52B24]" />
                <div className="text-xs font-semibold text-white">{item.label}</div>
                <div className="text-[11px] text-[#A7ADB5]">{item.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: introDone ? 0.85 : 0 }}
        transition={{ delay: 0.85 }}
        aria-label="Scroll to About Us"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-[#A7ADB5] transition hover:text-white md:flex cursor-pointer"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-[#E52B24]" />
      </motion.button>
    </section>
  )
}
