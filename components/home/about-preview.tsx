import Image from "next/image"
import Link from "next/link"

import { CONTACT } from "@/lib/constants"

export function AboutPreview() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10">
        {/* Image stack */}
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem]">
            <Image
              src="/foto-alfonsina-copia-1.png"
              alt="Alfonsina Suarez - Directora del Estudio"
              width={700}
              height={500}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          {/* Overlapping accent block */}
          <div className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-[2rem] bg-lime-muted/50" />
        </div>

        {/* Text */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-lime" />
            <span className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              Quienes somos
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl">
            Un equipo con mas de
            <br />
            20 años de trayectoria.
          </h2>

          <p className="max-w-[55ch] leading-relaxed text-muted-foreground">
            Somos un estudio contable e impositivo con dos oficinas propias en
            Vicente Lopez, integrado por profesionales de las ciencias
            economicas. Brindamos asesoramiento contable, tributario, laboral y
            financiero a profesionales, comercios y PyMEs.
          </p>

          <p className="max-w-[55ch] leading-relaxed text-muted-foreground">
            Trabajamos en equipo con comunicacion directa y continua, ofreciendo
            atencion 100% personalizada.{" "}
            <strong className="font-semibold text-foreground">
              Compromiso, confianza y honestidad son nuestros pilares.
            </strong>
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/sobre-nosotros"
              className="inline-flex items-center justify-center rounded-full border border-charcoal/15 px-7 py-3 text-sm font-medium text-charcoal transition-all hover:bg-black/5 active:scale-[0.98]"
            >
              Conoce al equipo
            </Link>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-sm font-medium text-olive transition-colors hover:text-charcoal"
            >
              Escribinos por WhatsApp
              <svg
                className="ml-1.5 h-3.5 w-3.5"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
