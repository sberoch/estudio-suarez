import { CONTACT } from "@/lib/constants"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-lime-muted py-20 lg:py-28">
      {/* Background decorative circles */}
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-lime/20" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-lime/15" />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
        <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl lg:text-5xl">
          Necesitas asesoramiento contable?
        </h2>
        <p className="mx-auto mt-5 max-w-[45ch] text-base leading-relaxed text-olive">
          Escribinos hoy y te orientamos sin compromiso. Estamos para ayudarte.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-black px-10 py-4 text-sm font-medium text-white transition-all hover:scale-[0.98] hover:bg-black/90 active:scale-[0.96]"
          >
            Escribinos por WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center justify-center rounded-full border border-charcoal/15 px-10 py-4 text-sm font-medium text-charcoal transition-all hover:bg-black/5 active:scale-[0.98]"
          >
            Envianos un mail
          </a>
        </div>
      </div>
    </section>
  )
}
