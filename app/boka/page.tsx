import type { Metadata } from 'next'
import { Clock, CreditCard, Shield, MessageCircle } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ContactForm from '@/components/ContactForm'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Boka tid',
  description: 'Boka din laserbehandling hos KeraLase. Konsultation alltid gratis.',
}

const steps = [
  { n: '1', title: 'Fyll i formuläret', desc: 'Berätta om din önskan och välj din närmaste klinik.' },
  { n: '2', title: 'Vi hör av oss', desc: 'Inom 24 timmar ringer eller mejlar vi för att bekräfta.' },
  { n: '3', title: 'Gratis konsultation', desc: 'Vi analyserar din hud och lägger upp en behandlingsplan.' },
  { n: '4', title: 'Behandling', desc: 'Starta din resa mot önskat resultat.' },
]

export default function BokaPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,169,110,0.1),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              <Badge variant="urgent">
                <Clock size={10} />
                Ofta fullbokade — boka 1–2 veckor i förväg
              </Badge>
              <Badge variant="gold">
                <CreditCard size={10} />
                Räntefri delbetalning upp till 24 mån
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
              Boka din{' '}
              <span className="text-gradient-gold">kostnadsfria</span>
              {' '}konsultation
            </h1>
            <p className="text-lg text-text-muted max-w-xl mx-auto">
              Första steget är alltid gratis. Vi lyssnar, analyserar och föreslår den optimala behandlingen för just dig.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <AnimatedSection key={s.n} delay={i * 0.1} className="text-center">
                <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-sm font-bold text-gold mx-auto mb-3">
                  {s.n}
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed">{s.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main form area */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <div className="p-8 rounded-2xl bg-surface border border-border">
                  <ContactForm title="Boka tid eller konsultation" />
                </div>
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <AnimatedSection direction="left" delay={0.2}>
                <div className="p-6 rounded-2xl bg-gold/5 border border-gold/20">
                  <h3 className="font-bold text-white mb-4">Det ingår alltid</h3>
                  <ul className="space-y-3">
                    {[
                      'Gratis konsultation',
                      'Hudanalys med OBSERV 520X',
                      'Skräddarsydd behandlingsplan',
                      'Prisförslag utan förpliktelse',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                        <Shield size={12} className="text-gold shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.3}>
                <div className="p-6 rounded-2xl bg-surface border border-border">
                  <h3 className="font-semibold text-white mb-3">Föredrar du att ringa?</h3>
                  <a
                    href="tel:+46763202023"
                    className="text-gold font-mono text-lg hover:text-gold-light transition-colors block mb-2"
                  >
                    +46 76 320 20 23
                  </a>
                  <p className="text-xs text-text-muted">Vardagar 09:00–18:00</p>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="left" delay={0.4}>
                <a
                  href="https://wa.me/46763202023?text=Hej!%20Jag%20vill%20boka%20en%20tid."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle size={18} className="text-white" fill="white" strokeWidth={0} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">Boka via WhatsApp</p>
                    <p className="text-xs text-text-muted">Snabbaste svaret</p>
                  </div>
                </a>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
