import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, MessageCircle, Shield, X } from 'lucide-react'
import { BRAND_PARTNERS, SERVICES, type ServiceItem } from '@/data/siteData'
import { buildWhatsAppUrl } from './WhatsAppFloat'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void
}

function ServiceCard3D({
  service,
  onSelect,
}: {
  service: ServiceItem
  onSelect: (s: ServiceItem) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const shouldReduce = useReducedMotion()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduce || !cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      mx: x * 100,
      my: y * 100,
    })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })

  const accentColor =
    service.accent === 'orange' ? '#FF6B21' : service.accent === 'green' ? '#009846' : '#E52B24'

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => onSelect(service)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(service)
          }
        }}
        style={{
          transform: shouldReduce
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.25s ease-out, border-color 0.3s ease, box-shadow 0.3s ease',
        }}
        className="group glass-panel relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-6 hover:border-[#E52B24]/50 hover:shadow-[0_24px_64px_-24px_rgba(229,43,36,0.3)]"
      >
        {/* Dynamic spotlight following mouse */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, ${accentColor}22, transparent 60%)`,
          }}
        />

        {/* Top header */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#A7ADB5]">
            SYSTEM {service.number}
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 12px ${accentColor}` }}
          />
        </div>

        {/* Equipment stage */}
        <div className="relative z-10 my-5 flex h-48 items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-gradient-to-b from-[#1a2029]/80 to-[#0c0f14]/90 p-4">
          <div
            className="pointer-events-none absolute inset-x-8 bottom-0 h-16 rounded-full blur-2xl opacity-35 transition-opacity group-hover:opacity-65"
            style={{ background: accentColor }}
          />
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="relative z-10 max-h-full w-auto max-w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Text */}
        <div className="relative z-10 flex flex-1 flex-col">
          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#FF6B21]">
            {service.tagline}
          </p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#A7ADB5]">
            {service.description}
          </p>

          {/* Feature preview pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {service.features.slice(0, 3).map((f) => (
              <span
                key={f}
                className="rounded-md border border-white/8 bg-white/5 px-2.5 py-1 text-[11px] text-white/75"
              >
                {f}
              </span>
            ))}
            {service.features.length > 3 && (
              <span className="rounded-md border border-white/8 bg-white/5 px-2.5 py-1 text-[11px] text-[#A7ADB5]">
                +{service.features.length - 3} more
              </span>
            )}
          </div>

          <div className="mt-auto pt-6">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition group-hover:text-[#E52B24]">
              <span>Learn More</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [selected, setSelected] = useState<ServiceItem | null>(null)

  return (
    <section id="services" className="relative overflow-hidden bg-[#0c0f14] py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(229,43,36,0.14) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
              <span className="h-[1px] w-8 bg-[#E52B24]" />
              <span>Integrated Solutions</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Core <span className="text-[#E52B24]">Services</span>
            </h2>
            <p className="mt-4 text-base text-[#A7ADB5] sm:text-lg">
              End-to-end engineering across fire detection, suppression, surveillance, alerting, and
              emergency communication infrastructure.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-[#A7ADB5]">
            <Layers className="h-4 w-4 text-[#FF6B21]" />
            <span>06 Engineered Systems</span>
          </div>
        </div>

        {/* Service 3D Card Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard3D key={service.id} service={service} onSelect={setSelected} />
          ))}
        </div>

        {/* Ecosystem Brands listed in company brochure */}
        <div className="mt-16 rounded-2xl border border-white/8 bg-[#15191F]/60 px-6 py-7 backdrop-blur-md">
          <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#A7ADB5]">
            <Shield className="h-3.5 w-3.5 text-[#E52B24]" />
            <span>System Brands Referenced in Our Product Portfolio</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {BRAND_PARTNERS.map((brand) => (
              <span
                key={brand}
                className="rounded-lg border border-white/8 bg-[#0c0f14]/80 px-3.5 py-2 text-xs font-medium tracking-wide text-white/80"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Dedicated Service Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12161d] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#E52B24] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
                System {selected.number} · Technical Overview
              </div>
              <h3 className="mt-2 pr-12 text-2xl font-bold text-white sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#FF6B21]">{selected.tagline}</p>

              <div className="mt-6 grid gap-6 md:grid-cols-12">
                <div className="flex flex-col gap-4 md:col-span-5">
                  <div className="flex h-56 items-center justify-center rounded-2xl border border-white/10 bg-[#080A0D]/80 p-4">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                  {selected.secondaryImage && (
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2">
                      <img
                        src={selected.secondaryImage}
                        alt={`${selected.title} Architecture`}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                <div className="md:col-span-7">
                  <p className="text-base leading-relaxed text-[#A7ADB5]">{selected.description}</p>

                  {selected.types && (
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                        System Types
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selected.types.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-[#E52B24]/30 bg-[#E52B24]/10 px-3 py-1.5 text-xs font-medium text-white"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                      Included Components &amp; Key Features
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selected.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-white/90">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E52B24]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selected.applications && (
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                        Applications
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selected.applications.map((a) => (
                          <span
                            key={a}
                            className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[#A7ADB5]"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.brands && (
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                        Associated Brands
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {selected.brands.map((b) => (
                          <span
                            key={b}
                            className="rounded-md border border-white/10 bg-[#1a2029] px-2.5 py-1 text-xs text-white/85"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      size="lg"
                      onClick={() => {
                        const name = selected.title
                        setSelected(null)
                        onEnquireService(name)
                      }}
                    >
                      <span>Request Consultation</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello M.G. ENTERPRISE, I would like to enquire about *${selected.title}*.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#25D366]/45 bg-[#25D366]/15 px-6 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366] hover:text-[#08120c]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setSelected(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
