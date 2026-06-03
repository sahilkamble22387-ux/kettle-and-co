'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { KettleLogoMark } from './logo'

type Page = 'home' | 'about' | 'menu' | 'gallery' | 'contact'

export function Navbar({ currentPage, onNavigate }: { currentPage: Page; onNavigate: (page: Page) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Determine if nav text should be light or dark based on page
  const isDarkHero = currentPage === 'home'
  const navTextColor = scrolled ? 'text-stone-600' : isDarkHero ? 'text-amber-100/80' : 'text-amber-100/80'
  const logoTextColor = scrolled ? 'text-stone-900' : 'text-amber-100'
  const hamburgerColor = scrolled ? 'text-stone-700' : 'text-amber-100'

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Our Story', page: 'about' },
    { label: 'Menu', page: 'menu' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact', page: 'contact' },
  ]

  const handleNav = (page: Page) => {
    onNavigate(page)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-sm border-b border-stone-200/50'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => handleNav('home')} className="flex items-center gap-2.5 group">
            <KettleLogoMark
              size={36}
              className={`transition-colors duration-300 ${scrolled ? 'text-amber-800' : 'text-amber-100'}`}
            />
            <span className={`font-[var(--font-playfair)] text-lg md:text-xl font-bold transition-colors duration-300 ${logoTextColor}`}>
              Kettle & Co.
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-full ${
                  currentPage === link.page
                    ? 'text-amber-700 bg-amber-50'
                    : `${navTextColor} hover:text-amber-700`
                }`}
              >
                {link.label}
                {currentPage === link.page && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-600 rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => handleNav('contact')}
              className="ml-3 px-5 py-2 bg-amber-700 hover:bg-amber-800 text-amber-50 text-sm font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-700/20"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${hamburgerColor}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#FAF9F6]/98 backdrop-blur-md border-b border-stone-200/50"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  className={`block w-full text-left text-sm font-medium tracking-wide py-3 px-4 rounded-xl transition-colors ${
                    currentPage === link.page
                      ? 'text-amber-700 bg-amber-50'
                      : 'text-stone-700 hover:text-amber-700 hover:bg-amber-50/50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNav('contact')}
                className="block w-full text-center mt-2 px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-amber-50 text-sm font-semibold rounded-full transition-all"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
