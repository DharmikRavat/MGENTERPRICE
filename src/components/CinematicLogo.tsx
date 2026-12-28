import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { SkipForward } from 'lucide-react'
import logoMeta from '@/data/logoMeta.json'
import { LogoBackdrop3D } from './LogoBackdrop3D'

interface CinematicLogoOverlayProps {
  onComplete: () => void
  onSkip: () => void
  active: boolean
}

const SCENE_LABELS = [
  'Initializing System',
  'M.G. Identity',
  'Safety Core',
  'Enterprise Mark',
  'Mission Pillars',
  'Protecting Lives',
]

function canUseWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export function CinematicLogoOverlay({ onComplete, onSkip, active }: CinematicLogoOverlayProps) {
  const shouldReduce = useReducedMotion()
  const [scene, setScene] = useState(0) // 0=dark, 1=red1, 2=red2, 3=greenG, 4=wordmark, 5=tagline, 6=complete
  const [hasWebGL, setHasWebGL] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const canvasW = logoMeta.canvas.w
  const canvasH = logoMeta.canvas.h

  const red1Paths = useMemo(() => logoMeta.paths.red1, [])
  const red2Paths = useMemo(() => logoMeta.paths.red2, [])
  const greenGPaths = useMemo(() => logoMeta.paths.greenG, [])

  useEffect(() => {
    setHasWebGL(canUseWebGL())
  }, [])

  useEffect(() => {
    if (!active) return

    if (shouldReduce) {
      setScene(6)
      const t = window.setTimeout(() => onComplete(), 900)
      return () => window.clearTimeout(t)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete()
        },
      })
      timelineRef.current = tl

      // Initial hidden state
      gsap.set('.mg-layer-red1', { opacity: 0, x: -90, z: 160, rotateY: -55, rotateX: 12, scale: 1.18 })
      gsap.set('.mg-layer-red2', { opacity: 0, y: 75, z: 140, rotateY: 50, rotateX: -14, scale: 1.16 })
      gsap.set('.mg-layer-greenG', {
        opacity: 0,
        scale: 0.72,
        rotate: -200,
        rotateY: -120,
        transformOrigin: `${logoMeta.greenG.cx}% ${logoMeta.greenG.cy}%`,
      })
      gsap.set('.mg-porcelain', { opacity: 0, scale: 0.94, clipPath: 'inset(0% 100% 0% 0% round 20px)' })
      gsap.set('.mg-wordmark', { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)', x: -16 })
      gsap.set('.mg-tag', { opacity: 0, y: 18, scale: 0.94 })
      gsap.set('.mg-full', { opacity: 0 })
      gsap.set('.mg-edge-red1, .mg-edge-red2, .mg-edge-green', { strokeDashoffset: 1, opacity: 0 })
      gsap.set('.mg-green-sweep', { xPercent: -140, opacity: 0 })
      gsap.set('.mg-sheen', { xPercent: -150, opacity: 0 })
      gsap.set('.mg-ambient-glow', { opacity: 0, scale: 0.7 })

      // Scene 1 – Dark Opening (0.0s -> 1.0s)
      tl.call(() => setScene(0), [], 0)
        .to('.mg-ambient-glow', { opacity: 0.7, scale: 1, duration: 1.0, ease: 'power2.out' }, 0.1)

      // Scene 2 – Red Logo Reveal (1.0s -> 2.8s)
      tl.call(() => setScene(1), [], 1.0)
        .to('.mg-layer-red1', {
          opacity: 1,
          x: 0,
          z: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.85,
          ease: 'expo.out',
        }, 1.0)
        .to('.mg-edge-red1', { opacity: 1, strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }, 1.1)
        .to('.mg-edge-red1', { opacity: 0, duration: 0.35, ease: 'power1.out' }, 1.9)
        .call(() => setScene(2), [], 1.75)
        .to('.mg-layer-red2', {
          opacity: 1,
          y: 0,
          z: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.85,
          ease: 'expo.out',
        }, 1.75)
        .to('.mg-edge-red2', { opacity: 1, strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' }, 1.85)
        .to('.mg-edge-red2', { opacity: 0, duration: 0.35, ease: 'power1.out' }, 2.6)

      // Scene 3 – Green G-shaped Logo Reveal (2.75s -> 4.1s)
      tl.call(() => setScene(3), [], 2.75)
        .to('.mg-layer-greenG', {
          opacity: 1,
          scale: 1,
          rotate: 0,
          rotateY: 0,
          duration: 1.15,
          ease: 'back.out(1.25)',
        }, 2.75)
        .to('.mg-edge-green', { opacity: 1, strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 2.9)
        .to('.mg-green-sweep', { opacity: 0.85, duration: 0.1 }, 3.15)
        .to('.mg-green-sweep', { xPercent: 180, duration: 0.85, ease: 'power2.inOut' }, 3.15)
        .to('.mg-green-sweep', { opacity: 0, duration: 0.2 }, 3.9)
        .to('.mg-edge-green', { opacity: 0, duration: 0.35, ease: 'power1.out' }, 3.85)

      // Scene 4 – Porcelain Light Plate + ENTERPRISES Text Reveal L->R (4.05s -> 5.25s)
      // Preserves exact original dark #2B2A29 text color with crisp high-contrast elegance!
      tl.call(() => setScene(4), [], 4.05)
        .to('.mg-porcelain', {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          duration: 0.85,
          ease: 'expo.inOut',
        }, 4.0)
        .to('.mg-wordmark', {
          opacity: 1,
          x: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
        }, 4.25)

      // Scene 5 – Tagline words individually (5.2s -> 6.1s)
      tl.call(() => setScene(5), [], 5.2)
        .to('.mg-tag-fire', { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'back.out(1.6)' }, 5.2)
        .to('.mg-tag-pipe1', { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' }, 5.42)
        .to('.mg-tag-safety', { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'back.out(1.6)' }, 5.52)
        .to('.mg-tag-pipe2', { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' }, 5.74)
        .to('.mg-tag-security', { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: 'back.out(1.6)' }, 5.84)

      // Scene 6 – Complete Logo lockup, subtle 3D depth sheen, HOLD 2.0 seconds (6.2s -> 8.2s)
      tl.call(() => setScene(6), [], 6.2)
        .to('.mg-full', { opacity: 1, duration: 0.35, ease: 'power2.out' }, 6.2)
        .to('.mg-sheen', { opacity: 0.65, duration: 0.08 }, 6.35)
        .to('.mg-sheen', { xPercent: 180, duration: 1.1, ease: 'power2.inOut' }, 6.35)
        .to('.mg-sheen', { opacity: 0, duration: 0.15 }, 7.35)
        .fromTo(
          '.mg-logo-stage',
          { rotateX: 4, rotateY: -3, scale: 0.99 },
          { rotateX: 0, rotateY: 0, scale: 1, duration: 1.4, ease: 'power2.out' },
          6.2
        )
        // Exact 2-second hold from 6.2s -> 8.2s before smooth handoff to hero
        .to({}, { duration: 0.85 }, 7.35)
    }, containerRef)

    return () => {
      timelineRef.current?.kill()
      ctx.revert()
    }
  }, [active, onComplete, shouldReduce])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080A0D]"
          style={{ perspective: '1200px' }}
          aria-label="M.G. ENTERPRISE cinematic logo reveal"
        >
          {/* Ambient radial glow */}
          <div
            className="mg-ambient-glow pointer-events-none absolute h-[520px] w-[820px] rounded-full blur-[120px]"
            style={{
              background:
                'radial-gradient(circle at 30% 50%, rgba(227,30,36,0.28) 0%, rgba(0,152,70,0.16) 45%, rgba(8,10,13,0) 75%)',
            }}
          />

          {/* Subtle engineering grid */}
          <div className="industrial-grid pointer-events-none absolute inset-0 opacity-35" />

          {/* R3F 3D Particle & Lighting Scene */}
          {hasWebGL && !shouldReduce && <LogoBackdrop3D phase={scene} />}

          {/* Main 3D logo assembly stage */}
          <div
            ref={logoRef}
            className="mg-logo-stage relative z-10 w-[90vw] max-w-[820px] px-4 sm:px-8"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Refined luminous porcelain plate that enters softly in Scene 4 so original dark ENTERPRISES text stays 100% legible & unchanged */}
            <div
              className="mg-porcelain logo-porcelain-plate pointer-events-none absolute -inset-x-3 -inset-y-4 sm:-inset-x-8 sm:-inset-y-7 rounded-[20px]"
              style={{ transform: 'translateZ(-18px)' }}
            />

            {/* Sheen sweep across complete logo in Scene 6 */}
            <div className="pointer-events-none absolute -inset-x-3 -inset-y-4 sm:-inset-x-8 sm:-inset-y-7 overflow-hidden rounded-[20px]">
              <div
                className="mg-sheen h-full w-1/3 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
                }}
              />
            </div>

            {/* Aspect-ratio locked container matching EXACT uploaded PNG (2000 x 488) */}
            <div
              className="relative w-full select-none"
              style={{ aspectRatio: `${canvasW} / ${canvasH}`, transformStyle: 'preserve-3d' }}
            >
              {/* Layer 1: Left Red Triangle */}
              <img
                src="/assets/logo/logo-red-1.png"
                alt=""
                aria-hidden="true"
                className="mg-layer-red1 pointer-events-none absolute inset-0 h-full w-full object-contain"
                style={{ transformOrigin: `${logoMeta.red1.cx}% ${logoMeta.red1.cy}%` }}
                draggable={false}
              />

              {/* Layer 2: Second Red Triangle */}
              <img
                src="/assets/logo/logo-red-2.png"
                alt=""
                aria-hidden="true"
                className="mg-layer-red2 pointer-events-none absolute inset-0 h-full w-full object-contain"
                style={{ transformOrigin: `${logoMeta.red2.cx}% ${logoMeta.red2.cy}%` }}
                draggable={false}
              />

              {/* Layer 3: Green G-shaped emblem */}
              <div
                className="mg-layer-greenG pointer-events-none absolute inset-0"
                style={{ transformOrigin: `${logoMeta.greenG.cx}% ${logoMeta.greenG.cy}%` }}
              >
                <img
                  src="/assets/logo/logo-green-g.png"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                  draggable={false}
                />
                {/* Green light sweep clipped to the green G area */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    WebkitMaskImage: 'url(/assets/logo/logo-green-g.png)',
                    maskImage: 'url(/assets/logo/logo-green-g.png)',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                >
                  <div
                    className="mg-green-sweep h-full w-1/3 -skew-x-12"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(160,255,196,0.95) 50%, transparent 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Layer 4: ENTERPRISES wordmark (exact dark original color) */}
              <img
                src="/assets/logo/logo-wordmark.png"
                alt=""
                aria-hidden="true"
                className="mg-wordmark pointer-events-none absolute inset-0 h-full w-full object-contain"
                draggable={false}
              />

              {/* Layer 5: Tagline words revealed individually with original red & green colors */}
              <img src="/assets/logo/logo-tag-fire.png" alt="" aria-hidden="true" className="mg-tag mg-tag-fire pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />
              <img src="/assets/logo/logo-tag-pipe1.png" alt="" aria-hidden="true" className="mg-tag mg-tag-pipe1 pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />
              <img src="/assets/logo/logo-tag-safety.png" alt="" aria-hidden="true" className="mg-tag mg-tag-safety pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />
              <img src="/assets/logo/logo-tag-pipe2.png" alt="" aria-hidden="true" className="mg-tag mg-tag-pipe2 pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />
              <img src="/assets/logo/logo-tag-security.png" alt="" aria-hidden="true" className="mg-tag mg-tag-security pointer-events-none absolute inset-0 h-full w-full object-contain" draggable={false} />

              {/* Layer 6: Exact complete original PNG lockup */}
              <img
                src="/assets/logo/logo-full.png"
                alt="M.G. ENTERPRISE — Fire | Safety | Security"
                className="mg-full pointer-events-none absolute inset-0 h-full w-full object-contain"
                draggable={false}
              />

              {/* SVG Travelling Light-Edge Contour Overlay (Scenes 2 & 3 only) */}
              <svg
                viewBox={`0 0 ${canvasW} ${canvasH}`}
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <filter id="glowRed" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glowGreen" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {red1Paths.map((d, idx) => (
                  <path
                    key={`r1-${idx}`}
                    d={d}
                    pathLength={1}
                    stroke="#FF5A4E"
                    strokeWidth="6"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    filter="url(#glowRed)"
                    className="mg-edge-red1"
                  />
                ))}
                {red2Paths.map((d, idx) => (
                  <path
                    key={`r2-${idx}`}
                    d={d}
                    pathLength={1}
                    stroke="#FF5A4E"
                    strokeWidth="6"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    filter="url(#glowRed)"
                    className="mg-edge-red2"
                  />
                ))}
                {greenGPaths.map((d, idx) => (
                  <path
                    key={`g-${idx}`}
                    d={d}
                    pathLength={1}
                    stroke="#3EFF93"
                    strokeWidth="6"
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    filter="url(#glowGreen)"
                    className="mg-edge-green"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Minimal telemetry phase label */}
          <div className="relative z-10 mt-14 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#A7ADB5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E52B24] shadow-[0_0_10px_#E52B24]" />
            <span>{SCENE_LABELS[Math.min(scene, SCENE_LABELS.length - 1)]}</span>
            <span className="text-white/25">/</span>
            <span className="text-white/60">0{Math.min(scene + 1, 6)}</span>
          </div>

          {/* Thin cinematic progress bar */}
          <div className="relative z-10 mt-4 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#E52B24] via-[#FF6B21] to-[#009846]"
              initial={{ width: '0%' }}
              animate={{ width: shouldReduce ? '100%' : `${((scene + 1) / 7) * 100}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
          </div>

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={() => {
              timelineRef.current?.kill()
              onSkip()
            }}
            className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/80 backdrop-blur-md transition hover:border-[#E52B24]/60 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
