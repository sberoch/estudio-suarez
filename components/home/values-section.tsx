import { VALUES } from "@/lib/constants"

const VALUE_ICONS = [
  // Handshake for Compromiso
  <svg
    key="compromiso"
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>,
  // Shield for Confianza
  <svg
    key="confianza"
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  // Award for Profesionalismo
  <svg
    key="prof"
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="7" />
    <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
  </svg>,
  // Heart for Atencion Personalizada
  <svg
    key="atencion"
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>,
]

export function ValuesSection() {
  return (
    <section className="bg-black py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-lime/40" />
            <span className="text-xs font-semibold tracking-[0.2em] text-lime/60 uppercase">
              Nuestros valores
            </span>
            <div className="h-px w-10 bg-lime/40" />
          </div>
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
            Lo que nos define como equipo
          </h2>
        </div>

        {/* Values — asymmetric 2-col layout */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 md:grid-cols-2">
          {VALUES.map((value, i) => (
            <div
              key={value.title}
              className="relative p-8 transition-colors hover:bg-white/[0.03] lg:p-10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-lime/10 text-lime">
                {VALUE_ICONS[i]}
              </div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                {value.title}
              </h3>
              <p className="mt-3 max-w-[45ch] text-sm leading-relaxed text-white/50">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
