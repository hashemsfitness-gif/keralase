import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, Check, Zap, MessageCircle, ChevronRight } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import Badge from '@/components/ui/Badge'
import { services, prices } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Tatueringsborttagning',
  description: 'Professionell tatueringsborttagning med Lutronic PicoPlus pikosekund-laser. Fullständig borttagningsgaranti utan ärrbildning.',
}

const service = services[0]
const tattooPrice = prices.filter((p) => p.category === 'Tatueringsborttagning')

const process = [
  { step: '01', title: 'Konsultation', desc: 'Fri hudanalys och individuell behandlingsplan med uppskattning av antal behandlingar.' },
  { step: '02', title: 'Förberedelse', desc: 'Rengöring och kylning av behandlingsområdet för din komfort.' },
  { step: '03', title: 'Laserbehandling', desc: 'PicoPlus laser bryter ned tatueringspigmentet i mikroskopiska partiklar.' },
  { step: '04', title: 'Eftervård', desc: 'Kylning och detaljerade instruktioner för hemvård mellan behandlingarna.' },
]

const faq = [
  { q: 'Hur många behandlingar behövs?', a: 'Beroende på tatueringens storlek, färg och ålder behövs vanligtvis 5–12 behandlingar. Vi ger en individuell uppskattning vid konsultation.' },
  { q: 'Gör det ont?', a: 'De flesta beskriver det som ett snärtande gummiband. Vi använder topikalt bedövningsmedel och kylning för att minimera obehaget.' },
  { q: 'Finns det risk för ärr?', a: 'Nej. Lutronic PicoPlus är designad för att undvika termisk skada på omgivande vävnad, vilket eliminerar risken för ärrbildning.' },
  { q: 'Alla tatueringsfärger?', a: 'Ja. PicoPlus-teknologin är effektiv på alla färger inklusive svåra nyanser som grönt och blått som äldre lasrar inte kan behandla.' },
]

export default function TatueringsborttagningPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_20%,rgba(201,169,110,0.08),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <AnimatedSection>
                <Link href="/tjanster" className="inline-flex items-center gap-1.5 text-text-muted text-sm mb-6 hover:text-gold transition-colors">
                  <ChevronRight size={12} className="rotate-180" /> Alla behandlingar
                </Link>
                <Badge variant="gold" className="mb-5">Lutronic PicoPlus</Badge>
                <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                  Tatueringsborttagning{' '}
                  <span className="text-gradient-gold">utan ärrbildning</span>
                </h1>
                <p className="text-lg text-text-muted leading-relaxed mb-8">
                  Vi erbjuder marknadens effektivaste tatueringsborttagning med Lutronic PicoPlus pikosekund-laser.
                  Fullständig borttagningsgaranti på alla färger och hudtyper.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/boka"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
                  >
                    <Zap size={16} />
                    Boka konsultation
                  </Link>
                  <a
                    href="https://wa.me/46763202023"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-white font-semibold hover:border-gold hover:text-gold transition-all"
                  >
                    <MessageCircle size={16} />
                    Fråga oss
                  </a>
                </div>
              </AnimatedSection>
            </div>

            {/* Before/After */}
            <AnimatedSection direction="left" delay={0.2}>
              <BeforeAfterSlider beforeLabel="Före" afterLabel="Efter" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Guarantee banner */}
      <section className="py-8 bg-gold/10 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-wrap items-center justify-center gap-8 text-center">
            {[
              { icon: Shield, text: 'Fullständig borttagningsgaranti' },
              { icon: Check, text: 'Ingen ärrbildning' },
              { icon: Check, text: 'Alla hudtyper I–VI' },
              { icon: Check, text: 'Alla tatueringsfärger' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-gold font-semibold">
                <Icon size={16} />
                {text}
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Varför PicoPlus?
            </h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Pikosekund-teknologin levererar ultrakorta energipulser som bryter ned pigmentet utan att skada omgivande vävnad.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, i) => (
              <AnimatedSection key={feature} delay={i * 0.08}>
                <div className="p-6 rounded-2xl bg-surface border border-border hover:border-gold/30 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center mb-4">
                    <Check size={14} className="text-gold" />
                  </div>
                  <p className="text-sm text-white/80 font-medium">{feature}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Hur går det till?</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 0.1}>
                <div className="relative p-6 rounded-2xl bg-surface-2 border border-border">
                  <span className="text-4xl font-bold text-gold/20 mb-3 block">{step.step}</span>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Priser</h2>
            <Badge variant="success" className="text-sm"><Shield size={12} />Borttagningsgaranti ingår</Badge>
          </AnimatedSection>
          <div className="space-y-3">
            {tattooPrice.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.08}>
                <div className="flex items-center justify-between p-5 rounded-2xl bg-surface border border-border hover:border-gold/30 transition-colors">
                  <div>
                    <p className="font-semibold text-white">{p.service}</p>
                    {p.sessions && <p className="text-xs text-text-muted mt-0.5">{p.sessions}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold">{p.price}</p>
                    {p.note && <p className="text-xs text-emerald-400 mt-0.5">{p.note}</p>}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-8" delay={0.3}>
            <Link href="/priser" className="text-sm text-gold hover:text-gold-light transition-colors underline underline-offset-4">
              Se alla priser
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Vanliga frågor</h2>
          </AnimatedSection>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <AnimatedSection key={item.q} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-surface-2 border border-border">
                  <h3 className="font-semibold text-white mb-2">{item.q}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Redo att ta bort tatueringen?</h2>
            <p className="text-text-muted mb-8">Boka din gratis konsultation idag.</p>
            <Link
              href="/boka"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
            >
              <Zap size={18} />
              Boka gratis konsultation
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
