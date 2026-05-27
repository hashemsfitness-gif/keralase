import Link from 'next/link'
import { MapPin, Clock, CreditCard, Shield, ChevronRight, Star, Zap, MessageCircle } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceCard from '@/components/ServiceCard'
import Badge from '@/components/ui/Badge'
import { services, locations } from '@/data/mockData'

export default function HomePage() {
  const stats = [
    { value: '10 000+', label: 'Behandlingar utförda' },
    { value: '4', label: 'Kliniker i Sverige' },
    { value: '98%', label: 'Nöjda kunder' },
    { value: '15+', label: 'Års erfarenhet' },
  ]

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-ink">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(201,169,110,0.12),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_60%,rgba(201,169,110,0.05),transparent)]" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badges row */}
          <AnimatedSection delay={0}>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              <Badge variant="urgent">
                <Clock size={10} />
                Ofta fullbokade — boka 1–2 veckor i förväg
              </Badge>
              <Badge variant="gold">
                <CreditCard size={10} />
                Räntefri delbetalning upp till 24 mån
              </Badge>
            </div>
          </AnimatedSection>

          {/* Headline */}
          <AnimatedSection delay={0.1}>
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
                Longevity & Anti-Aging Klinik
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Specialistklinik för{' '}
              <span className="text-gradient-gold">avancerade</span>
              <br />
              laserbehandlingar
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Från tatueringsborttagning till håråterväxt och hudföryngring — vi erbjuder kliniskt dokumenterade resultat med marknadens mest avancerade teknologi.
            </p>
          </AnimatedSection>

          {/* CTA buttons */}
          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/boka"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-bold text-base hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
              >
                <Zap size={18} />
                Boka tid
              </Link>
              <a
                href="https://wa.me/46763202023?text=Hej!%20Jag%20vill%20boka%20en%20tid."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:border-gold hover:text-gold transition-all hover:scale-105"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </AnimatedSection>

          {/* Trust row */}
          <AnimatedSection delay={0.4}>
            <div className="mt-14 flex flex-wrap justify-center gap-6 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <Shield size={14} className="text-gold" /> Certifierade behandlare
              </span>
              <span className="flex items-center gap-2">
                <Star size={14} className="text-gold" /> 4.9 / 5 betyg
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-gold" /> 4 kliniker i Sverige
              </span>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-xs">
          <span className="tracking-widest uppercase">Scrolla</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="py-16 border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gradient-gold mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Våra behandlingar
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              Avancerad teknologi. Dokumenterade resultat.
            </h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Varje behandling är skräddarsydd för ditt specifika behov med klinisk precision.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12" delay={0.3}>
            <Link
              href="/tjanster"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-medium"
            >
              Se alla behandlingar
              <ChevronRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────── */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Varför KeraLase</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">
                Klinisk expertis möter<br />
                <span className="text-gradient-gold">lyxig upplevelse</span>
              </h2>
              <p className="text-text-muted leading-relaxed mb-8">
                Vi investerar i marknadens mest avancerade medicintekniska utrustning och kombinerar det med certifierade specialister. Resultatet: säkra, effektiva behandlingar i en premiummiljö.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: 'Medicinteknisk utrustning av högsta klass' },
                  { icon: Star, text: 'Certifierade laserspecialister' },
                  { icon: CreditCard, text: 'Räntefri delbetalning upp till 24 månader' },
                  { icon: Zap, text: 'Individuellt anpassade behandlingsplaner' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/20 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-gold" />
                    </div>
                    <span className="text-sm text-white/80">{text}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Visual block */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-surface-2 border border-border overflow-hidden flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-7xl font-bold text-gradient-gold mb-4">PicoPlus</div>
                    <div className="text-sm text-text-muted max-w-xs">
                      Lutronic PicoPlus — världsledande pikosekund-laser för tatueringsborttagning
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4">
                      {['Mosaic 3D', 'LaseMD Ultra', 'PRP Laser', 'OBSERV 520X'].map((tech) => (
                        <div key={tech} className="px-3 py-2 rounded-lg bg-gold/10 border border-gold/20 text-xs text-gold font-medium text-center">
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-gold text-ink text-xs font-bold shadow-xl">
                  Bästa i Norden
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── LOCATIONS ────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Våra kliniker
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
              4 kliniker. Hela Sverige.
            </h2>
            <p className="text-text-muted max-w-lg mx-auto">
              Besök oss i Malmö, Göteborg, Jönköping eller Värnamo. Samma höga standard på alla platser.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((loc, i) => (
              <AnimatedSection key={loc.id} delay={i * 0.1}>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 rounded-2xl bg-surface border border-border hover:border-gold/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold/5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                      <MapPin size={16} className="text-gold" />
                    </div>
                    <ChevronRight size={14} className="text-text-muted group-hover:text-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1 group-hover:text-gold transition-colors">
                    {loc.city}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed mb-3">{loc.address}</p>
                  {loc.hours && (
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      <Clock size={11} className="text-gold" />
                      {loc.hours}
                    </div>
                  )}
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="py-24 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Badge variant="urgent" className="mb-6">
              <Clock size={10} />
              Begränsat antal tider per vecka
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Redo att ta nästa steg?
            </h2>
            <p className="text-text-muted mb-8 max-w-lg mx-auto">
              Boka din kostnadsfria konsultation idag. Vi hjälper dig att hitta den behandling som passar just dig.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/boka"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-ink font-bold text-base hover:bg-gold-light transition-all hover:scale-105 shadow-lg shadow-gold/20"
              >
                <Zap size={18} />
                Boka tid gratis
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border text-white font-semibold text-base hover:border-gold hover:text-gold transition-all"
              >
                Kontakta oss
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
