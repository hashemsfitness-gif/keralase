import type { Metadata } from 'next'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ContactForm from '@/components/ContactForm'
import Badge from '@/components/ui/Badge'
import { locations } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Kontakt',
  description: 'Kontakta KeraLase Laser Kliniken. Vi har kliniker i Malmö, Göteborg, Jönköping och Värnamo.',
}

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,169,110,0.08),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Badge variant="gold" className="mb-5">Kontakta oss</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              Vi svarar inom{' '}
              <span className="text-gradient-gold">24 timmar</span>
            </h1>
            <p className="text-lg text-text-muted max-w-xl mx-auto">
              Har du frågor om en behandling eller vill boka en konsultation? Vi hjälper dig gärna.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* WhatsApp strip */}
      <section className="py-5 bg-[#25D366]/10 border-y border-[#25D366]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <a
            href="https://wa.me/46763202023?text=Hej!%20Jag%20har%20en%20fråga."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#25D366] font-semibold text-sm hover:text-white transition-colors"
          >
            <MessageCircle size={16} />
            Snabbast svar via WhatsApp — +46 76 320 20 23
          </a>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <AnimatedSection direction="right">
              <div className="p-8 rounded-2xl bg-surface border border-border">
                <ContactForm title="Skicka ett meddelande" />
              </div>
            </AnimatedSection>

            {/* Info */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Hitta oss</h2>
                  <div className="space-y-4">
                    {locations.map((loc) => (
                      <a
                        key={loc.id}
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start gap-4 p-4 rounded-xl bg-surface border border-border hover:border-gold/40 transition-all"
                      >
                        <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                          <MapPin size={14} className="text-gold" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-white group-hover:text-gold transition-colors">
                            {loc.city}
                          </p>
                          <p className="text-xs text-text-muted mt-0.5">{loc.address}</p>
                          {loc.hours && (
                            <div className="flex items-center gap-1.5 text-xs text-text-muted mt-1">
                              <Clock size={10} className="text-gold" />
                              {loc.hours}
                            </div>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-gold/5 border border-gold/20">
                  <div className="flex items-start gap-4">
                    <Phone size={20} className="text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">Telefon & WhatsApp</p>
                      <a
                        href="tel:+46763202023"
                        className="text-gold hover:text-gold-light transition-colors font-mono"
                      >
                        +46 76 320 20 23
                      </a>
                      <p className="text-xs text-text-muted mt-2">
                        Tillgängliga vardagar 09:00–18:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
