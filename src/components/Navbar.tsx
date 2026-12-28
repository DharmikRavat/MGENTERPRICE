import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, RotateCcw, X } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '@/data/siteData'
import { cn } from '@/lib/utils'

interface NavbarProps {
  onReplayIntro: () => void
  scrolled: boolean
  activeSection: string
  dockLogoVisible: boolean
}

export function Navbar({ onReplayIntro, scrolled, activeSection, dockLogoVisible }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-white/10 bg-[#080A0D]/88 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#080A0D]/80 via-[#080A0D]/30 to-transparent'
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Reserved top-left logo slot where the hero scroll-linked logo docks seamlessly */}
          <a
            href="#home"
            id="nav-logo-slot"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            aria-label="M.G. ENTERPRISE Home"
            className="relative flex h-12 w-[188px] sm:w-[218px] shrink-0 items-center justify-center rounded-xl transition-opacity duration-300"
          >
            {/* Docked crisp original logo (fades in smoothly when scroll progress completes docking) */}
            <div
              className={cn(
                'logo-porcelain-plate flex h-full w-full items-center justify-center rounded-xl px-2.5 py-1.5 transition-all duration-300',
                dockLogoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              )}
            >
              <img
                src="/assets/logo/logo-full.png"
                alt="M.G. ENTERPRISE — Fire | Safety | Security"
                className="h-full w-auto max-w-full object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.filter((l) => l.href !== '#contact').map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={cn(
                    'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-white' : 'text-[#A7ADB5] hover:text-white'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[#E52B24]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay 3D Logo Intro"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#A7ADB5] transition hover:border-white/25 hover:text-white cursor-pointer"
              aria-label="Replay 3D Logo Intro"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick('#contact')
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E52B24] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(229,43,36,0.35)] transition hover:bg-[#ff3b33] hover:shadow-[0_0_32px_rgba(229,43,36,0.55)]"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onReplayIntro}
              aria-label="Replay 3D Logo Intro"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#A7ADB5]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 z-40 border-b border-white/10 bg-[#080A0D]/96 px-6 pb-8 pt-4 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className={cn(
                    'rounded-lg px-4 py-3 text-base font-medium transition',
                    link.href === '#contact'
                      ? 'mt-3 bg-[#E52B24] text-center text-white shadow-[0_0_24px_rgba(229,43,36,0.35)]'
                      : 'text-[#A7ADB5] hover:bg-white/5 hover:text-white'
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-[#A7ADB5]">
              {COMPANY.phones.map((p) => (
                <a key={p.display} href={p.href} className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-[#E52B24]" />
                  <span>{p.display}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
