import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react"
import type { Metadata } from "next"

import { CONTACT } from "@/lib/constants"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

export const metadata: Metadata = {
  title: "Contacto | Suarez Estudio Contable",
  description:
    "Contacta a Suarez Estudio en Vicente Lopez. WhatsApp, correo, Instagram. Oficinas en Florida y Carapachay.",
}

export default function ContactoPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-lime" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Contacto
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Hablemos sobre
              <br />
              tu negocio.
            </h1>
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted-foreground">
              Escribinos por el canal que te resulte mas comodo. Te respondemos
              lo antes posible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* WhatsApp — primary */}
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[1.5rem] bg-[#25D366]/10 p-8 transition-colors hover:bg-[#25D366]/15 md:col-span-2 lg:p-10"
            >
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/20">
                  <MessageCircle className="h-6 w-6 text-[#25D366]" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-charcoal">
                  WhatsApp
                </h2>
                <p className="mt-2 max-w-[50ch] text-base leading-relaxed text-muted-foreground">
                  La via mas rapida para una consulta inicial. Escribinos y te
                  respondemos a la brevedad.
                </p>
              </div>
              <p className="mt-6 text-lg font-bold text-[#25D366]">
                {CONTACT.phones[0]}
              </p>
            </a>

            {/* Phone */}
            <div className="rounded-[1.5rem] border border-border/30 bg-cream/30 p-8 lg:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-lime-muted/60">
                <Phone className="h-5 w-5 text-olive" />
              </div>
              <h3 className="text-lg font-bold text-charcoal">Telefonos</h3>
              <div className="mt-4 space-y-2">
                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[() +]/g, "")}`}
                    className="block text-sm text-muted-foreground transition-colors hover:text-charcoal"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="rounded-[1.5rem] border border-border/30 bg-cream/30 p-8 lg:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-lime-muted/60">
                <Mail className="h-5 w-5 text-olive" />
              </div>
              <h3 className="text-lg font-bold text-charcoal">Email</h3>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-4 block text-sm text-muted-foreground transition-colors hover:text-charcoal"
              >
                {CONTACT.email}
              </a>
            </div>

            {/* Instagram */}
            <div className="rounded-[1.5rem] border border-border/30 bg-cream/30 p-8 lg:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-lime-muted/60">
                <InstagramIcon className="h-5 w-5 text-olive" />
              </div>
              <h3 className="text-lg font-bold text-charcoal">Instagram</h3>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-sm text-muted-foreground transition-colors hover:text-charcoal"
              >
                @{CONTACT.instagram}
              </a>
            </div>

            {/* Locations & Hours */}
            <div className="rounded-[1.5rem] border border-border/30 bg-cream/30 p-8 lg:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-lime-muted/60">
                <MapPin className="h-5 w-5 text-olive" />
              </div>
              <h3 className="text-lg font-bold text-charcoal">Oficinas</h3>
              <div className="mt-4 space-y-2">
                {CONTACT.locations.map((loc) => (
                  <p
                    key={loc}
                    className="text-sm text-muted-foreground"
                  >
                    {loc}
                  </p>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-olive/60">
                <Clock className="h-3.5 w-3.5" />
                {CONTACT.hours}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
