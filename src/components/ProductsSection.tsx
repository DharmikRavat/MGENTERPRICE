import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BatteryCharging,
  Bell,
  Cpu,
  DoorOpen,
  Gauge,
  Lightbulb,
  MessageCircle,
  MessageSquarePlus,
  PhoneCall,
  Radio,
  Siren,
  Wind,
  Zap,
} from 'lucide-react'
import { PRODUCTS, type ProductItem } from '@/data/siteData'
import { buildWhatsAppUrl } from './WhatsAppFloat'
import { cn } from '@/lib/utils'

interface ProductsSectionProps {
  onEnquireProduct: (productName: string) => void
}

const CATEGORIES = [
  'All',
  'Hooters & Sirens',
  'Visual Alerting',
  'Detection & Control',
  'Power & Communication',
] as const

function ProductIcon({ iconKey }: { iconKey: ProductItem['iconKey'] }) {
  const cls = 'h-5 w-5 text-[#E52B24]'
  switch (iconKey) {
    case 'bell':
      return <Bell className={cls} />
    case 'radio':
      return <Radio className={cls} />
    case 'zap':
      return <Zap className={cls} />
    case 'lightbulb':
      return <Lightbulb className="h-5 w-5 text-[#FF6B21]" />
    case 'door':
      return <DoorOpen className="h-5 w-5 text-[#009846]" />
    case 'phone':
      return <PhoneCall className={cls} />
    case 'battery':
      return <BatteryCharging className="h-5 w-5 text-[#009846]" />
    case 'wind':
      return <Wind className="h-5 w-5 text-[#FF6B21]" />
    case 'siren-sm':
    case 'siren-md':
    case 'siren-lg':
      return <Siren className={cls} />
    case 'cpu':
      return <Cpu className="h-5 w-5 text-[#FF6B21]" />
    case 'gauge':
      return <Gauge className={cls} />
    default:
      return <Bell className={cls} />
  }
}

export function ProductsSection({ onEnquireProduct }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filtered =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  return (
    <section id="products" className="relative overflow-hidden bg-[#080A0D] py-24 sm:py-32">
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#FF6B21]">
              <span className="h-[1px] w-8 bg-[#FF6B21]" />
              <span>Special Fire Electrical Items</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Product <span className="text-[#E52B24]">Catalogue</span>
            </h2>
            <p className="mt-4 text-base text-[#A7ADB5] sm:text-lg">
              Industrial hooters, sirens, visual alerting units, detectors, power backups, and
              control accessories. Contact our team for exact model availability and technical data
              sheets.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium tracking-wide transition cursor-pointer',
                  activeCategory === cat
                    ? 'bg-[#E52B24] text-white shadow-[0_0_20px_rgba(229,43,36,0.35)]'
                    : 'border border-white/10 bg-[#15191F] text-[#A7ADB5] hover:border-white/25 hover:text-white'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Showcase Strip of Special Fire Electrical Items from Brochure */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="glass-panel flex items-center gap-6 rounded-2xl p-6">
            <img
              src="/assets/equipment/special-fire-electrics-1.png"
              alt="Fire hooters, sounders, detectors and electrical items"
              className="h-28 w-auto max-w-[160px] object-contain sm:h-32"
              loading="lazy"
            />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E52B24]">
                Audible &amp; Detection Range
              </div>
              <h3 className="mt-1 text-lg font-bold text-white">Hooters, Sirens &amp; Gas Detection</h3>
              <p className="mt-1.5 text-sm text-[#A7ADB5]">
                Complete lineup covering Gujarati, Revolving &amp; Multitone hooters plus 0.5 km,
                1 km &amp; 2 km industrial sirens.
              </p>
            </div>
          </div>
          <div className="glass-panel flex items-center gap-6 rounded-2xl p-6">
            <img
              src="/assets/equipment/special-fire-electrics-2.png"
              alt="Fire panel accessories, exit lighting and alert modules"
              className="h-28 w-auto max-w-[160px] object-contain sm:h-32"
              loading="lazy"
            />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B21]">
                Signaling &amp; Power Range
              </div>
              <h3 className="mt-1 text-lg font-bold text-white">Alerting, Dialers &amp; Panel Controls</h3>
              <p className="mt-1.5 text-sm text-[#A7ADB5]">
                Beam Lights, Exit Lights, GSM Dialers, Alarm Panel Batteries, Booster Circuits &amp;
                Pump Panels.
              </p>
            </div>
          </div>
        </div>

        {/* Individual Product Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.24) }}
              className="group glass-panel glass-panel-hover flex flex-col rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0c0f14] transition group-hover:border-[#E52B24]/45">
                  <ProductIcon iconKey={product.iconKey} />
                </div>
                <span className="font-mono text-[11px] tracking-wider text-white/40">
                  {product.code}
                </span>
              </div>

              <div className="mt-4">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#FF6B21]">
                  {product.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-white">{product.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A7ADB5]">
                  {product.summary}
                </p>
              </div>

              <div className="mt-auto flex items-center gap-2 pt-5">
                <button
                  type="button"
                  onClick={() => onEnquireProduct(product.name)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-[#E52B24] hover:bg-[#E52B24] cursor-pointer"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  <span>Enquire</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello M.G. ENTERPRISE, I would like specs and a quotation for: *${product.name}* (${product.code}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Enquire about ${product.name} on WhatsApp`}
                  aria-label={`Enquire about ${product.name} on WhatsApp`}
                  className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 text-[#25D366] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#08120c]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
