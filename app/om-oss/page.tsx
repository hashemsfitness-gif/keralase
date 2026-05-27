import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, Award, Users, Heart, Zap } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Om oss',
  description: 'KeraLase Laser Kliniken — Specialistklinik för avancerade laserbehandlingar med kliniker i Malmö, Göteborg, Jönköping och Värnamo.',
}

const values = [
  {
    icon: Shield,
    title: 'Klinisk säkerhet',
    desc: 'Vi använder enbart CE-godkänd medicinteknisk utrustning och följer strikta kliniska protokoll.',
  },
  {
    icon: Award,
    title: 'Certifierad expertis',
    desc: 'Alla våra behandlare är certifierade av tillverkarna och genomgår kontinuerlig vidareutbildning.',
  },
  {
    icon: Users,
    title: 'Individanpassning',
    desc: 'Varje behandlingsplan är skräddarsydd för din hudtyp, önskemål och livsstil.',
  },
  {
    icon: Heart,
    title: 'Långsiktiga relationer',
    desc: 'Vi följer upp dina resultat och justerar behandlingen för att säkerställa optimalt utfall.',
  },
]

const technologies = [
  {
    name: 'Lutronic PicoPlus',
    category: 'Tatueringsborttagning',
    desc: 'Marknadens mest precisa pikosekund-laser för komplett tatueringsborttagning.',
  },
  {
    name: 'Lutronic Mosaic 3D',
    category: 'Hudbehandling',
    desc: 'Fraktionerad CO₂-laser för djupgående hudföryngring och ärrreducering.',
  },
  {
    name: 'LaseMD Ultra',
    category: 'Hudbehandling',
    desc: 'Skonsam ytbehandling för hudton, glans och tidiga åldrandetecken.',
  },
  {
    name: 'PRP Laser / KeraLase',
    category: 'Håråterväxt',
    desc: 'Kombinationsbehandling som stimulerar naturlig hårtillväxt.',
  },
  {
    name: 'OBSERV 520X',
    category: 'Hudanalys',
    desc: 'Klinisk analysapparat med 6 ljuslägen för komplett hudkartering.',
  },
]

export default function OmOssPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(201,169,110,0.1),transparent)]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Badge variant="gold" className="mb-6">Vår historia</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Pionjärer inom{' '}
              <span className="text-gradient-gold">avancerad laserterapi</span>
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
              KeraLase Laser Kliniken grundades med en vision: att göra medicinsk laserteknik av högsta klass
              tillgänglig för alla — i en miljö som känns lika lyxig som den är klinisk.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Vår berättelse</span>
              <h2 className="text-3xl font-bold text-white mt-3 mb-5">
                15 år av klinisk precision
              </h2>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  Under mer än 15 år har vi byggt upp ett nätverk av laserspecialister som delar
                  samma passion — att leverera verkliga, mätbara resultat med vetenskapligt bevisade metoder.
                </p>
                <p>
                  Vi investerar kontinuerligt i den senaste medicintekniska utrustningen och utbildar
                  våra specialister till certifierade experter på varje system vi använder.
                </p>
                <p>
                  Med kliniker i Malmö, Göteborg, Jönköping och Värnamo är vi en av Sveriges
                  mest tillgängliga premiumkliniker för laserbehandlingar.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '15+', label: 'Års erfarenhet' },
                  { value: '10 000+', label: 'Behandlingar' },
                  { value: '4', label: 'Kliniker' },
                  { value: '98%', label: 'Nöjda kunder' },
                ].map((stat) => (
                  <div key={stat.label} className="p-6 rounded-2xl bg-surface-2 border border-border text-center">
                    <div className="text-3xl font-bold text-gradient-gold mb-1">{stat.value}</div>
                    <div className="text-xs text-text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Våra kärnvärden</h2>
            <p className="text-text-muted max-w-xl mx-auto">Det här är principerna som vägleder oss i varje behandling.</p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-surface border border-border hover:border-gold/30 transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                    <v.icon size={20} className="text-gold" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Vår teknologiportfölj</h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Vi investerar i medicintekniska system av absolut toppklass — ingen kompromiss.
            </p>
          </AnimatedSection>
          <div className="space-y-4">
            {technologies.map((tech, i) => (
              <AnimatedSection key={tech.name} delay={i * 0.08}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl bg-surface-2 border border-border hover:border-gold/30 transition-colors">
                  <div className="sm:w-48 shrink-0">
                    <p className="font-bold text-white">{tech.name}</p>
                    <Badge variant="outline" className="mt-1 text-[10px]">{tech.category}</Badge>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed flex-1">{tech.desc}</p>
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
            <h2 className="text-3xl font-bold text-white mb-4">Möt oss på kliniken</h2>
            <p className="text-text-muted mb-8">
              Boka en kostnadsfri konsultation och se vår teknik i aktion.
            </p>
            <Link
              href="/boka"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
            >
              <Zap size={18} />
              Boka tid
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
