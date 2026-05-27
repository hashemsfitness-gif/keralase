import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap, MessageCircle } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceCard from '@/components/ServiceCard'
import Badge from '@/components/ui/Badge'
import { services } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Tjänster',
  description: 'Alla våra behandlingar — tatueringsborttagning, håråterväxt, hudbehandlingar, rödljusterapi och hudanalys.',
}

export default function TjansterPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,169,110,0.1),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Badge variant="gold" className="mb-5">Specialistbehandlingar</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              Avancerade{' '}
              <span className="text-gradient-gold">laserbehandlingar</span>
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Vi kombinerar marknadens bästa teknologi med certifierade specialister för att leverera
              kliniskt dokumenterade resultat på ett säkert sätt.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Osäker på vilken behandling?</h2>
            <p className="text-text-muted mb-8">
              Boka en kostnadsfri konsultation så hjälper vi dig att hitta rätt behandlingsplan.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/boka"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105"
              >
                <Zap size={16} />
                Boka kostnadsfri konsultation
              </Link>
              <a
                href="https://wa.me/46763202023"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-white font-semibold hover:border-gold hover:text-gold transition-all"
              >
                <MessageCircle size={16} />
                Fråga på WhatsApp
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
