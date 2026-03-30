import { Outfit, DM_Sans, Source_Code_Pro } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-code-pro",
})

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
})

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
})

export const metadata: Metadata = {
  title: "Suarez Estudio Contable | Contadores en Vicente Lopez, Buenos Aires",
  description:
    "Asesoramiento contable, impositivo, laboral y financiero para profesionales, comercios y PyMEs. Mas de 20 años de trayectoria en Vicente Lopez.",
  openGraph: {
    title: "Suarez Estudio Contable e Impositivo",
    description:
      "Contadores en Vicente Lopez. Servicios contables, impositivos, laborales y financieros con atencion personalizada.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        outfit.variable,
        dmSans.variable,
        sourceCodePro.variable
      )}
    >
      <body className="font-body">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
