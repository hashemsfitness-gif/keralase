interface BadgeProps {
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'success' | 'urgent'
  className?: string
}

export default function Badge({ children, variant = 'gold', className = '' }: BadgeProps) {
  const variants = {
    gold: 'bg-gold/15 text-gold border border-gold/30',
    outline: 'bg-transparent text-gold border border-gold/50',
    success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    urgent: 'bg-red-500/15 text-red-400 border border-red-500/30',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
