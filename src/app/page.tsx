'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from '@/components/cafe/navbar'
import { Footer } from '@/components/cafe/footer'
import { LoadingScreen } from '@/components/cafe/loading-screen'
import { ScrollHero } from '@/components/cafe/scroll-hero'
import { MarqueeBanner, HomePage, AboutPage, MenuPage, GalleryPage, ContactPage } from '@/components/cafe/pages'

type Page = 'home' | 'about' | 'menu' | 'gallery' | 'contact'

// Page transition animation variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleNavigate = (page: Page) => {
    if (page === currentPage || isTransitioning) return
    setIsTransitioning(true)
    setCurrentPage(page)
    // Allow transition to complete
    setTimeout(() => setIsTransitioning(false), 600)
  }

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [currentPage])

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col min-h-screen"
        >
          <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {currentPage === 'home' && (
                <motion.div
                  key="home"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {/* Scroll-driven video hero */}
                  <ScrollHero />
                  <MarqueeBanner />
                  <HomePage onNavigate={handleNavigate} />
                </motion.div>
              )}

              {currentPage === 'about' && (
                <motion.div
                  key="about"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <AboutPage />
                </motion.div>
              )}

              {currentPage === 'menu' && (
                <motion.div
                  key="menu"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <MenuPage />
                </motion.div>
              )}

              {currentPage === 'gallery' && (
                <motion.div
                  key="gallery"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <GalleryPage />
                </motion.div>
              )}

              {currentPage === 'contact' && (
                <motion.div
                  key="contact"
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <ContactPage />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer onNavigate={handleNavigate} />
        </motion.div>
      )}
    </div>
  )
}
