export const SITE_NAME = "Estudio Suarez"

export const CONTACT = {
  name: "Suarez Estudio Contable e Impositivo",
  tagline: "Asesoramiento profesional a la medida de tus necesidades",
  email: "info@suarezestudio.com.ar",
  phones: ["(011) 4760-1029", "(011) 2203-6110"],
  whatsappUrl:
    "https://wa.me/541147601029?text=Hola!%20Quisiera%20consultar%20sobre%20sus%20servicios",
  instagram: "suarezestudio",
  instagramUrl: "https://instagram.com/suarezestudio",
  website: "www.suarezestudio.com.ar",
  locations: [
    "Baigorria 1905, Florida, Vicente Lopez, Buenos Aires",
    "Ing. Luis Silveyra 330, Carapachay, Vicente Lopez, Buenos Aires",
  ],
  hours: "Lunes a Viernes de 9:00 a 18:00 hs",
}

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Quienes Somos", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
]

export const SERVICES = [
  {
    slug: "contables",
    title: "Servicios Contables y Administrativos",
    icon: "Calculator" as const,
    image: "/images/icon-contable.png",
    shortDescription:
      "Organizacion de la administracion, sus procesos y la contabilidad. Registracion de operaciones, analisis, conciliaciones, balances y certificaciones.",
    longDescription:
      "Nos encargamos de organizar tu administracion y contabilidad de manera eficiente. Realizamos registracion de operaciones, analisis contable, conciliaciones bancarias, confeccion de balances y emision de certificaciones profesionales.",
  },
  {
    slug: "tributarios",
    title: "Servicios Tributarios",
    icon: "FileText" as const,
    image: "/images/icon-contable.png",
    shortDescription:
      "Liquidaciones mensuales y anuales, declaraciones juradas, inscripciones, gestion de cuentas fiscales y atencion de inspecciones.",
    longDescription:
      "Gestionamos todas tus obligaciones tributarias: monotributo, IVA, ingresos brutos, liquidaciones mensuales y anuales, presentacion de declaraciones juradas, inscripciones, gestion de cuentas fiscales, atencion de inspecciones y cumplimiento de requisitos municipales.",
  },
  {
    slug: "laborales",
    title: "Servicios Laborales y de Seguridad Social",
    icon: "HardHat" as const,
    image: "/images/icon-laboral.png",
    shortDescription:
      "Inscripcion de empleadores en AFIP, gestion de personal, liquidacion de sueldos, cargas sociales y mantenimiento de libros.",
    longDescription:
      "Realizamos la inscripcion de empleadores ante AFIP, gestion integral del personal (altas y bajas), liquidacion de sueldos y cargas sociales, liquidacion de impuesto a las ganancias, y mantenimiento de libros y registros obligatorios.",
  },
  {
    slug: "economicos",
    title: "Servicios Economicos y Financieros",
    icon: "TrendingUp" as const,
    image: "/images/icon-contable.png",
    shortDescription:
      "Analisis financiero del negocio, confeccion de planes de negocio para lineas crediticias, analisis de costos y proyecciones de flujo de fondos.",
    longDescription:
      "Brindamos herramientas para la toma de decisiones: analisis financiero integral de tu negocio, confeccion de planes de negocio para acceso a lineas crediticias, analisis de costos y proyecciones de flujo de fondos para planificar el crecimiento de tu empresa.",
  },
]

export const TEAM = [
  {
    name: "Cdra. Alfonsina Suarez",
    role: "Directora",
    image: "/foto-alfonsina-copia-1.png",
  },
  {
    name: "Cdra. Mariana Lopez",
    role: "Contadora Senior",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces",
  },
  {
    name: "Cdra. Carolina Martinez",
    role: "Area Impositiva",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces",
  },
  {
    name: "Lic. Diego Ramirez",
    role: "Area Laboral",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
  },
  {
    name: "Cdra. Laura Fernandez",
    role: "Area Contable",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=faces",
  },
]

export const TESTIMONIALS = [
  {
    name: "Cliente verificado",
    quote:
      "Excelentes profesionales. Me ayudaron a ordenar la contabilidad de mi negocio y siempre estan disponibles para resolver dudas. Muy recomendable.",
    stars: 5,
  },
  {
    name: "Cliente verificado",
    quote:
      "Llevo mas de 10 años trabajando con el estudio y la atencion es siempre impecable. Muy claros con los vencimientos y las obligaciones fiscales.",
    stars: 5,
  },
  {
    name: "Cliente verificado",
    quote:
      "Nos asesoran con las liquidaciones de sueldos y cargas sociales. Son muy prolijos y cumplen con los plazos. Confianza total.",
    stars: 5,
  },
  {
    name: "Cliente verificado",
    quote:
      "Gracias al equipo de Suarez Estudio pudimos acceder a una linea de credito para hacer crecer nuestro negocio. Armaron todo el plan de negocios.",
    stars: 5,
  },
  {
    name: "Cliente verificado",
    quote:
      "Atencion personalizada y trato muy humano. Siempre me explican todo con claridad y me mantienen al dia con mis obligaciones impositivas.",
    stars: 5,
  },
  {
    name: "Cliente verificado",
    quote:
      "Profesionalismo, compromiso y honestidad. Esos son los tres pilares que definen a Suarez Estudio. Los recomiendo sin dudas.",
    stars: 5,
  },
]

export const VALUES = [
  {
    title: "Compromiso",
    description:
      "Nos involucramos en cada caso con dedicacion y responsabilidad. Acompanamos a nuestros clientes de principio a fin en cada gestion.",
  },
  {
    title: "Confianza",
    description:
      "Construimos relaciones de largo plazo basadas en la transparencia y la honestidad. Tu tranquilidad es nuestra prioridad.",
  },
  {
    title: "Profesionalismo",
    description:
      "Mas de 20 años de trayectoria nos respaldan. Aplicamos nuestro conocimiento con rigor y actualizacion permanente.",
  },
  {
    title: "Atencion Personalizada",
    description:
      "Cada cliente es unico. Brindamos asesoramiento a medida, con comunicacion directa y continua, adaptandonos a tus necesidades.",
  },
]

export const STATS = [
  { value: "4", label: "Areas de servicio" },
  { value: "2", label: "Oficinas propias" },
  { value: "20+", label: "Anos de trayectoria" },
  { value: "5", label: "Estrellas en Google" },
]
