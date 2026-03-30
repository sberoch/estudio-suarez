import Link from "next/link"
import { ArrowUpRight, HardHat, Calculator, FileText, TrendingUp } from "lucide-react"

import { SERVICES } from "@/lib/constants"

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  FileText,
  HardHat,
  TrendingUp,
}

export function ServicesGrid() {
  return (
    <section className="bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-lime" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Servicios
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl lg:text-[2.75rem]">
              Soluciones contables e impositivas
              <br className="hidden lg:block" />
              para cada etapa de tu negocio.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:ml-auto lg:text-right">
            Atendemos en Florida y Carapachay, Vicente Lopez,
            con atencion presencial y virtual.
          </p>
        </div>

        {/* Zig-zag grid — 2 columns, asymmetric */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon]
            return (
              <Link
                key={service.slug}
                href={`/servicios#${service.slug}`}
                className={`group relative overflow-hidden rounded-[1.5rem] border border-border/40 bg-cream/40 p-8 transition-all hover:border-lime/30 hover:bg-lime-muted/20 lg:p-10 ${
                  i % 3 === 0 ? "md:col-span-2" : ""
                }`}
              >
                {/* Background number */}
                <span className="absolute right-6 top-6 font-heading text-[5rem] font-bold leading-none text-charcoal/[0.03]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
                  {/* Service icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lime-muted/60 transition-colors group-hover:bg-lime/20">
                    {Icon && <Icon className="h-7 w-7 text-olive" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-bold tracking-tight text-charcoal lg:text-xl">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-olive/40 transition-all group-hover:text-lime group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
