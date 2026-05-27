'use client'

import { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'gold' | 'outline' | 'ghost' | 'white'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'gold', size = 'md', fullWidth = false, children, className = '', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-full'

    const variants = {
      gold: 'bg-gold text-ink hover:bg-gold-light active:scale-95 shadow-lg shadow-gold/20',
      outline:
        'border border-gold text-gold hover:bg-gold hover:text-ink active:scale-95',
      ghost: 'text-gold hover:text-gold-light hover:bg-gold/10 active:scale-95',
      white: 'bg-white text-ink hover:bg-soft-gray active:scale-95',
    }

    const sizes = {
      sm: 'px-5 py-2 text-sm',
      md: 'px-7 py-3 text-sm',
      lg: 'px-9 py-4 text-base',
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)
Button.displayName = 'Button'

export default Button
