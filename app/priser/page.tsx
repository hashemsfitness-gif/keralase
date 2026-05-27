import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, CreditCard, Check, Zap } from 'lucide-react'
import AnimatedSection from '@/components/AnimatedSection'
import Badge from '@/components/ui/Badge'
import { prices, PriceItem } from '@/data/mockData'

export const metadata: Metadata = {
  title: 'Priser',
  description: 'Transparenta priser för alla våra behandlingar. Räntefri delbetalning upp till 24 månader.',
}

const categories = [
  'Tatueringsborttagning',
  'Håråterväxt / KeraLase',
  'Hudbehandlingar',
  'Helkropps Rödljusterapi',
  'Hudanalys OBSERV 520X',
]

function PriceTable({ items, category }: { items: PriceItem[]; category: string }) {
  const hasGuarantee = items.some((i) => i.guarantee)
  return (
    <AnimatedSection>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h3 className="font-bold text-white text-lg">{category}</h3>
          {hasGuarantee && (
            <Badge variant="success">
              <Shield size={10} />
              Garanti
            </Badge>
          )}
        </div>
        <div className="divide-y divide-border">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-6 py-4 hover:bg-surface-2 transition-colors">
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-white text-sm">{item.service}</p>
                  {item.guarantee && (
                    <Shield size={12} className="text-emerald-400 shrink-0" />
                  )}
                </div>
                {item.sessions && (
                  <p className="text-xs text-text-muted mt-0.5">{item.sessions}</p>
                )}
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-gold whitespace-nowrap">{item.price}</p>
                {item.note && (
                  <p className="text-xs text-emerald-400 mt-0.5 whitespace-nowrap">{item.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function PriserPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,169,110,0.08),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Badge variant="gold" className="mb-5">Transparenta priser</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">Prislista</h1>
            <p className="text-lg text-text-muted max-w-xl mx-auto">
              Inga dolda avgifter. Alla priser är angivna inklusive moms. Konsultation är alltid gratis.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Payment info strip */}
      <section className="py-5 bg-gold/10 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <span className="flex items-center gap-2 text-gold font-semibold">
              <CreditCard size={16} />
              Räntefri delbetalning upp till 24 månader
            </span>
            <span className="flex items-center gap-2 text-gold/80">
              <Check size={14} />
              Klarna & Swish accepteras
            </span>
            <span className="flex items-center gap-2 text-gold/80">
              <Check size={14} />
              Gratis konsultation
            </span>
          </div>
        </div>
      </section>

      {/* Price tables */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {categories.map((category) => {
              const items = prices.filter((p) => p.category === category)
              if (!items.length) return null
              return <PriceTable key={category} items={items} category={category} />
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer + CTA */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="p-6 rounded-2xl bg-surface-2 border border-border mb-12">
              <h3 className="font-semibold text-white mb-2">Prisgaranti</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Alla priser är startpriser och kan variera beroende på din specifika situation. Vid konsultationen
                ger vi alltid ett exakt prisförslag. Vi erbjuder räntefri delbetalning via Klarna upp till 24 månader
                på alla behandlingar över 2 000 kr.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection className="text-center" delay={0.2}>
            <h2 className="text-3xl font-bold text-white mb-4">Osäker på vad du behöver?</h2>
            <p className="text-text-muted mb-8">
              Boka en kostnadsfri konsultation — vi hjälper dig att hitta rätt behandling inom din budget.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/boka"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-ink font-bold hover:bg-gold-light transition-all hover:scale-105"
              >
                <Zap size={16} />
                Boka gratis konsultation
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-white font-semibold hover:border-gold hover:text-gold transition-all"
              >
                Fråga om priser
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
