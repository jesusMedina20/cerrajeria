'use client'

import { motion } from 'motion/react'

const municipalities = ['Libertador', 'Chacao', 'Baruta', 'El Hatillo', 'Sucre']

const zones = [
  { name: 'Las Mercedes', area: 'Baruta' },
  { name: 'La Castellana', area: 'Baruta' },
  { name: 'Altamira', area: 'Chacao' },
  { name: 'El Cafetal', area: 'Baruta' },
  { name: 'Prados del Este', area: 'Baruta' },
  { name: 'Santa Eduvigis', area: 'Sucre' },
  { name: 'Los Palos Grandes', area: 'Chacao' },
  { name: 'Country Club', area: 'Sucre' },
  { name: 'San Bernardino', area: 'Libertador' },
  { name: 'La Florida', area: 'Libertador' },
  { name: 'Bello Monte', area: 'Baruta' },
  { name: 'Colinas de Bello Monte', area: 'Baruta' },
  { name: 'Los Dos Caminos', area: 'Sucre' },
  { name: 'El Marqués', area: 'Sucre' },
  { name: 'Petare', area: 'Sucre' },
  { name: 'Palo Verde', area: 'Sucre' },
  { name: 'La Urbina', area: 'Sucre' },
  { name: 'Macaracuay', area: 'Sucre' },
  { name: 'Sarría', area: 'Libertador' },
  { name: 'El Hatillo', area: 'El Hatillo' },
]

export default function Coverage() {
  return (
    <section id="cobertura" className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Corner gradient accents */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-gradient-to-br from-amber-50/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] bg-gradient-to-tl from-navy-50/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            Cobertura en toda{' '}
            <span className="text-amber-600">Caracas</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-navy-400 leading-relaxed">
            Estamos donde nos necesites. Cubrimos los 5 municipios del Área Metropolitana y más de 20 zonas.
          </p>
        </motion.div>

        {/* Municipality badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {municipalities.map((m) => (
            <span
              key={m}
              className="inline-flex items-center gap-1.5 bg-navy-50 text-navy-700 text-sm font-semibold px-4 py-2 rounded-full border border-navy-100"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" fill="white" />
              </svg>
              {m}
            </span>
          ))}
        </motion.div>

        {/* Zone list */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.025 } },
          }}
          className="flex flex-wrap justify-center gap-2.5"
        >
          {zones.map((zone) => (
            <motion.span
              key={zone.name}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
                },
              }}
              whileHover={{ scale: 1.05, y: -1 }}
              className="inline-flex items-center gap-1.5 bg-white border border-navy-100 text-navy-600 text-sm px-3.5 py-1.5 rounded-lg hover:border-amber-400 hover:text-amber-700 hover:shadow-sm transition-all duration-200"
            >
              <span className="text-[10px] text-navy-300">{zone.area}</span>
              <span className="w-px h-3 bg-navy-100" />
              {zone.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
