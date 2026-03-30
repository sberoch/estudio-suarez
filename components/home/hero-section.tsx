import Image from "next/image"
import { CONTACT } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-cream">
      {/* Background decorative element */}
      <div className="absolute top-0 right-0 h-full w-[55%] bg-lime-muted/40 max-lg:hidden" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-6 pt-28 pb-16 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10 lg:pt-48 lg:pb-24">
        {/* Left — Text content */}
        <div className="space-y-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              Estudio Contable e Impositivo
            </span>
          </div>

          <h1 className="text-[2.75rem] font-bold tracking-tighter text-charcoal sm:text-[3.5rem] lg:text-[4.25rem]">
            Tu negocio crece, nosotros te acompañamos.
          </h1>

          <p className="max-w-[50ch] text-base leading-relaxed text-muted-foreground lg:text-lg">
            Asesoramiento contable, impositivo, laboral y financiero para
            profesionales, comercios y PyMEs en Vicente Lopez. Mas de 20 años de
            trayectoria.
          </p>

          {/* Service pills */}
          <div className="flex flex-wrap gap-2">
            {[
              "Contabilidad",
              "Impuestos",
              "Sueldos",
              "Monotributo",
              "PyMEs",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-olive/15 bg-warm-white px-4 py-1.5 text-xs font-medium text-olive"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition-all hover:scale-[0.98] hover:bg-black/90 active:scale-[0.96]"
            >
              Consulta gratis por WhatsApp
            </a>
            <a
              href="/servicios"
              className="inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-transparent px-8 py-3.5 text-sm font-medium text-charcoal transition-all hover:bg-black/5 active:scale-[0.98]"
            >
              Ver servicios
            </a>
          </div>
        </div>

        {/* Right — Team photo */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem]">
            <Image
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop&crop=faces"
              alt="Equipo de profesionales"
              width={800}
              height={600}
              className="aspect-[4/5] w-full object-cover object-top"
              priority
            />
            {/* Gradient overlay on photo edge */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
          </div>

          {/* Floating stat badge */}
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-white/60 bg-warm-white/90 px-6 py-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md lg:-bottom-6 lg:-left-8">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=72&h=72&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=72&h=72&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=72&h=72&fit=crop&crop=faces",
                ].map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-charcoal">
                  +20 años de experiencia
                </p>
                <p className="text-xs text-muted-foreground">
                  a tu disposicion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
