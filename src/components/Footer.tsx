'use client'

import { motion } from 'motion/react'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-300">
      <div className="mx-auto max-w-7xl px-5 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4 group">
              <motion.span
                className="text-2xl"
                whileHover={{ rotate: [0, -15, 15, 0], transition: { duration: 0.5 } }}
              >
                🔑
              </motion.span>
              <div className="leading-tight">
                <span className="block text-sm font-bold text-white tracking-tight">
                  Cerrajero Express
                </span>
                <span className="block text-[10px] font-medium text-amber-600 tracking-widest uppercase">
                  Caracas
                </span>
              </div>
            </a>
            <p className="text-sm text-navy-400 leading-relaxed max-w-xs">
              Cerrajería 100% móvil en Caracas. Sin local, sin esperas. El cerrajero va a donde estés.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-4">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+584121234567" className="hover:text-white transition-colors">
                  📞 0412-XXX-XXXX
                </a>
              </li>
              <li>
                <a href="tel:+584241234567" className="hover:text-white transition-colors">
                  📱 0424-XXX-XXXX
                </a>
              </li>
              <li>
                <a href="mailto:contacto@cerrajerocaracas.com" className="hover:text-white transition-colors">
                  ✉️ contacto@cerrajerocaracas.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours / CTA */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-amber-400 mb-4">
              Horario
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-white font-semibold">Emergencias 24h · 365 días</span>
              </li>
              <li className="text-navy-400">
                Servicio regular: Lun–Dom, 7am–10pm
              </li>
            </ul>
            <a
              href="tel:+584121234567"
              className="mt-5 inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 text-sm font-bold px-5 py-2.5 rounded-full transition-colors active:scale-95"
            >
              <span>🚨</span>
              Emergencia 24h
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-500">
          <span>© {new Date().getFullYear()} Cerrajero Express Caracas. Todos los derechos reservados.</span>
          <span>📍 Cobertura: Área Metropolitana de Caracas</span>
        </div>
      </div>
    </footer>
  )
}
