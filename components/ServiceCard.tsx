'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Service } from '@/data/mockData'

interface ServiceCardProps {
  service: Service
  index?: number
  variant?: 'default' | 'compact'
}

export default function ServiceCard({ service, index = 0, variant = 'default' }: ServiceCardProps) {
  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Link
          href={`/${service.slug}`}
          className="group block p-6 rounded-2xl bg-surface border border-border hover:border-gold/40 transition-all duration-300 hover:bg-surface-2"
        >
          <div className="flex items-start gap-4">
            <span className="text-2xl text-gold font-light">{service.icon}</span>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white group-hover:text-gold transition-colors mb-1">
                {service.title}
              </h3>
              <p className="text-sm text-text-muted line-clamp-2">{service.shortDesc}</p>
            </div>
            <ArrowRight
              size={16}
              className="text-text-muted group-hover:text-gold group-hover:translate-x-1 transition-all mt-1 shrink-0"
            />
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <Link
        href={`/${service.slug}`}
        className="group flex flex-col h-full p-8 rounded-2xl bg-surface border border-border hover:border-gold/50 transition-all duration-400 hover:shadow-xl hover:shadow-gold/5 hover:-translate-y-1"
      >
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
          <span className="text-xl text-gold">{service.icon}</span>
        </div>

        {/* Tech badge */}
        {service.technology && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold/70 mb-2">
            {service.technology}
          </span>
        )}

        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gold transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-text-muted leading-relaxed mb-5 flex-1">
          {service.shortDesc}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-6">
          {service.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-text-muted">
              <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 text-gold text-sm font-medium group-hover:gap-2 transition-all">
          Läs mer
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  )
}
