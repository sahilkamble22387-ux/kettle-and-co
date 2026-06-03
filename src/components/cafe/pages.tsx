'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Coffee, MapPin, Clock, Phone, Mail, Instagram, Star, Leaf, Award, ChefHat, ArrowRight, Quote, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { RevealOnScroll } from './scroll-hero'

// ─── Marquee Banner ────────────────────────────────────────────────
export function MarqueeBanner() {
  const items = ['✦ Single Origin Beans', '✦ Organic Pastries', '✦ Oat Milk Lattes', '✦ Cold Brew on Tap', '✦ Wifi & Workspace', '✦ Weekend Brunch', '✦ Seasonal Specials', '✦ Local Artisans']
  return (
    <div className="bg-amber-700 py-3 overflow-hidden">
      <div className="marquee-animation whitespace-nowrap flex">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-amber-100 text-sm font-medium tracking-wider mx-8 inline-block">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// ─── HOME PAGE ────────────────────────────────────────────────────────
export function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <>
      {/* Hero is rendered by the parent - this is content below hero */}
      <FeatureHighlights onNavigate={onNavigate} />
      <SignatureShowcase onNavigate={onNavigate} />
      <BrewMethods />
      <TestimonialsSection />
      <CTABanner onNavigate={onNavigate} />
    </>
  )
}

