'use client'

import { motion } from 'motion/react'

const testimonials = [
  {
    quote: 'Perdí las llaves de mi carro en El Hatillo a las 11pm. Llamé y en 25 minutos ya estaban abriéndome. Increíble.',
    author: 'María F.',
    role: 'El Hatillo',
  },
  {
    quote: 'Trabajamos con ellos para el mantenimiento de las 15 camionetas de la flota. Nunca nos han fallado, y eso que son emergencias a toda hora.',
    author: 'Carlos R.',
    role: 'Concesionario del Este, Chacao',
  },
  {
    quote: 'Se trabó la chapa del apartamento a las 2am. Pensé que iba a tener que esperar hasta el otro día. Llegaron en 30 minutos. Salvadores.',
    author: 'Ana L.',
    role: 'Altamira',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            Lo que dicen nuestros{' '}
            <span className="text-amber-600">clientes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="relative bg-navy-50/40 rounded-2xl p-6 md:p-7 border border-navy-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
            >
              <svg className="size-8 text-amber-300 mb-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <p className="text-sm md:text-base text-navy-500 leading-relaxed mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer>
                <div className="font-semibold text-navy-900 text-sm">{t.author}</div>
                <div className="text-xs text-navy-400">{t.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
