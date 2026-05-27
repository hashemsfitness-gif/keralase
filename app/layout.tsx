import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BookingButton from '@/components/BookingButton'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'KeraLase Laser Kliniken — Longevity & Anti-Aging',
    template: '%s | KeraLase Laser Kliniken',
  },
  description:
    'Specialistklinik för avancerade laserbehandlingar. Tatueringsborttagning, håråterväxt, hudbehandlingar och mer — i Malmö, Göteborg, Jönköping och Värnamo.',
  keywords: [
    'laserbehandling',
    'tatueringsborttagning',
    'håråterväxt',
    'hudbehandling',
    'laser klinik',
    'KeraLase',
    'Malmö',
    'Göteborg',
  ],
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    siteName: 'KeraLase Laser Kliniken',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={inter.variable}>
      <body className="bg-ink text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BookingButton />
      </body>
    </html>
  )
}
