import { STATS } from "@/lib/constants"

export function StatsSection() {
  return (
    <section className="border-y border-border/40 bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-bold tracking-tighter text-charcoal lg:text-5xl">
                {stat.value}
              </p>
              <div className="mx-auto mt-3 mb-3 h-px w-8 bg-lime" />
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