function SignatureShowcase({ onNavigate }: { onNavigate: (page: string) => void }) {
  const signatures = [
    { name: 'Lavender Honey Latte', desc: 'Floral lavender infusion combined with raw local honey, double espresso, and creamy oat milk.', price: '$7.00', img: '/kettle-and-co/menu-cappuccino.png', badge: 'Seasonal Special' },
    { name: 'Artisan Butter Croissant', desc: 'Flaky, golden-brown puff pastry baked fresh daily with cultured French butter.', price: '$4.00', img: '/kettle-and-co/menu-croissant.png', badge: 'Fresh Baked' },
    { name: 'Ceremonial Matcha', desc: 'Premium grade Japanese matcha whisked with organic house-made almond milk.', price: '$6.50', img: '/kettle-and-co/menu-matcha.png', badge: 'Staff Favorite' }
  ]

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <span className="sticker bg-amber-100 text-amber-700">Signature Crafts</span>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">
              Our Curated <span className="text-gradient-warm">Favorites</span>
            </h2>
            <p className="text-stone-500 mt-4 max-w-lg mx-auto">
              Handcrafted specialties designed to elevate your daily coffee ritual.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-8">
          {signatures.map((item, i) => (
            <RevealOnScroll key={item.name} delay={i * 0.15}>
              <motion.div
                className="group bg-[#FAF9F6] rounded-3xl border border-stone-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
                whileHover={{ y: -8 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute top-4 right-4 sticker bg-amber-800 text-amber-50 text-[10px] py-1 px-3">
                    {item.badge}
                  </span>
                </div>
                <div className="p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="font-[var(--font-playfair)] text-xl font-bold text-stone-900">{item.name}</h3>
                      <span className="text-amber-800 font-bold text-xl">{item.price}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => onNavigate('menu')}
                    className="w-full py-3 bg-white hover:bg-amber-50 border border-stone-200 hover:border-amber-500 text-stone-700 hover:text-amber-800 text-sm font-semibold rounded-full transition-all duration-300 shadow-sm"
                  >
                    View Full Menu
                  </button>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

function BrewMethods() {
  const methods = [
    { name: 'Espresso Extraction', desc: 'Water forced at 9 bars of pressure through finely ground beans yields a rich, concentrated shot topped with golden crema.', icon: Coffee, time: '25-30 Sec', temp: '93°C' },
    { name: 'Hand Pour Over', desc: 'Slow, precise circular pouring over a paper filter highlights the delicate floral, fruity, and highly complex notes of single-origin beans.', icon: Leaf, time: '3-4 Min', temp: '92°C' },
    { name: 'Cold Drip Infusion', desc: 'Slow ice-water extraction drop-by-drop over 18 hours produces an incredibly smooth, low-acid brew with naturally sweet chocolate undertones.', icon: Clock, time: '18 Hours', temp: '4°C' }
  ]

  return (
    <section className="py-20 md:py-28 bg-[#FAF9F6] relative overflow-hidden">
      <div className="absolute top-1/2 left-10 text-[12rem] font-[var(--font-playfair)] font-bold text-stone-100/5 select-none pointer-events-none leading-none hidden xl:block">
        Brew
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <span className="sticker bg-emerald-100 text-emerald-700">The Ritual</span>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">
              The Art of the <span className="text-gradient-warm">Brew</span>
            </h2>
            <p className="text-stone-500 mt-4 max-w-lg mx-auto">
              How we extract pure magic from every single origin bean.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-3 gap-8">
          {methods.map((method, i) => (
            <RevealOnScroll key={method.name} delay={i * 0.15}>
              <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full group">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <method.icon className="text-amber-700" size={26} />
                  </div>
                  <h3 className="font-[var(--font-playfair)] text-xl font-bold text-stone-900 mb-4">{method.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-8">{method.desc}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-stone-100">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold block">Target Temp</span>
                    <span className="text-sm font-bold text-stone-800">{method.temp}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold block">Brew Time</span>
                    <span className="text-sm font-bold text-stone-800">{method.time}</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureHighlights({ onNavigate }: { onNavigate: (page: string) => void }) {
  const features = [
    { icon: Coffee, title: 'Single Origin', desc: 'Ethically sourced beans from the world\'s finest growing regions', sticker: '★ Top Rated', stickerColor: 'bg-amber-500 text-stone-900' },
    { icon: Leaf, title: '100% Organic', desc: 'Every ingredient certified organic, every cup crafted with care', sticker: '✦ Certified', stickerColor: 'bg-emerald-500 text-white' },
    { icon: Award, title: 'Award Winning', desc: 'Recognized by the National Coffee Association for excellence', sticker: '♡ Loved', stickerColor: 'bg-rose-400 text-white' },
  ]

  return (
    <section className="py-20 md:py-28 bg-[#FAF9F6] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 text-8xl md:text-[12rem] font-[var(--font-playfair)] font-bold text-stone-100/50 select-none pointer-events-none leading-none">
        K&Co
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-14">
            <span className="sticker bg-amber-100 text-amber-700">Why Kettle & Co.</span>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">
              More Than Just <span className="text-gradient-warm">Coffee</span>
            </h2>
            <p className="text-stone-500 mt-4 max-w-lg mx-auto">
              We&apos;re on a mission to redefine what a neighborhood cafe can be — one cup, one conversation, one community at a time.
            </p>
          </div>
        </RevealOnScroll>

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

function TestimonialsSection() {
  const testimonials = [
    { name: 'Sarah M.', role: 'Regular since 2020', text: 'Kettle & Co. is my second home. The lavender latte is pure magic, and the staff remembers my name — and my order!', rating: 5 },
    { name: 'James K.', role: 'Coffee Enthusiast', text: 'Finally, a cafe that takes single-origin seriously. The Ethiopian pour-over changed my perspective on coffee.', rating: 5 },
    { name: 'Priya R.', role: 'Remote Worker', text: 'Best workspace cafe in the city. Great wifi, even better coffee, and the almond financier is absolutely addictive.', rating: 5 },
    { name: 'Marcus L.', role: 'Neighbourhood Local', text: 'I come for the cold brew and stay for the community. Weekend brunch here is an absolute must!', rating: 5 },
  ]

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <motion.div className="bg-[#FAF9F6] rounded-2xl p-6 border border-stone-100 hover:shadow-lg transition-all duration-500 group h-full" whileHover={{ y: -5 }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-amber-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-stone-600 leading-relaxed text-sm mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm">{t.name[0]}</div>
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

function CTABanner({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <section className="py-16 md:py-24 bg-[#1C1917] text-amber-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2l2 3.5-2 3z\' fill=\'%23fff\'/%3E%3C/svg%3E")' }} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <RevealOnScroll>
          <span className="sticker bg-amber-500/20 text-amber-300 border border-amber-500/30">Come Say Hi</span>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold mt-6 mb-4">
            Ready for Your Next <span className="text-gradient-warm">Great Cup</span>?
          </h2>
          <p className="text-stone-400 max-w-lg mx-auto mb-8">
            Whether it&apos;s your morning espresso or a weekend brunch, we&apos;re here with a warm cup and a warmer welcome.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('menu')}
              className="px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-amber-50 font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-amber-700/30 flex items-center gap-2"
            >
              View Our Menu <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 border-2 border-amber-200/30 text-amber-200 hover:bg-amber-200/10 font-semibold rounded-full transition-all duration-300"
            >
              Reserve a Table
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

// ─── ABOUT PAGE ────────────────────────────────────────────────────────
export function AboutPage() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <>
      {/* Hero banner */}
      <section className="relative py-28 md:py-40 bg-[#1C1917] text-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/kettle-and-co/coffee-beans.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/80 to-[#1C1917] " />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <span className="sticker bg-amber-500/20 text-amber-300 border border-amber-500/30">Our Story</span>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-6xl font-bold mt-6">
              Crafted with <span className="text-gradient-warm">Passion</span>
            </h1>
            <p className="text-stone-400 mt-4 max-w-xl mx-auto text-lg">
              Born from a love for exceptional coffee and genuine community.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Story content */}
      <section ref={ref} className="py-20 md:py-28 bg-[#FAF9F6] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <RevealOnScroll>
              <div className="relative">
                <motion.div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ y: imgY }}>
                  <img src="/kettle-and-co/about-img.png" alt="Barista pouring latte art" className="w-full h-[400px] md:h-[520px] object-cover" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 sticker bg-amber-500 text-stone-900 text-xs md:text-sm shadow-lg"
                  initial={{ scale: 0, rotate: -20 }}
                  whileInView={{ scale: 1, rotate: -6 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  Since 2019 ☕
                </motion.div>
                <motion.div
                  className="absolute -top-4 -left-4 md:-top-6 md:-left-6 bg-white rounded-2xl p-4 shadow-xl"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring' }}
                >
                  <p className="text-3xl font-bold text-amber-700 font-[var(--font-playfair)]">5+</p>
                  <p className="text-xs text-stone-500 font-medium">Years of Craft</p>
                </motion.div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div>
                <span className="sticker bg-emerald-100 text-emerald-700 mb-4 inline-flex">The Beginning</span>
                <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl font-bold text-stone-900 leading-tight mt-4">
                  From a Tiny Corner Spot to Your <span className="text-gradient-warm">Neighborhood Living Room</span>
                </h2>
                <div className="section-divider mt-6 mb-6" />
                <p className="text-stone-600 leading-relaxed">
                  Born from a love for exceptional coffee and genuine community, Kettle & Co. started as a tiny corner spot with just one espresso machine and a dream. Today, we&apos;re the neighborhood&apos;s living room — a place where the aroma of freshly roasted beans meets the warmth of familiar faces.
                </p>
                <p className="text-stone-600 leading-relaxed mt-4">
                  Every bean is ethically sourced, every pastry baked in-house, and every cup poured with intention. We believe that the best conversations happen over great coffee, and we&apos;re here to make every sip count.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { number: '15K+', label: 'Happy Customers' },
                    { number: '50+', label: 'Coffee Blends' },
                    { number: '4.9', label: 'Avg. Rating' },
                  ].map(stat => (
                    <div key={stat.label} className="text-center p-3 rounded-xl bg-white shadow-sm border border-stone-100">
                      <p className="text-2xl md:text-3xl font-bold text-amber-700 font-[var(--font-playfair)]">{stat.number}</p>
                      <p className="text-xs md:text-sm text-stone-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center mb-14">
              <span className="sticker bg-emerald-100 text-emerald-700">Our Values</span>
              <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl font-bold text-stone-900 mt-4">What We Stand For</h2>
            </div>
          </RevealOnScroll>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: 'Sustainability', desc: 'From compostable cups to zero-waste kitchens, every choice we make considers our planet. Our beans are shade-grown, our packaging is compostable, and our food waste fuels local compost programs.' },
              { icon: Heart, title: 'Community', desc: 'We donate 5% of all profits to local community programs and coffee farmer cooperatives. Our space is free for community meetings, art shows, and local events.' },
              { icon: Award, title: 'Craft', desc: 'Our baristas undergo 200+ hours of training. We roast in small batches weekly. Every drink is a small act of devotion to the craft of coffee making.' },
            ].map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 0.15}>
                <div className="p-8 rounded-2xl bg-[#FAF9F6] border border-stone-100 hover:shadow-xl transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-5">
                    <v.icon className="text-amber-700" size={22} />
                  </div>
                  <h3 className="font-[var(--font-playfair)] text-xl font-bold text-stone-900 mb-3">{v.title}</h3>
                  <p className="text-stone-500 leading-relaxed text-sm">{v.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 md:py-24 bg-[#1C1917] text-amber-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <Quote className="text-amber-500/40 mx-auto mb-6" size={48} />
            <blockquote className="font-[var(--font-playfair)] text-2xl md:text-4xl italic text-amber-200/80 leading-relaxed">
              &ldquo;Coffee is a language in itself — and we speak it fluently.&rdquo;
            </blockquote>
            <p className="text-stone-500 mt-6 text-sm tracking-wider uppercase">— Jackie Chen, Founder</p>
          </RevealOnScroll>
        </div>
      </section>
    </>
  )
}

// ─── MENU PAGE ────────────────────────────────────────────────────────
export function MenuPage() {
  const [activeTab, setActiveTab] = useState('coffee')
  const tabs = [
    { id: 'coffee', label: 'Coffee', icon: Coffee },
    { id: 'pastries', label: 'Pastries', icon: ChefHat },
    { id: 'specials', label: 'Specials', icon: Leaf },
  ]

  const menuItems = {
    coffee: [
      { name: 'Signature Espresso', desc: 'Bold, rich, and complex — our house blend from Ethiopian & Colombian beans', price: '$4.50', img: '/kettle-and-co/menu-cappuccino.png', badge: 'Bestseller' },
      { name: 'Oat Milk Latte', desc: 'Creamy oat milk meets our smooth espresso — the crowd favorite', price: '$6.00', img: '/kettle-and-co/menu-matcha.png', badge: 'Popular' },
      { name: 'Cold Brew', desc: 'Steeped for 20 hours, smooth as silk with chocolate undertones', price: '$5.50', img: '/kettle-and-co/menu-cappuccino.png', badge: '' },
      { name: 'Matcha Ceremony', desc: 'Ceremonial grade matcha, whisked to perfection with steamed oat milk', price: '$6.50', img: '/kettle-and-co/menu-matcha.png', badge: 'New' },
      { name: 'Americano', desc: 'Double shot espresso with hot water — simple, bold, and satisfying', price: '$3.50', img: '/kettle-and-co/menu-cappuccino.png', badge: '' },
      { name: 'Cappuccino', desc: 'Equal parts espresso, steamed milk, and velvety foam — Italian classic', price: '$5.00', img: '/kettle-and-co/menu-cappuccino.png', badge: 'Classic' },
      { name: 'Pour Over', desc: 'Hand-poured single origin, brewed to order for maximum flavor', price: '$6.00', img: '/kettle-and-co/menu-cappuccino.png', badge: '' },
      { name: 'Mocha', desc: 'Rich dark chocolate melted into espresso with steamed milk and cream', price: '$6.50', img: '/kettle-and-co/menu-matcha.png', badge: '' },
    ],
    pastries: [
      { name: 'Butter Croissant', desc: 'Flaky, golden, and impossibly buttery — baked fresh every morning', price: '$4.00', img: '/kettle-and-co/menu-croissant.png', badge: 'Fresh Daily' },
      { name: 'Cinnamon Roll', desc: 'Soft, gooey, with a cream cheese glaze that melts in your mouth', price: '$5.00', img: '/kettle-and-co/menu-croissant.png', badge: '' },
      { name: 'Almond Financier', desc: 'French-inspired almond cake, perfectly moist with a delicate crust', price: '$4.50', img: '/kettle-and-co/menu-croissant.png', badge: "Chef's Pick" },
      { name: 'Sourdough Toast', desc: 'House-baked sourdough with cultured butter & seasonal jam', price: '$3.50', img: '/kettle-and-co/menu-croissant.png', badge: '' },
      { name: 'Banana Bread', desc: 'Moist and warmly spiced, with walnuts and a caramelized top', price: '$4.00', img: '/kettle-and-co/menu-croissant.png', badge: '' },
      { name: 'Pain au Chocolat', desc: 'Two bars of dark chocolate wrapped in buttery puff pastry', price: '$4.50', img: '/kettle-and-co/menu-croissant.png', badge: 'Popular' },
    ],
    specials: [
      { name: 'Lavender Honey Latte', desc: 'Floral lavender syrup + raw honey + espresso — spring in a cup', price: '$7.00', img: '/kettle-and-co/menu-cappuccino.png', badge: 'Seasonal' },
      { name: 'Turmeric Golden Milk', desc: 'Warming spices, turmeric, ginger, and cashew milk — pure comfort', price: '$6.50', img: '/kettle-and-co/menu-matcha.png', badge: 'Wellness' },
      { name: 'Maple Pecan Mocha', desc: 'Real maple + candied pecans + dark chocolate + espresso = bliss', price: '$7.50', img: '/kettle-and-co/menu-cappuccino.png', badge: 'Limited' },
      { name: 'Rose Cardamom Latte', desc: 'Delicate rose water + cardamom + steamed milk — exotic & dreamy', price: '$7.00', img: '/kettle-and-co/menu-matcha.png', badge: 'New' },
    ],
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-[#1C1917] text-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/kettle-and-co/gallery-1.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/70 to-[#1C1917]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <span className="sticker bg-amber-500/20 text-amber-300 border border-amber-500/30">Our Menu</span>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-6xl font-bold mt-6">
              Crafted with <span className="text-gradient-warm">Care</span>
            </h1>
            <p className="text-stone-400 mt-4 max-w-xl mx-auto text-lg">
              Every item on our menu is made with the finest ingredients, sourced locally and prepared with love.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Menu content */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute top-20 left-10 text-[10rem] font-[var(--font-playfair)] font-bold text-stone-50/80 select-none pointer-events-none hidden md:block">
          Menu
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Tabs */}
          <div className="flex justify-center gap-2 md:gap-4 mb-12">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-amber-700 text-amber-50 shadow-lg shadow-amber-700/20'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {menuItems[activeTab as keyof typeof menuItems].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group bg-white rounded-2xl border border-stone-100 overflow-hidden hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  {item.badge && (
                    <span className="absolute top-3 right-3 sticker bg-amber-500 text-stone-900 text-[10px] py-1 px-2">{item.badge}</span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-[var(--font-playfair)] text-lg font-bold text-stone-900">{item.name}</h3>
                    <span className="text-amber-700 font-bold text-lg whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-stone-500 text-sm mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}

// ─── GALLERY PAGE ────────────────────────────────────────────────────────
export function GalleryPage() {
  const images = [
    { src: '/kettle-and-co/hero-bg.png', alt: 'Cafe Interior', span: 'md:col-span-2 md:row-span-2', aspect: 'aspect-square md:aspect-auto' },
    { src: '/kettle-and-co/about-img.png', alt: 'Latte Art', span: '', aspect: 'aspect-square' },
    { src: '/kettle-and-co/gallery-1.png', alt: 'Artisan Pastries', span: 'md:col-span-2', aspect: 'aspect-video' },
    { src: '/kettle-and-co/gallery-2.png', alt: 'Vintage Espresso Machine', span: '', aspect: 'aspect-square' },
    { src: '/kettle-and-co/gallery-3.png', alt: 'Cozy Reading Corner', span: '', aspect: 'aspect-square' },
    { src: '/kettle-and-co/cafe-interior-wide.png', alt: 'Main Dining Area', span: 'md:col-span-2', aspect: 'aspect-video' },
    { src: '/kettle-and-co/barista-portrait.png', alt: 'Our Barista', span: '', aspect: 'aspect-square' },
    { src: '/kettle-and-co/coffee-beans.png', alt: 'Fresh Roasted Beans', span: '', aspect: 'aspect-square' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-[#1C1917] text-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/kettle-and-co/gallery-3.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/70 to-[#1C1917]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <span className="sticker bg-orange-500/20 text-orange-300 border border-orange-500/30">Gallery</span>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-6xl font-bold mt-6">
              A Glimpse <span className="text-gradient-warm">Inside</span>
            </h1>
            <p className="text-stone-400 mt-4 max-w-xl mx-auto text-lg">
              Step inside our world — warm corners, steaming cups, and the little moments that make Kettle & Co. special.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-16 md:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {images.map((img, i) => (
              <RevealOnScroll key={i} delay={i * 0.08}>
                <motion.div
                  className={`relative rounded-2xl overflow-hidden group ${img.span}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`${img.aspect} md:h-auto md:min-h-[200px]`}>
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p className="absolute bottom-4 left-4 text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {img.alt}
                  </p>
                </motion.div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────
export function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    toast({
      title: 'Message Sent! 🎉',
      description: 'Thanks for reaching out! We\'ll get back to you soon.',
      duration: 4000,
    })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-[#1C1917] text-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/kettle-and-co/cafe-interior-wide.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/60 to-[#1C1917]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <RevealOnScroll>
            <span className="sticker bg-amber-500/20 text-amber-300 border border-amber-500/30">Get in Touch</span>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-6xl font-bold mt-6">
              Visit Us or <span className="text-gradient-warm">Say Hello</span>
            </h1>
            <p className="text-stone-400 mt-4 max-w-xl mx-auto text-lg">
              We&apos;d love to hear from you. Drop by or send us a message!
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 md:py-24 bg-[#FAF9F6] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <RevealOnScroll>
              <div className="space-y-8">
                <div>
                  <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-stone-900 mb-4">We&apos;d love to hear from you</h3>
                  <p className="text-stone-600 leading-relaxed">
                    Whether you want to reserve a table, host an event, or just chat about coffee — we&apos;re all ears.
                  </p>
                </div>
                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: '42 Brew Lane, Portland, OR 97201', color: 'amber' },
                    { icon: Clock, label: 'Mon–Fri: 7AM–8PM | Sat–Sun: 8AM–9PM', color: 'emerald' },
                    { icon: Phone, label: '(503) 555-BREW', color: 'amber' },
                    { icon: Mail, label: 'hello@kettleandco.cafe', color: 'emerald' },
                  ].map(item => (
                    <motion.div key={item.label} className="flex items-start gap-4 group" whileHover={{ x: 5 }}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color === 'amber' ? 'bg-amber-100' : 'bg-emerald-100'}`}>
                        <item.icon size={18} className={item.color === 'amber' ? 'text-amber-700' : 'text-emerald-700'} />
                      </div>
                      <p className="text-stone-600 text-sm md:text-base pt-2">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <span className="text-sm text-stone-500 font-medium">Follow us:</span>
                  {['Instagram', 'Twitter', 'Facebook'].map(social => (
                    <motion.a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-amber-100 hover:text-amber-700 transition-colors duration-300"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Instagram size={16} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Form */}
            <RevealOnScroll delay={0.2}>
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Your Name</label>
                    <Input value={formState.name} onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))} placeholder="John Doe" className="border-stone-200 focus:border-amber-400 focus:ring-amber-400/20" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Email Address</label>
                    <Input type="email" value={formState.email} onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))} placeholder="john@example.com" className="border-stone-200 focus:border-amber-400 focus:ring-amber-400/20" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Message</label>
                    <Textarea value={formState.message} onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))} placeholder="Tell us what's on your mind..." rows={5} className="border-stone-200 focus:border-amber-400 focus:ring-amber-400/20 resize-none" required />
                  </div>
                  <Button type="submit" className="w-full bg-amber-700 hover:bg-amber-800 text-amber-50 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber-700/20">
                    {submitted ? '✓ Sent!' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}
