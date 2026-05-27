import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Zap, MessageCircle, ChevronRight, Droplets } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import Badge from '@/components/ui/Badge'
import { services, prices } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Håråterväxt / KeraLase',
  description: 'KeraLase PRP Laser-behandling stimulerar hårsäckarna för naturlig hårtillväxt utan kirurgi.',
}

const service = services[1]
const hairPrices = prices.filter((p) => p.category === 'Håråterväxt / KeraLase')

const timeline = [
  { period: 'Vecka 1–4', desc: 'Hårsäckarna stimuleras. Ökad blodcirkulation i hårbotten.' },
  { period: 'Vecka 4–8', desc: 'Minskat håravfall. Nya hårstrån börjar växa ut.' },
  { period: 'Månad 3–4', desc: 'Synlig förtjockning av befintliga hårstrån.' },
  { period: 'Månad 6+', desc: 'Fullständiga resultat. Tjockare, friskare hår.' },
]

export default function HaratervaxtPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(201,169,110,0.08),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <AnimatedSection>
              <Link href="/tjanster" className="inline-flex items-center gap-1.5 text-text-muted text-sm mb-6 hover:text-gold transition-colors">
                <ChevronRight size={12} className="rotate-180" /> Alla behandlingar
              </Link>
              <Badge variant="gold" className="mb-5">PRP Laser</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                Håråterväxt med{' '}
                <span className="text-gradient-gold">KeraLase</span>
              </h1>
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                KeraLase kombinerar avancerad laserteknologi med PRP (Platelet-Rich Plasma) för att
                naturligt stimulera hårsäckarna och återskapa frisk hårtillväxt — utan kirurgi eller kemikalier.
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
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <h2 className="text-3xl font-bold text-white mb-6">
                Hur fungerar KeraLase?
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                KeraLase-behandlingen kombinerar två kraftfulla teknologier:
              </p>
              <div className="space-y-5">
                <div className="p-5 rounded-xl bg-surface-2 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/20 flex items-center justify-center shrink-0">
                      <Zap size={16} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">LaseMD Laser</h3>
                      <p className="text-sm text-text-muted">Skapar mikrokanaler i hårbotten som ökar absorptionen av PRP med upp till 400%.</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-surface-2 border border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/20 flex items-center justify-center shrink-0">
                      <Droplets size={16} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">PRP — Platelet-Rich Plasma</h3>
                      <p className="text-sm text-text-muted">Ditt eget blodplasma, rik på tillväxtfaktorer, stimulerar hårsäckarnas naturliga tillväxt.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-5">Vad kan du förvänta dig?</h3>
                {service.features.map((f, i) => (
                  <div key={f} className="flex items-start gap-3 p-4 rounded-xl bg-surface-2 border border-border">
                    <div className="w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-gold" />
                    </div>
                    <span className="text-sm text-white/80">{f}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Resultat över tid</h2>
            <p className="text-text-muted max-w-xl mx-auto">Hårtillväxt sker gradvis. Här är vad du kan förvänta dig under behandlingsprocessen.</p>
          </AnimatedSection>
          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-border" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {timeline.map((item, i) => (
                <AnimatedSection key={item.period} delay={i * 0.1}>
                  <div className="relative pt-5 text-center lg:text-left">
                    <div className="hidden lg:flex absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-2 border-ink" />
                    <Badge variant="gold" className="mb-3">{item.period}</Badge>
                    <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Priser & paket</h2>
            <p className="text-text-muted">Vi rekommenderar ett paket av 3–6 behandlingar för bästa resultat.</p>
          </AnimatedSection>
          <div className="space-y-3">
            {hairPrices.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <div className={`flex items-center justify-between p-5 rounded-2xl border transition-colors ${p.note === 'Bäst resultat' ? 'bg-gold/10 border-gold/40' : 'bg-surface border-border hover:border-gold/30'}`}>
                  <div>
                    <p className="font-semibold text-white">{p.service}</p>
                    {p.sessions && <p className="text-xs text-text-muted mt-0.5">{p.sessions}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold">{p.price}</p>
                    {p.note && (
                      <Badge variant={p.note === 'Bäst resultat' ? 'gold' : 'success'} className="mt-1">
                        {p.note}
                      </Badge>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Börja din hårresa idag</h2>
            <p className="text-text-muted mb-8">Gratis konsultation med håranalys ingår alltid.</p>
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
