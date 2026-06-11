'use client'

import { motion } from 'motion/react'

const items = [
  {
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    title: '100% Móvil',
    description: 'No tenemos local porque no lo necesitamos. Vamos directo a tu ubicación con taller equipado sobre ruedas. Sin remolques, sin moverte.',
  },
  {
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Respuesta Rápida',
    description: 'Emergencias en menos de 45 minutos. Sí, incluso en hora pico. Sabemos movernos en Caracas y tenemos rutas optimizadas por zona.',
  },
  {
    icon: (
      <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Cobertura Total',
    description: 'Cubrimos toda el Área Metropolitana de Caracas. Desde La Guaira hasta Charallave, de Petare a El Hatillo. Si estás en Caracas, llegamos.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const },
  },
}

export default function Differentials() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Subtle corner decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-50/40 to-transparent rounded-bl-[50%] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-navy-50/30 to-transparent rounded-tr-[50%] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            ¿Por qué los caraqueños{' '}
            <span className="text-amber-600">confían en nosotros</span>?
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="group text-center md:text-left"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center justify-center size-14 rounded-2xl bg-navy-50 text-navy-700 group-hover:bg-amber-50 group-hover:text-amber-600 mb-5 transition-colors duration-300"
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl font-display text-navy-900 mb-3">{item.title}</h3>
              <p className="text-sm md:text-base text-navy-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
