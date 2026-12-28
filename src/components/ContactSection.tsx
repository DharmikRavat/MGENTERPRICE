import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { COMPANY, PRODUCTS, SERVICES } from '@/data/siteData'
import { buildWhatsAppUrl } from './WhatsAppFloat'
import { Button } from './ui/button'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long'),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().optional(),
  service: z.string().trim().min(1, 'Please select a service or product'),
  details: z.string().trim().min(10, 'Please share brief project details (at least 10 characters)'),
})

type ContactFormData = z.infer<typeof contactSchema>

interface ContactSectionProps {
  preselectedService: string
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState<ContactFormData | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      company: '',
      service: SERVICES[0].title,
      details: '',
    },
  })

  useEffect(() => {
    if (preselectedService) {
      setValue('service', preselectedService, { shouldValidate: true })
      setSubmitted(null)
    }
  }, [preselectedService, setValue])

  const onSubmit = (data: ContactFormData) => {
    setSubmitted(data)
  }

  const buildMailtoHref = (data: ContactFormData) => {
    const subject = encodeURIComponent(`Project Enquiry: ${data.service} — ${data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nCompany: ${data.company || 'N/A'}\nService / Product: ${data.service}\n\nProject Details:\n${data.details}`
    )
    return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
  }

  const buildEnquiryWhatsAppHref = (data: ContactFormData) => {
    const msg = [
      '*New Project Enquiry — M.G. ENTERPRISE*',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Company: ${data.company || 'N/A'}`,
      `Service / Product: ${data.service}`,
      '',
      `Project Details: ${data.details}`,
    ].join('\n')
    return buildWhatsAppUrl(msg)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0c0f14] py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(229,43,36,0.18) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#E52B24]">
            <span className="h-[1px] w-8 bg-[#E52B24]" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            LET&apos;S MAKE YOUR SPACE <span className="text-[#E52B24]">SAFER.</span>
          </h2>
          <p className="mt-4 text-base text-[#A7ADB5] sm:text-lg">
            Connect directly with our Rajkot team for site surveys, system design, supply,
            installation, and ongoing maintenance across Gujarat.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Info + Map */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Click-to-call phone cards */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B21]">
                <Phone className="h-4 w-4 text-[#E52B24]" />
                <span>Direct Telephone</span>
              </div>
              <div className="space-y-3">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080A0D]/80 px-4 py-3.5 text-base font-semibold text-white transition hover:border-[#E52B24] hover:bg-[#E52B24]/10"
                  >
                    <span>{phone.display}</span>
                    <span className="rounded-md bg-[#E52B24]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E52B24]">
                      Call Now
                    </span>
                  </a>
                ))}
                <a
                  href={buildWhatsAppUrl(
                    'Hello M.G. ENTERPRISE, I would like to enquire about Fire Safety, Security & Communication Systems.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-3.5 text-base font-semibold text-white transition hover:border-[#25D366] hover:bg-[#25D366]/20"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-5 w-5 text-[#25D366]" />
                    <span>{COMPANY.whatsapp.display}</span>
                  </span>
                  <span className="rounded-md bg-[#25D366]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#25D366]">
                    WhatsApp
                  </span>
                </a>
              </div>
            </div>

            {/* Email & Address */}
            <div className="glass-panel space-y-5 rounded-2xl p-6">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B21]">
                  <Mail className="h-4 w-4 text-[#E52B24]" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="break-all text-base font-semibold text-white transition hover:text-[#E52B24]"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="h-[1px] bg-white/10" />

              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B21]">
                  <MapPin className="h-4 w-4 text-[#E52B24]" />
                  <span>Head Office Address</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A7ADB5]">
                  {COMPANY.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <a
                  href={COMPANY.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E52B24] hover:text-[#ff5952]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#15191F]">
              <iframe
                title="M.G. ENTERPRISE Rajkot Location Map"
                src={COMPANY.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 grayscale-[35%] contrast-[1.08]"
              />
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-10">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#009846]/40 bg-[#009846]/15 text-[#00c45c]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-white">
                    Enquiry Ready to Send
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7ADB5]">
                    Thank you, <strong className="text-white">{submitted.name}</strong>. Your
                    enquiry details for <strong className="text-white">{submitted.service}</strong>{' '}
                    have been validated. Because this website runs directly in your browser, please
                    launch your email client below or call our office directly to transmit it.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-[#080A0D]/80 p-4 text-xs leading-relaxed text-[#A7ADB5]">
                    <div><span className="text-white">Phone:</span> {submitted.phone}</div>
                    <div><span className="text-white">Email:</span> {submitted.email}</div>
                    {submitted.company && (
                      <div><span className="text-white">Company:</span> {submitted.company}</div>
                    )}
                    <div className="mt-2"><span className="text-white">Details:</span> {submitted.details}</div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildEnquiryWhatsAppHref(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#08120c] shadow-[0_0_24px_rgba(37,211,102,0.3)] transition hover:bg-[#32e073]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Share on WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#E52B24] px-6 text-sm font-semibold text-white transition hover:bg-[#ff3b33]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email App</span>
                    </a>
                    <a
                      href={COMPANY.phones[0].href}
                      className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4 text-[#FF6B21]" />
                      <span>Call {COMPANY.phones[0].display}</span>
                    </a>
                    <Button
                      variant="ghost"
                      size="lg"
                      onClick={() => {
                        setSubmitted(null)
                        reset()
                      }}
                    >
                      New Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      Project Enquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-[#A7ADB5]">
                      Share your requirements for a tailored site survey and system proposal.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        {...register('name')}
                        className="w-full rounded-xl border border-white/12 bg-[#080A0D]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#ff6b63]">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        {...register('phone')}
                        className="w-full rounded-xl border border-white/12 bg-[#080A0D]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#ff6b63]">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        {...register('email')}
                        className="w-full rounded-xl border border-white/12 bg-[#080A0D]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#ff6b63]">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                        Company / Organisation
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Optional"
                        {...register('company')}
                        className="w-full rounded-xl border border-white/12 bg-[#080A0D]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                      Service / Product Required *
                    </label>
                    <select
                      id="service"
                      {...register('service')}
                      className="w-full rounded-xl border border-white/12 bg-[#080A0D] px-4 py-3 text-sm text-white focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                    >
                      <optgroup label="Core Systems">
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Special Fire Electrical Items">
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                      <option value="General Fire Safety Consultation">
                        General Fire Safety Consultation
                      </option>
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-[#ff6b63]">{errors.service.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="details" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/80">
                      Project Details *
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="Location (city), facility type (industrial / hospital / residential / school / office), and system requirements..."
                      {...register('details')}
                      className="w-full resize-none rounded-xl border border-white/12 bg-[#080A0D]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#E52B24] focus:outline-none focus:ring-1 focus:ring-[#E52B24]"
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-[#ff6b63]">{errors.details.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full rounded-xl py-3.5 text-sm font-semibold sm:w-auto sm:px-10"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare &amp; Send Enquiry</span>
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
