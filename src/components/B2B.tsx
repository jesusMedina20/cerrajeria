'use client'

import { motion } from 'motion/react'

const benefits = [
  'Contrato de mantenimiento preventivo mensual',
  'Respuesta prioritaria para tus clientes',
  'Reportes mensuales de servicio',
  'Tarifas corporativas con facturación',
  'Chapa maestra y control de llaves para flotas',
]

export default function B2B() {
  return (
    <section id="b2b" className="py-20 md:py-28 bg-navy-950 text-white overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(ellipse 70% 50% at 0% 50%, rgba(124,92,62,0.15) 0%, transparent 70%)',
            'radial-gradient(ellipse 70% 50% at 5% 50%, rgba(196,149,58,0.08) 0%, transparent 70%)',
            'radial-gradient(ellipse 70% 50% at 0% 50%, rgba(124,92,62,0.15) 0%, transparent 70%)',
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-full mb-5 border border-amber-400/20">
              B2B
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight leading-[1.1]">
              ¿Eres inmobiliaria o concesionario?{' '}
              <span className="text-amber-400">Hagamos un acuerdo</span>.
            </h2>
            <p className="mt-5 text-base md:text-lg text-navy-300 leading-relaxed max-w-[50ch]">
              Ofrecemos contratos de mantenimiento recurrente para flotas de vehículos y propiedades.
              Precios preferenciales, respuesta prioritaria, facturación mensual.
            </p>

            {/* Benefits list */}
            <ul className="mt-8 space-y-3">
              {benefits.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm md:text-base text-navy-300"
                >
                  <svg className="size-5 text-amber-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {b}
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="https://wa.me/584121234567?text=Hola,%20quiero%20solicitar%20una%20propuesta%20B2B%20para%20mi%20empresa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-base px-7 py-3.5 rounded-full transition-colors shadow-lg shadow-amber-500/20"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Solicitar propuesta corporativa
            </motion.a>
          </motion.div>

          {/* Right — visual card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="relative"
          >
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-navy-900/60 border border-navy-700 rounded-3xl p-8 md:p-10 backdrop-blur-sm"
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-lg">I</div>
                  <div>
                    <div className="text-sm font-semibold text-white">Inmobiliaria del Ávila</div>
                    <div className="text-xs text-navy-400">12 propiedades · Plan Premium</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-lg">C</div>
                  <div>
                    <div className="text-sm font-semibold text-white">Concesionario Chacao</div>
                    <div className="text-xs text-navy-400">25 vehículos · Plan Flota</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-lg">G</div>
                  <div>
                    <div className="text-sm font-semibold text-white">Grupo Automotriz Prados</div>
                    <div className="text-xs text-navy-400">40+ vehículos · Plan Corporativo</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-navy-700 flex items-center justify-between text-sm">
                <span className="text-navy-400">Ahorro estimado vs. servicios por demanda</span>
                <span className="text-amber-400 font-bold text-lg">~35%</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
