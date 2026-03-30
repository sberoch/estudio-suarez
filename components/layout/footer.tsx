import Link from "next/link"
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react"

import { CONTACT, NAV_LINKS, SERVICES, SITE_NAME } from "@/lib/constants"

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

export function Footer() {
  return (
    <footer className="bg-black text-white/80">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10">
        {/* Top section — large tagline */}
        <div className="mb-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-6 block font-heading text-2xl font-bold tracking-tight text-white">
              {SITE_NAME}
            </span>
            <p className="max-w-md font-heading text-[1.5rem] leading-snug font-bold tracking-tight text-white">
              Asesoramiento contable e impositivo profesional en Vicente Lopez.
            </p>
          </div>
          <div className="flex gap-6 lg:justify-end">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-12 h-px bg-white/10" />

        {/* Bottom grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Nav */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Navegacion
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Servicios
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicios#${service.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Contacto
            </h3>
            <ul className="space-y-3">
              {CONTACT.phones.map((phone) => (
                <li key={phone} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                  <a
                    href={`tel:${phone.replace(/[() +]/g, "")}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Oficinas
            </h3>
            <ul className="space-y-3">
              {CONTACT.locations.map((loc) => (
                <li key={loc} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                  <span className="text-sm text-white/60">{loc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 h-px bg-white/10" />
        <p className="mt-6 text-xs text-white/30">
          &copy; {new Date().getFullYear()} Suarez Estudio Contable e
          Impositivo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
