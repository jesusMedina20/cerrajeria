'use client'

import { motion } from 'motion/react'

const services = [
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 6l5.5 5.5" /><path d="M2 18l5.5-5.5" /><path d="M22 6l-5.5 5.5" /><path d="M22 18l-5.5-5.5" />
        <circle cx="12" cy="12" r="3" /><path d="M15 9l3-3" /><path d="M9 15l-3 3" />
      </svg>
    ),
    title: 'Automotriz',
    description: 'Apertura de vehículos, cambio y programación de llaves, transponders, pérdida total de llaves.',
    color: 'from-navy-600 to-navy-800',
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-9 9 9" /><path d="M5 10v8a1 1 0 001 1h3v-4h6v4h3a1 1 0 001-1v-8" />
        <path d="M9 21v-5a1 1 0 011-1h4a1 1 0 011 1v5" />
      </svg>
    ),
    title: 'Residencial',
    description: 'Cambio de cerraduras, apertura de puertas, instalación de chapas de seguridad y bombillos.',
    color: 'from-brown-600 to-brown-800',
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />
        <path d="M7 7l2 2" /><path d="M17 7l-2 2" />
      </svg>
    ),
    title: 'Comercial',
    description: 'Cerraduras de alta seguridad, sistemas de acceso, mantenimiento de flotas y control de llaves.',
    color: 'from-navy-500 to-navy-700',
  },
  {
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Emergencia 24h',
    description: 'Llave perdida de madrugada? Puerta trabada a las 3am? Respondemos 24/7, 365 días al año.',
    highlight: true,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const },
  },
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-20 md:py-28 bg-brown-50/40 overflow-hidden">
      {/* Decorative dots pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #1b2a4a 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            Servicios especializados,{' '}
            <span className="text-amber-600">donde sea que estés</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-navy-500 leading-relaxed">
            De un portón eléctrico en El Cafetal a una chapa de alta seguridad en un concesionario de Chacao.
            No importa el vehículo, no importa la hora.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className={`group relative rounded-2xl p-6 md:p-7 transition-all duration-300 overflow-hidden ${
                s.highlight
                  ? 'bg-navy-800 text-white shadow-xl shadow-navy-800/20'
                  : 'bg-white border border-navy-100 shadow-sm hover:shadow-xl'
              }`}
            >
              {/* Hover gradient overlay for non-highlight cards */}
              {!s.highlight && (
                <div className="absolute inset-0 bg-gradient-to-br from-navy-50/0 to-brown-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}

              {/* Icon */}
              <div className={`relative mb-4 ${s.highlight ? 'text-amber-400' : 'text-navy-600 group-hover:text-amber-600 transition-colors duration-300'}`}>
                {s.icon}
              </div>

              <h3 className={`relative text-lg font-display mb-2 ${s.highlight ? 'text-white' : 'text-navy-900'}`}>
                {s.title}
              </h3>
              <p className={`relative text-sm leading-relaxed ${s.highlight ? 'text-navy-200' : 'text-navy-400'}`}>
                {s.description}
              </p>

              {/* Corner accent for highlight card */}
              {s.highlight && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/10 rounded-bl-[100%]" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
