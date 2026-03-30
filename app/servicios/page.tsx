import {
  ArrowUpRight,
  HardHat,
  Calculator,
  FileText,
  TrendingUp,
} from "lucide-react"
import type { Metadata } from "next"

import { SERVICES, CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Servicios | Suarez Estudio Contable",
  description:
    "Conoce nuestros servicios contables, tributarios, laborales y financieros para profesionales, comercios y PyMEs.",
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  FileText,
  HardHat,
  TrendingUp,
}

export default function ServiciosPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-lime" />
              <span className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
                Nuestros servicios
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Asesoramiento integral
              <br />
              para tu negocio.
            </h1>
            <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
              Brindamos soluciones contables, impositivas, laborales y
              financieras. Conoce todo lo que podemos hacer por vos.
            </p>
          </div>
        </div>
      </section>

      {/* Services detail */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="space-y-8">
            {SERVICES.map((service, i) => {
              const Icon = ICON_MAP[service.icon]
              return (
                <div
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-24 overflow-hidden rounded-[1.5rem] border border-border/30 bg-cream/30 p-8 lg:p-12"
                >
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
                    {/* Icon */}
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-lime-muted/60">
                      {Icon && <Icon className="h-8 w-8 text-olive" />}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-xs font-semibold text-olive/50">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h2 className="mt-1 text-2xl font-bold tracking-tight text-charcoal lg:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                        <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-olive/30" />
                      </div>

                      <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">
                        {service.longDescription}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-lime-muted py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <h2 className="text-2xl font-bold tracking-tighter text-charcoal sm:text-3xl">
            No sabes cual es el servicio que necesitas?
          </h2>
          <p className="mx-auto mt-4 max-w-[40ch] text-base text-olive">
            Escribinos y te orientamos sin compromiso.
          </p>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-black px-10 py-4 text-sm font-medium text-white transition-all hover:scale-[0.98] hover:bg-black/90 active:scale-[0.96]"
          >
            Escribinos por WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
