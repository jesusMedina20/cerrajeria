'use client'

import { motion } from 'motion/react'

const cards = [
  {
    icon: '🚨',
    title: 'Emergencia',
    description: 'Respuesta en menos de 45 minutos. 24 horas, 365 días.',
    label: 'Llamar ahora',
    href: 'tel:+584121234567',
    primary: true,
  },
  {
    icon: '📋',
    title: 'Cotización',
    description: 'Pedí tu cotización sin compromiso. Te respondemos al instante.',
    label: 'WhatsApp',
    href: 'https://wa.me/584121234567',
    primary: false,
  },
  {
    icon: '📩',
    title: 'Propuesta B2B',
    description: 'Para inmobiliarias y concesionarios. Contratos corporativos.',
    label: 'Solicitar',
    href: 'https://wa.me/584121234567?text=Hola,%20quiero%20solicitar%20una%20propuesta%20B2B%20para%20mi%20empresa',
    primary: false,
  },
]

export default function CTA() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-brown-50/30">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            ¿Te quedaste fuera?{' '}
            <span className="text-amber-600">Estamos para ayudarte</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-navy-400">
            Tres caminos, una solución. Elegí el que más se ajuste a lo que necesitas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {cards.map((card, i) => (
            <motion.a
              key={card.title}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.98 }}
              className={`group relative rounded-2xl p-7 md:p-8 text-center transition-all duration-300 ${
                card.primary
                  ? 'bg-navy-800 text-white shadow-xl shadow-navy-800/20 hover:bg-navy-900'
                  : 'bg-white border border-navy-100 hover:border-amber-200 hover:shadow-xl'
              }`}
            >
              <span className="text-3xl block mb-3">{card.icon}</span>
              <h3 className={`text-lg font-display mb-2 ${card.primary ? 'text-white' : 'text-navy-900'}`}>
                {card.title}
              </h3>
              <p className={`text-sm leading-relaxed mb-5 ${card.primary ? 'text-navy-200' : 'text-navy-400'}`}>
                {card.description}
              </p>
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                  card.primary
                    ? 'text-navy-950 bg-amber-500 px-4 py-2 rounded-full'
                    : 'text-amber-700 bg-amber-50 px-4 py-2 rounded-full group-hover:bg-amber-100'
                } transition-colors`}
              >
                {card.label}
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
