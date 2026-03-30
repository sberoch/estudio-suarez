import Image from "next/image"
import { TEAM } from "@/lib/constants"

export function TeamSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-lime" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              El equipo
            </span>
            <div className="h-px w-10 bg-lime" />
          </div>
          <h2 className="text-3xl font-bold tracking-tighter text-charcoal sm:text-4xl">
            Profesionales dedicados a tu caso
          </h2>
        </div>

        {/* Team grid — top row 2 principals, bottom row the rest */}
        <div className="mx-auto max-w-4xl">
          {/* Principals */}
          <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {TEAM.slice(0, 2).map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-[1.5rem] bg-warm-white"
              >
                <div className="overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Rest of team — smaller */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {TEAM.slice(2).map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-xl bg-warm-white"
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
      </div>
    </section>
  )
}
