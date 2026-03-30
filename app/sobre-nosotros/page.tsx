import Image from "next/image"
import type { Metadata } from "next"

import { TEAM, VALUES, CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Quienes Somos | Suarez Estudio Contable",
  description:
    "Conoce al equipo de Suarez Estudio. Contadores comprometidos con tu negocio en Vicente Lopez, Buenos Aires.",
}

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-10 bg-lime" />
                <span className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
                  Quienes somos
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tighter text-charcoal sm:text-5xl lg:text-[3.5rem]">
                Mas de 20 años
                <br />
                de trayectoria.
              </h1>
              <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
                Somos un estudio contable e impositivo con dos oficinas propias
                en Vicente Lopez, Buenos Aires. Brindamos asesoramiento
                contable, tributario, laboral y financiero a profesionales,
                comercios y PyMEs.
              </p>
              <p className="mt-4 max-w-[55ch] leading-relaxed text-muted-foreground">
                Trabajamos en equipo con comunicacion directa y continua,
                ofreciendo atencion 100% personalizada.{" "}
                <strong className="font-semibold text-foreground">
                  Compromiso, confianza y honestidad son nuestros pilares.
                </strong>
              </p>
            </div>
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop&crop=faces"
                alt="Equipo de profesionales"
                width={700}
                height={500}
                className="aspect-[4/5] w-full object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team members */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl">
              Nuestro equipo
            </h2>
          </div>

          {/* Director */}
          <div className="mx-auto mb-8 max-w-sm">
            <div className="group overflow-hidden rounded-[1.5rem] bg-cream/40">
              <div className="overflow-hidden">
                <Image
                  src={TEAM[0].image}
                  alt={TEAM[0].name}
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-charcoal">
                  {TEAM[0].name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {TEAM[0].role}
                </p>
              </div>
            </div>
          </div>

          {/* Rest of team */}
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {TEAM.slice(1).map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-xl bg-cream/40"
              >
                <div className="overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-charcoal">
                    {member.name}
                  </p>
                  <p className="text-[0.6875rem] text-muted-foreground">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-black py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
              Nuestros valores
            </h2>
          </div>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-8"
              >
                <h3 className="text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-lime-muted py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
          <h2 className="text-2xl font-bold tracking-tighter text-charcoal sm:text-3xl">
            Queremos conocer tu negocio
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
