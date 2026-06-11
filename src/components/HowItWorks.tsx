'use client'

import { motion } from 'motion/react'

const steps = [
  {
    number: '1',
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    title: 'Nos llamas',
    description: 'Un solo llamado y te atendemos al instante. Te pedimos tu ubicación y el tipo de servicio que necesitas.',
  },
  {
    number: '2',
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1" />
        <polygon points="12 15 17 21 7 21 12 15" />
        <path d="M9 9h6" /><path d="M12 6v6" />
      </svg>
    ),
    title: 'Llegamos',
    description: 'El cerrajero se moviliza con taller completamente equipado. Llegamos en menos de 45 minutos a cualquier punto de Caracas.',
  },
  {
    number: '3',
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
        <circle cx="12" cy="16" r="1" />
      </svg>
    ),
    title: 'Resolvemos',
    description: 'Apertura, reparación o reemplazo en el momento. Sin tener que remolcar tu vehículo ni esperar al otro día.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-navy-50/40">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            Así de <span className="text-amber-600">simple</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-navy-400">
            Tres pasos y vuelves a estar tranquilo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-20 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] h-px bg-navy-200 -z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="relative flex flex-col items-center text-center z-10 group"
            >
              {/* Number circle */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative flex items-center justify-center size-14 rounded-full bg-navy-700 text-white text-xl font-display mb-5 shadow-lg shadow-navy-700/20"
              >
                {step.number}
                {/* Pulsing ring on hover */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-navy-400"
                  initial={{ opacity: 0, scale: 1 }}
                  whileHover={{ opacity: 1, scale: 1.3 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
              {/* Icon */}
              <div className="text-navy-600 mb-3 group-hover:text-amber-600 transition-colors duration-300">{step.icon}</div>
              <h3 className="text-lg font-display text-navy-900 mb-2">{step.title}</h3>
              <p className="text-sm text-navy-400 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
