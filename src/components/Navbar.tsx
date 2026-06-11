'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cobertura', href: '#cobertura' },
  { label: 'B2B', href: '#b2b' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-navy-100/60'
        : 'bg-transparent text-white'
        }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-5 h-16 md:h-18">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0 group">
          <motion.span
            className="text-2xl"
            whileHover={{ rotate: [0, -15, 15, 0], transition: { duration: 0.5 } }}
          >
            🔑
          </motion.span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">
              Cerrajero Express
            </span>
            <span className="block text-[10px] font-medium text-amber-700 tracking-widest uppercase">
              Caracas
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-navy-600 hover:text-navy-900 transition-colors duration-200 after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-0 after:bg-amber-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <motion.a
            href="tel:+584121234567"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg shadow-navy-700/20 transition-colors"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="text-base"
              aria-hidden="true"
            >
              🚨
            </motion.span>
            <span>Emergencia 24h</span>
          </motion.a>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <motion.a
            href="tel:+584121234567"
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 bg-navy-700 text-white text-xs font-bold px-4 py-2 rounded-full"
          >
            <span>🚨</span>
            <span>Emergencia</span>
          </motion.a>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            className="size-9 flex items-center justify-center rounded-lg border border-navy-200 text-navy-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {mobileOpen ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-navy-100/60 bg-white/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-navy-600 py-2 hover:text-navy-900 hover:translate-x-1 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
