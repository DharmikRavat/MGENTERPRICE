import React from 'react'
import { MessageCircle } from 'lucide-react'
import { COMPANY } from '@/data/siteData'

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function WhatsAppFloat() {
  const href = buildWhatsAppUrl(
    'Hello M.G. ENTERPRISE, I would like to enquire about your Fire Safety, Security & Communication Systems.'
  )

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp (+91 90333 30414)"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#25D366]/45 bg-[#0e1512]/92 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(37,211,102,0.28)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-[#25D366] hover:bg-[#128C7E] sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366]/45" />
        <MessageCircle className="relative h-5 w-5 text-[#25D366] transition-colors group-hover:text-white" />
      </span>
      <span className="hidden pr-1 sm:inline">WhatsApp Enquiry</span>
    </a>
  )
}
