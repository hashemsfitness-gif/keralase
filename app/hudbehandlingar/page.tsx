import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Zap, MessageCircle, ChevronRight, Sparkles } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import Badge from '@/components/ui/Badge'
import { services, prices } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Hudbehandlingar',
  description: 'Avancerade hudbehandlingar mot melasma, pigment och rynkor med Lutronic Mosaic 3D och LaseMD Ultra.',
}

const service = services[2]
const skinPrices = prices.filter((p) => p.category === 'Hudbehandlingar')

const concerns = [
  { icon: '◆', title: 'Melasma', desc: 'Djupgående behandling av hormonrelaterad hyperpigmentering.' },
  { icon: '◆', title: 'Pigmentfläckar', desc: 'Effektiv behandling av sol- och åldersrelaterade pigmentfläckar.' },
  { icon: '◆', title: 'Rynkor & linjer', desc: 'Kollagenproduktionen stimuleras för naturlig hudföryngring.' },
  { icon: '◆', title: 'Hudtextur', desc: 'Porer och ärr reduceras för jämnare, slätare hud.' },
  { icon: '◆', title: 'Slapp hud', desc: 'Hudspänsten förbättras med fraktionerad laserenergi.' },
  { icon: '◆', title: 'Akneärr', desc: 'Mosaic 3D adresserar djupa ärr med precisionsenergi.' },
]

const technologies = [
  {
    name: 'Lutronic Mosaic 3D',
    type: 'Fraktionerad CO₂ laser',
    desc: 'Skapar mikroskopiska behandlingszoner som stimulerar naturlig kollagenproduktion och cellförnyelse på djupet.',
    usedFor: ['Djupa rynkor', 'Akneärr', 'Kraftig pigmentering', 'Hudtextur'],
  },
  {
    name: 'LaseMD Ultra',
    type: 'Ytlig föryngring',
    desc: 'Skonsam ytbehandling med minimal återhämtningstid. Perfekt för hudton, glans och tidiga tecknen på åldrande.',
    usedFor: ['Hudglans', 'Fina linjer', 'Ojämn hudton', 'Porer'],
  },
]

export default function HudbehandlingarPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_30%,rgba(201,169,110,0.08),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <AnimatedSection>
              <Link href="/tjanster" className="inline-flex items-center gap-1.5 text-text-muted text-sm mb-6 hover:text-gold transition-colors">
                <ChevronRight size={12} className="rotate-180" /> Alla behandlingar
              </Link>
              <Badge variant="gold" className="mb-5">Lutronic Mosaic 3D & LaseMD Ultra</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
                Avancerade{' '}
                <span className="text-gradient-gold">hudbehandlingar</span>
              </h1>
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                Behandling av melasma, pigmentfläckar, rynkor och hudtextur med marknadens mest precisa laserteknik.
                Varje behandling är individuellt anpassad av våra certifierade specialister.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/boka"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
                >
                  <Zap size={16} />
                  Boka hudanalys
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

      {/* Concerns */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Vad kan vi behandla?</h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Våra laserbehandlingar adresserar ett brett spektrum av hudproblem med dokumenterade kliniska resultat.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {concerns.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.08}>
                <div className="p-6 rounded-2xl bg-surface-2 border border-border hover:border-gold/30 transition-colors">
                  <span className="text-gold text-xs mb-4 block">{c.icon}</span>
                  <h3 className="font-bold text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-text-muted">{c.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Teknologin bakom resultaten</h2>
          </AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-8">
            {technologies.map((tech, i) => (
              <AnimatedSection key={tech.name} delay={i * 0.15}>
                <div className="p-8 rounded-2xl bg-surface border border-border hover:border-gold/40 transition-all">
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <Badge variant="gold" className="mb-3">{tech.type}</Badge>
                      <h3 className="text-xl font-bold text-white">{tech.name}</h3>
                    </div>
                    <Sparkles size={24} className="text-gold/40" />
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed mb-5">{tech.desc}</p>
                  <div className="border-t border-border pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold/70 mb-3">Behandlar</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.usedFor.map((item) => (
                        <span key={item} className="px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs text-gold">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-4">
            {service.features.map((f, i) => (
              <AnimatedSection key={f} delay={i * 0.06}>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-border">
                  <Check size={14} className="text-gold shrink-0" />
                  <span className="text-sm text-white/80">{f}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Priser</h2>
          </AnimatedSection>
          <div className="space-y-3">
            {skinPrices.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <div className="flex items-center justify-between p-5 rounded-2xl bg-surface-2 border border-border hover:border-gold/30 transition-colors">
                  <div>
                    <p className="font-semibold text-white">{p.service}</p>
                    {p.note && <p className="text-xs text-emerald-400 mt-0.5">{p.note}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold">{p.price}</p>
                    {p.sessions && <p className="text-xs text-text-muted mt-0.5">{p.sessions}</p>}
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
            <h2 className="text-3xl font-bold text-white mb-4">Påbörja din hudresa</h2>
            <p className="text-text-muted mb-8">
              Boka en gratis hudanalys med OBSERV 520X ingår vid bokning av behandling.
            </p>
            <Link
              href="/boka"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
            >
              <Zap size={18} />
              Boka gratis hudanalys
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
