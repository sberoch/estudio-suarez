import { Star } from "lucide-react"
import { TESTIMONIALS } from "@/lib/constants"

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

export function TestimonialsSection() {
  // Double the testimonials for seamless marquee
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="overflow-hidden bg-warm-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <GoogleIcon className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Resenas de Google
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl">
            Nuestros clientes nos recomiendan
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-warm-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-warm-white to-transparent" />

        <div className="animate-marquee flex gap-5">
          {doubled.map((t, i) => (
            <div
              key={i}
              className="w-[380px] shrink-0 rounded-2xl border border-border/30 bg-cream/30 p-7"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm leading-relaxed text-foreground/80">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-border/30 pt-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-muted text-xs font-bold text-olive">
                  {t.name.charAt(0)}
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {t.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
