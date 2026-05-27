'use client'

import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

interface BeforeAfterSliderProps {
  beforeLabel?: string
  afterLabel?: string
  beforeColor?: string
  afterColor?: string
}

export default function BeforeAfterSlider({
  beforeLabel = 'Före',
  afterLabel = 'Efter',
  beforeColor = '#2A1A1A',
  afterColor = '#1A2A1A',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const onMouseDown = (e: React.MouseEvent) => {
    dragging.current = true
    updatePosition(e.clientX)
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return
    updatePosition(e.clientX)
  }
  const onMouseUp = () => { dragging.current = false }

  const onTouchStart = (e: React.TouchEvent) => {
    dragging.current = true
    updatePosition(e.touches[0].clientX)
  }
  const onTouchMove = (e: React.TouchEvent) => {
    if (!dragging.current) return
    updatePosition(e.touches[0].clientX)
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-border"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={() => { dragging.current = false }}
    >
      {/* Before panel */}
      <div className="absolute inset-0 flex items-end" style={{ backgroundColor: beforeColor }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-white/20">TATUERING</div>
            <div className="text-sm text-white/30 mt-2">Synlig pigmentering</div>
          </div>
        </div>
        <span className="relative z-10 m-4 px-3 py-1 rounded-full bg-black/50 text-white text-xs font-semibold backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>

      {/* After panel (clipped) */}
      <div
        className="absolute inset-0 flex items-end"
        style={{ backgroundColor: afterColor, clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-white/20">BORTTAGEN</div>
            <div className="text-sm text-white/30 mt-2">Ren och klar hud</div>
          </div>
        </div>
        <span className="relative z-10 m-4 px-3 py-1 rounded-full bg-black/50 text-white text-xs font-semibold backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/80 shadow-lg z-10"
        style={{ left: `${position}%` }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-xl"
        >
          <MoveHorizontal size={16} className="text-ink" />
        </motion.div>
      </div>

      {/* Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-xs text-center pointer-events-none">
        Dra för att jämföra
      </div>
    </div>
  )
}
