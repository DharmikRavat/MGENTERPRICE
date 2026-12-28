import React from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { COMPANY, NAV_LINKS, SERVICES } from '@/data/siteData'
import { buildWhatsAppUrl } from './WhatsAppFloat'

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#06080a] text-[#A7ADB5]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="logo-porcelain-plate inline-flex items-center rounded-xl px-4 py-2.5">
              <img
                src="/assets/logo/logo-full.png"
                alt="M.G. ENTERPRISE — Fire | Safety | Security"
                className="h-11 w-auto object-contain"
              />
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">{COMPANY.name}</h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[#FF6B21]">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7ADB5]">
              End-to-end fire safety, security, and communication solutions serving 31+ cities
              across Gujarat, Saurashtra, and Kutch.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(link.href)
                    }}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('#services')
                    }}
                    className="transition hover:text-white"
                  >
                    {s.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Contact Info
            </h4>
            <div className="mt-4 space-y-3 text-sm">
              {COMPANY.phones.map((p) => (
                <a
                  key={p.display}
                  href={p.href}
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E52B24]" />
                  <span>{p.display}</span>
                </a>
              ))}
              <a
                href={buildWhatsAppUrl(
                  'Hello M.G. ENTERPRISE, I would like to enquire about your Fire Safety, Security & Communication Systems.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#25D366] transition hover:text-[#4ef088]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp: {COMPANY.whatsapp.display}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 break-all transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E52B24]" />
                <span>{COMPANY.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E52B24]" />
                <span>{COMPANY.addressLines.join(' ')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A7ADB5] sm:flex-row">
          <p>{COMPANY.copyright}</p>
          <p className="font-mono tracking-wider text-white/60">
            RAJKOT · SAURASHTRA · KUTCH · GUJARAT
          </p>
        </div>
      </div>
    </footer>
  )
}
