'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence, useSpring } from 'framer-motion'
import { ArrowDown, Coffee, Leaf, Heart } from 'lucide-react'
import { KettleLogoMark } from './logo'

// ─── Scroll-Driven Video Hero ─────────────────────────────────────────
export function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [images, setImages] = useState<HTMLImageElement[]>([])
  const [isReady, setIsReady] = useState(false)
  const loadedFramesRef = useRef<Set<number>>(new Set())
  const totalFrames = 240

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Silky smooth scroll physics
  const smoothScrollY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  })

  // Rotate badge based on scroll progress
  const badgeRotate = useTransform(smoothScrollY, [0, 1], [0, 1080])

  // Unified Hero Text transforms - fades and slides in at the very end of scroll (progress 0.65 to 0.85)
  const textOpacity = useTransform(scrollYProgress, [0.65, 0.85], [0, 1])
  const textY = useTransform(scrollYProgress, [0.65, 0.85], [45, 0])

  // Overlay gradient shift
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0.5, 0.3, 0.6, 0.9])

  // Progress indicator - covers the full scroll scrubbing range
  const progressWidth = useTransform(scrollYProgress, [0, 0.95], ['0%', '100%'])

  // Frame URL helper
  const getFramePath = (index: number) => {
    const padded = String(index).padStart(3, '0')
    return `/kettle-and-co/frames/frame_${padded}.jpg`
  }

  // Priority-based progressive preloader
  useEffect(() => {
    let isMounted = true
    const loadedList: HTMLImageElement[] = []

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      loadedList.push(img)
    }

    const loadFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = loadedList[index - 1]
        img.src = getFramePath(index)
        img.onload = () => {
          if (isMounted) {
            loadedFramesRef.current.add(index)
            if (index === 1 || loadedFramesRef.current.size === 1) {
              setIsReady(true)
            }
            // Trigger direct canvas redraw without React re-render
            renderFrame.current(smoothScrollY.get())
          }
          resolve()
        }
        img.onerror = () => {
          resolve()
        }
      })
    }

    const loadImages = async () => {
      // 1. Priority frames (Instant responsiveness coverage: first frame and every 5th frame)
      const priorityIndices: number[] = [1]
      for (let i = 5; i <= totalFrames; i += 5) {
        if (i !== 1) priorityIndices.push(i)
      }
      if (!priorityIndices.includes(totalFrames)) {
        priorityIndices.push(totalFrames)
      }

      // Load priority batch
      const batchSize = 10
      for (let i = 0; i < priorityIndices.length; i += batchSize) {
        if (!isMounted) return
        const batch = priorityIndices.slice(i, i + batchSize)
        await Promise.all(batch.map((idx) => loadFrame(idx)))
      }

      // 2. Background frames (Fill in gaps for 24fps buttery smoothness)
      const remainingIndices: number[] = []
      for (let i = 1; i <= totalFrames; i++) {
        if (!priorityIndices.includes(i)) {
          remainingIndices.push(i)
        }
      }

      // Load remaining in chunks with a yield sleep between batches to preserve scrolling smoothness
      const remBatchSize = 10
      for (let i = 0; i < remainingIndices.length; i += remBatchSize) {
        if (!isMounted) return
        const batch = remainingIndices.slice(i, i + remBatchSize)
        await Promise.all(batch.map((idx) => loadFrame(idx)))
        // Yield thread for 80ms to keep main UI thread free for user interaction
        await new Promise((resolve) => setTimeout(resolve, 80))
      }
    }

    loadImages()
    setImages(loadedList)

    return () => {
      isMounted = false
    }
  }, [])

  // Canvas drawing reference
  const renderFrame = useRef<(latestScroll: number) => void>(() => {})
  renderFrame.current = (latestScroll: number) => {
    const canvas = canvasRef.current
    if (!canvas || images.length === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Find the ideal target frame index (1 to 240)
    const targetFrame = Math.max(
      1,
      Math.min(totalFrames, Math.floor(latestScroll * (totalFrames - 1)) + 1)
    )

    // Select the closest available/loaded frame to avoid black/empty frames
    const loadedFrames = loadedFramesRef.current
    let frameToDraw = targetFrame
    if (!loadedFrames.has(targetFrame) && loadedFrames.size > 0) {
      let minDiff = Infinity
      for (const loaded of loadedFrames) {
        const diff = Math.abs(loaded - targetFrame)
        if (diff < minDiff) {
          minDiff = diff
          frameToDraw = loaded
        }
      }
    }

    const img = images[frameToDraw - 1]
    if (img && (img.complete || img.naturalWidth > 0)) {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const width = rect.width
      const height = rect.height

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr
        canvas.height = height * dpr
      }

      const canvasWidth = canvas.width
      const canvasHeight = canvas.height
      const imageWidth = img.naturalWidth
      const imageHeight = img.naturalHeight

      // Perform object-fit: cover mapping
      const ratio = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight)
      const newWidth = imageWidth * ratio
      const newHeight = imageHeight * ratio
      const x = (canvasWidth - newWidth) / 2
      const y = (canvasHeight - newHeight) / 2

      ctx.clearRect(0, 0, canvasWidth, canvasHeight)
      ctx.drawImage(img, x, y, newWidth, newHeight)
    }
  }

  // Trigger redraw on scroll
  useEffect(() => {
    const unsubscribe = smoothScrollY.on('change', (latest) => {
      renderFrame.current(latest)
    })
    return () => unsubscribe()
  }, [images, smoothScrollY])

  // Trigger redraw on window resize
  useEffect(() => {
    const handleResize = () => {
      renderFrame.current(smoothScrollY.get())
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [images, smoothScrollY])

  return (
    <section ref={containerRef} className="relative h-[350vh] bg-[#1C1917]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Apple-style scroll video frame canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
          style={{ opacity: isReady ? 1 : 0 }}
        />

        {/* Dynamic gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/30 to-stone-900/80"
          style={{ opacity: overlayOpacity }}
        />

        {/* Grain texture */}
        <div className="absolute inset-0 grain-overlay pointer-events-none z-[2]" />

        {/* Unified Hero Text Overlay - fades and slides in at the end of the scroll (pointer-events-none ensures backdrop clicking works) */}
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pointer-events-none"
          style={{ opacity: textOpacity, y: textY }}
        >
          {/* Stickers */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="sticker bg-amber-500 text-stone-900 text-[10px] py-1 px-3">
              Est. 2019
            </span>
            <span className="sticker bg-emerald-500 text-white text-[10px] py-1 px-3">
              Organic
            </span>
            <span className="sticker bg-rose-400 text-white text-[10px] py-1 px-3">
              Handcrafted
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-[var(--font-playfair)] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-amber-50 leading-tight mb-6">
            Where Every Cup
            <br />
            <span className="text-gradient-warm">Tells a Story</span>
          </h1>

          {/* Subtitle description */}
          <p className="text-sm sm:text-base md:text-lg text-amber-100/90 max-w-2xl leading-relaxed font-[var(--font-dm-sans)] mb-8">
            Handcrafted coffee, artisan pastries, and a warm space to call your own.
            Every sip is an experience, every visit a tradition.
          </p>

          {/* Call to Actions (pointer-events-auto makes buttons clickable) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); }}
              className="px-8 py-3.5 bg-amber-700 hover:bg-amber-800 text-amber-50 font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-amber-700/30 text-sm sm:text-base"
            >
              Explore Our Menu
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault() }}
              className="px-8 py-3.5 border-2 border-amber-200/40 text-amber-100 hover:bg-amber-100/10 font-semibold rounded-full transition-all duration-300 text-sm sm:text-base"
            >
              Our Story
            </a>
          </div>
        </motion.div>

        {/* Scroll progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-stone-800/50">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-500 to-amber-300"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Scroll hint (only visible at start) */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
        >
          <span className="text-amber-200/50 text-xs tracking-widest uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="text-amber-200/40" size={20} />
          </motion.div>
        </motion.div>

        {/* Floating Interactive Badge covering the Gemini watermark in bottom-right (hidden on mobile/tablet viewports) */}
        <motion.div
          className="hidden md:flex absolute bottom-8 right-8 z-30 items-center justify-center pointer-events-auto"
          style={{ rotate: badgeRotate }}
          whileHover={{ scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          {/* Circular Badge Body */}
          <div className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center bg-stone-950/75 backdrop-blur-md rounded-full border border-amber-500/25 shadow-2xl pulse-glow select-none">
            {/* Rotating circular SVG text */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_25s_linear_infinite_paused] hover:animate-[spin_12s_linear_infinite]">
              <path
                id="textPath"
                d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                fill="none"
              />
              <text className="text-[7.5px] fill-amber-100/90 font-bold uppercase tracking-[0.2em] font-[var(--font-dm-sans)]">
                <textPath href="#textPath" startOffset="0%">
                  Kettle & Co. • Artisan Coffee • Est. 2019 •
                </textPath>
              </text>
            </svg>

            {/* Center Coffee Cup Icon */}
            <div className="flex flex-col items-center justify-center text-amber-500/90">
              <Coffee size={22} className="stroke-[1.5] animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── Feature Highlights (below hero on home page) ────────────────────────
export function FeatureHighlights({ onNavigate }: { onNavigate: (page: string) => void }) {
  const features = [
    {
      icon: Coffee,
      title: 'Single Origin',
      desc: 'Ethically sourced beans from the world\'s finest growing regions',
      sticker: '★ Top Rated',
      stickerColor: 'bg-amber-500 text-stone-900',
    },
    {
      icon: Leaf,
      title: '100% Organic',
      desc: 'Every ingredient certified organic, every cup crafted with care',
      sticker: '✦ Certified',
      stickerColor: 'bg-emerald-500 text-white',
    },
    {
      icon: Heart,
      title: 'Community First',
      desc: '5% of profits support local programs and farmer cooperatives',
      sticker: '♡ Loved',
      stickerColor: 'bg-rose-400 text-white',
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-[#FAF9F6] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 text-8xl md:text-[12rem] font-[var(--font-playfair)] font-bold text-stone-100/50 select-none pointer-events-none leading-none">
        K&Co
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <RevealOnScroll>
            <span className="sticker bg-amber-100 text-amber-700">Why Kettle & Co.</span>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">
              More Than Just <span className="text-gradient-warm">Coffee</span>
            </h2>
            <p className="text-stone-500 mt-4 max-w-lg mx-auto">
              We&apos;re on a mission to redefine what a neighborhood cafe can be.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <RevealOnScroll key={f.title} delay={i * 0.15}>
              <motion.div
                className="bg-white rounded-2xl p-8 border border-stone-100 text-center hover:shadow-xl transition-all duration-500 group relative overflow-hidden"
                whileHover={{ y: -8 }}
              >
                <span className={`sticker ${f.stickerColor} absolute top-4 right-4 text-[10px] py-1 px-2`}>
                  {f.sticker}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <f.icon className="text-amber-700" size={26} />
                </div>
                <h3 className="font-[var(--font-playfair)] text-xl font-bold text-stone-900 mb-2">{f.title}</h3>
                <p className="text-stone-500 leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Quick nav to other pages */}
        <RevealOnScroll delay={0.3}>
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {[
              { label: 'Our Story', page: 'about' },
              { label: 'Full Menu', page: 'menu' },
              { label: 'Gallery', page: 'gallery' },
              { label: 'Visit Us', page: 'contact' },
            ].map(item => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className="px-6 py-2.5 rounded-full border-2 border-stone-200 text-stone-600 text-sm font-semibold hover:border-amber-400 hover:text-amber-700 hover:bg-amber-50 transition-all duration-300"
              >
                {item.label} →
              </button>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

// ─── Testimonials ────────────────────────────────────────────────────
export function Testimonials() {
  const testimonials = [
    { name: 'Sarah M.', role: 'Regular since 2020', text: 'Kettle & Co. is my second home. The lavender latte is pure magic, and the staff remembers my name — and my order!', rating: 5 },
    { name: 'James K.', role: 'Coffee Enthusiast', text: 'Finally, a cafe that takes single-origin seriously. The Ethiopian pour-over changed my perspective on coffee entirely.', rating: 5 },
    { name: 'Priya R.', role: 'Remote Worker', text: 'Best workspace cafe in the city. Great wifi, even better coffee, and the almond financier is absolutely addictive.', rating: 5 },
    { name: 'Marcus L.', role: 'Neighbourhood Local', text: 'I come for the cold brew and stay for the community. Weekend brunch here is an absolute must — bring the family.', rating: 5 },
  ]

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-10 right-10 text-[10rem] font-[var(--font-playfair)] font-bold text-stone-50/80 select-none pointer-events-none leading-none hidden md:block">
        ♥
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-12">
            <span className="sticker bg-rose-100 text-rose-600">Testimonials</span>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">
              Loved by <span className="text-gradient-warm">Thousands</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 0.1}>
              <motion.div
                className="bg-[#FAF9F6] rounded-2xl p-6 border border-stone-100 hover:shadow-lg transition-all duration-500 group h-full"
                whileHover={{ y: -5 }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <motion.span key={j} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: j * 0.1 }} className="text-amber-400 text-lg">★</motion.span>
                  ))}
                </div>
                <p className="text-stone-600 leading-relaxed text-sm mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 text-sm">{t.name}</p>
                    <p className="text-stone-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Reveal on Scroll helper ────────────────────────────────────────────
export function RevealOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
