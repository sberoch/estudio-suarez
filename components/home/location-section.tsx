import { MapPin, Video, MessageCircle, Clock } from "lucide-react"
import { CONTACT } from "@/lib/constants"

export function LocationSection() {
  return (
    <section className="bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* Left — info */}
          <div className="space-y-8">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-10 bg-lime" />
                <span className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
                  Donde estamos
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl">
                Dos oficinas propias
                <br />en Vicente Lopez.
              </h2>
            </div>

            <p className="max-w-[50ch] leading-relaxed text-muted-foreground">
              Te esperamos en nuestras oficinas de Florida y Carapachay,
              de lunes a viernes de 9 a 18 hs. Tambien brindamos
              asesoramiento a distancia por WhatsApp, videollamada y email.
            </p>

            {/* Locations */}
            <div className="space-y-3">
              {CONTACT.locations.map((loc) => (
                <div key={loc} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-muted/60">
                    <MapPin className="h-4 w-4 text-olive" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {loc}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition-all hover:scale-[0.98] hover:bg-black/90 active:scale-[0.96]"
            >
              Consulta por WhatsApp
            </a>
          </div>

          {/* Right — channel cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[1.5rem] border border-border/30 bg-cream/40 p-7">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-lime-muted/60">
                  <MessageCircle className="h-5 w-5 text-olive" />
                </div>
                <h3 className="text-base font-bold text-charcoal">WhatsApp</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Escribinos y te respondemos lo antes posible. Es la via mas
                  rapida para consultas iniciales.
                </p>
              </div>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 text-sm font-semibold text-olive transition-colors hover:text-charcoal"
              >
                {CONTACT.phones[0]}
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-[1.5rem] border border-border/30 bg-cream/40 p-7">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-lime-muted/60">
                  <Clock className="h-5 w-5 text-olive" />
                </div>
                <h3 className="text-base font-bold text-charcoal">
                  Horario de atencion
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Lunes a Viernes de 9:00 a 18:00 hs. Coordina tu turno
                  con anticipacion.
                </p>
              </div>
              <span className="mt-6 text-sm font-semibold text-olive">
                Lun a Vie, 9 a 18 hs
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-[1.5rem] border border-border/30 bg-cream/40 p-7 sm:col-span-2">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-lime-muted/60">
                  <svg
                    className="h-5 w-5 text-olive"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-charcoal">
                  Correo electronico
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Para consultas mas detalladas o envio de documentacion,
                  escribinos por mail.
                </p>
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-6 text-sm font-semibold text-olive transition-colors hover:text-charcoal"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
