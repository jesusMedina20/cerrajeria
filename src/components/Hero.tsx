'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-navy-950"
    >
      {/* Parallax background image */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582653291997-079a1c04e1a1?w=1600&q=80')] bg-cover bg-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/70 to-navy-950/95" />
        {/* Side vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_100%,_transparent_0%,_rgba(8,13,24,0.6)_100%)]" />
      </motion.div>

      {/* Animated glow overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity }}
        animate={{
          background: [
            'radial-gradient(ellipse 80% 50% at 20% 50%, rgba(124,92,62,0.2) 0%, transparent 70%)',
            'radial-gradient(ellipse 80% 50% at 35% 50%, rgba(196,149,58,0.1) 0%, transparent 70%)',
            'radial-gradient(ellipse 80% 50% at 20% 50%, rgba(124,92,62,0.2) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl w-full px-5 pt-28 pb-20 md:pt-36 md:pb-28 z-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-full mb-6 border border-amber-400/20"
          >
            Cerrajería 100% móvil en Caracas
          </motion.span>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display text-white leading-[1.05] tracking-tight"
          >
            ¿Llave perdida en{' '}
            <span className="text-amber-400">Caracas</span>?
            <br />
            <span className="text-amber-400/90">Llegamos</span> a ti.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 text-base sm:text-lg md:text-xl text-navy-200 leading-relaxed max-w-[65ch]"
          >
            Sin local, sin esperas. El cerrajero va a donde estés — de Las Mercedes a Petare, de La Castellana a El Hatillo — con taller equipado sobre ruedas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <motion.a
              href="tel:+584121234567"
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(196, 149, 58, 0.5)',
                  '0 0 0 16px rgba(196, 149, 58, 0)',
                  '0 0 0 0 rgba(196, 149, 58, 0)',
                ],
              }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-base px-7 py-3.5 rounded-full transition-colors"
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="text-lg"
              >
                🚨
              </motion.span>
              Emergencia — 0412-XXX-XXXX
            </motion.a>
            <motion.a
              href="https://wa.me/584121234567"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, borderColor: '#c4953a' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 border-2 border-navy-400 hover:border-amber-500/50 text-navy-100 font-semibold text-base px-7 py-3.5 rounded-full transition-colors"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Cotizar servicio
            </motion.a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm text-navy-300"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-amber-400 text-base">★★★★★</span>
              <span className="font-bold text-white">4.9</span>
              <span className="hidden sm:inline">/ 5</span>
            </span>
            <span className="hidden sm:block w-px h-4 bg-navy-500" />
            <span className="flex items-center gap-1.5">
              <span className="text-amber-400 text-base">⚡</span>
              +500 emergencias resueltas
            </span>
            <span className="hidden sm:block w-px h-4 bg-navy-500" />
            <span className="flex items-center gap-1.5">
              <span className="text-amber-400 text-base">📍</span>
              Cobertura toda Caracas
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
