import Link from 'next/link'
import { MapPin, Phone, Share2, AtSign } from 'lucide-react'

const footerLinks = {
  Behandlingar: [
    { label: 'Tatueringsborttagning', href: '/tatueringsborttagning' },
    { label: 'Håråterväxt / KeraLase', href: '/haratervaxt' },
    { label: 'Hudbehandlingar', href: '/hudbehandlingar' },
    { label: 'Rödljusterapi', href: '/tjanster' },
    { label: 'Hudanalys OBSERV 520X', href: '/tjanster' },
  ],
  Kliniken: [
    { label: 'Om oss', href: '/om-oss' },
    { label: 'Priser', href: '/priser' },
    { label: 'Kontakt', href: '/kontakt' },
    { label: 'Boka tid', href: '/boka' },
  ],
}

const locations = [
  { city: 'Malmö', address: 'Östra Varvsgatan 38' },
  { city: 'Göteborg', address: 'Munkebäck Allé 16' },
  { city: 'Jönköping', address: 'Kämpeavenyn 25' },
  { city: 'Värnamo', address: 'Malmövägen 12' },
]

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-tight mb-5">
              <span className="text-xl font-bold text-white">
                Kera<span className="text-gold">Lase</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-text-muted">
                Laser Kliniken
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed mb-6">
              Specialistklinik för avancerade laserbehandlingar. Longevity & Anti-Aging med klinisk precision.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border text-text-muted hover:text-gold hover:border-gold transition-colors"
              >
                <AtSign size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border text-text-muted hover:text-gold hover:border-gold transition-colors"
              >
                <Share2 size={16} />
              </a>
              <a
                href="https://wa.me/46763202023"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border text-text-muted hover:text-gold hover:border-gold transition-colors"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Locations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">
              Kliniker
            </h4>
            <ul className="space-y-3">
              {locations.map((loc) => (
                <li key={loc.city} className="flex items-start gap-2">
                  <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-white">{loc.city}</span>
                    <p className="text-xs text-text-muted">{loc.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} KeraLase Laser Kliniken. Alla rättigheter förbehållna.
          </p>
          <div className="flex gap-6">
            <Link href="/kontakt" className="text-xs text-text-muted hover:text-gold transition-colors">
              Integritetspolicy
            </Link>
            <Link href="/kontakt" className="text-xs text-text-muted hover:text-gold transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
