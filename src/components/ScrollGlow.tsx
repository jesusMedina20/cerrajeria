'use client'

import { motion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * Subtle ambient glow that follows scroll position.
 * Creates a continuous atmospheric feel across all sections.
 */
export default function ScrollGlow() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.5,
  })

  // Glow position moves from top-left (hero) → center (services) → right (B2B) → all over (CTA)
  const x = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['20%', '50%', '70%', '40%'])
  const y = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['30%', '40%', '60%', '80%'])
  const size = useTransform(smoothProgress, [0, 0.5, 1], ['30rem', '40rem', '35rem'])
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.6, 0.3, 0.25, 0.4])

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity }}
    >
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: size,
          height: size,
          left: x,
          top: y,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(196,149,58,0.08) 0%, rgba(124,92,62,0.04) 40%, transparent 70%)',
        }}
      />
      {/* Secondary cool glow */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: '25rem',
          height: '25rem',
          left: useTransform(smoothProgress, [0, 1], ['70%', '20%']),
          top: useTransform(smoothProgress, [0, 1], ['60%', '30%']),
          translateX: '-50%',
          translateY: '-50%',
          opacity: useTransform(smoothProgress, [0, 0.5, 1], [0, 0.3, 0]),
          background:
            'radial-gradient(circle, rgba(43,58,100,0.1) 0%, transparent 60%)',
        }}
      />
    </motion.div>
  )
}
