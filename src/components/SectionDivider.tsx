'use client'

import { useMemo } from 'react'

interface SectionDividerProps {
  /** Tailwind fill color for the wave (matches previous section bg) */
  fill?: string
  /** Geometric wave pattern */
  variant?: 'sine' | 'sawtooth' | 'double-sine' | 'rounded'
  /** Whether to flip the wave vertically */
  flipped?: boolean
}

const WAVES = {
  sine: {
    viewBox: '0 0 1440 80',
    path: (flipped: boolean) =>
      flipped
        ? 'M0,80 C120,40 240,40 360,60 C480,80 600,0 720,20 C840,40 960,80 1080,50 C1200,20 1320,10 1440,30 L1440,80 L0,80 Z'
        : 'M0,0 C120,40 240,40 360,20 C480,0 600,80 720,60 C840,40 960,0 1080,30 C1200,60 1320,70 1440,50 L1440,0 L0,0 Z',
  },
  sawtooth: {
    viewBox: '0 0 1440 64',
    path: (flipped: boolean) => {
      const w = 1440
      const h = 64
      const segments = 10
      const sw = w / segments
      let d = flipped ? `M0,${h} ` : `M0,0 `
      for (let i = 0; i < segments; i++) {
        const x2 = sw * (i + 0.5)
        const x3 = sw * (i + 1)
        if (flipped) {
          d += `L${x2},0 L${x3},${h} `
        } else {
          d += `L${x2},${h} L${x3},0 `
        }
      }
      d += flipped ? `L${w},${h} L0,${h} Z` : `L${w},0 L${w},${h} L0,${h} Z`
      return d
    },
  },
  'double-sine': {
    viewBox: '0 0 1440 96',
    path: (flipped: boolean) =>
      flipped
        ? 'M0,96 C100,80 200,40 360,50 C520,60 600,10 720,30 C840,50 960,80 1080,60 C1200,40 1320,20 1440,50 L1440,96 L0,96 Z M0,96 C120,96 240,70 360,75 C480,80 600,50 720,60 C840,70 960,96 1080,80 C1200,64 1320,55 1440,70 L1440,96 L0,96 Z'
        : 'M0,0 C100,16 200,56 360,46 C520,36 600,86 720,66 C840,46 960,16 1080,36 C1200,56 1320,76 1440,46 L1440,0 L0,0 Z M0,0 C120,0 240,26 360,21 C480,16 600,46 720,36 C840,26 960,0 1080,16 C1200,32 1320,41 1440,26 L1440,0 L0,0 Z',
  },
  rounded: {
    viewBox: '0 0 1440 80',
    path: (flipped: boolean) =>
      flipped
        ? 'M0,80 C0,40 80,0 180,0 C280,0 360,40 360,80 C360,40 440,0 540,0 C640,0 720,40 720,80 C720,40 800,0 900,0 C1000,0 1080,40 1080,80 C1080,40 1160,0 1260,0 C1360,0 1440,40 1440,80 L0,80 Z'
        : 'M0,0 C0,40 80,80 180,80 C280,80 360,40 360,0 C360,40 440,80 540,80 C640,80 720,40 720,0 C720,40 800,80 900,80 C1000,80 1080,40 1080,0 C1080,40 1160,80 1260,80 C1360,80 1440,40 1440,0 L0,0 Z',
  },
} as const

export default function SectionDivider({
  fill = 'text-white',
  variant = 'sine',
  flipped = false,
}: SectionDividerProps) {
  const wave = WAVES[variant]
  const d = useMemo(() => wave.path(flipped), [wave, flipped])

  return (
    <div className="relative -mb-px leading-none overflow-hidden">
      {/* Container with aspect-ratio matching the viewBox */}
      <svg
        className={`w-full h-auto ${fill}`}
        viewBox={wave.viewBox}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={d} fill="currentColor" />
      </svg>
    </div>
  )
}
