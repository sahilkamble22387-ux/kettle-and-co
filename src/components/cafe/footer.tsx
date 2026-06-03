'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { KettleLogoMark } from './logo'

type Page = 'home' | 'about' | 'menu' | 'gallery' | 'contact'

export function Footer({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <footer className="bg-[#1C1917] text-stone-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <KettleLogoMark size={36} className="text-amber-400" />
              <span className="font-[var(--font-playfair)] text-xl font-bold text-amber-100">
                Kettle & Co.
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Where every cup tells a story. Handcrafted coffee and artisan pastries since 2019.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-amber-100 mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: 'Home', page: 'home' as Page },
                { label: 'Our Story', page: 'about' as Page },
                { label: 'Menu', page: 'menu' as Page },
                { label: 'Gallery', page: 'gallery' as Page },
                { label: 'Contact', page: 'contact' as Page },
              ].map(link => (
                <button
                  key={link.page}
                  onClick={() => { onNavigate(link.page); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  className="block text-sm hover:text-amber-400 transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-amber-100 mb-4 text-sm tracking-wider uppercase">Hours</h4>
            <div className="space-y-2 text-sm">
              <p>Mon – Fri: 7AM – 8PM</p>
              <p>Saturday: 8AM – 9PM</p>
              <p>Sunday: 8AM – 6PM</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-amber-100 mb-4 text-sm tracking-wider uppercase">Stay Updated</h4>
            <p className="text-sm mb-3">Get the latest on seasonal specials and events.</p>
            <div className="flex gap-2">
              <Input
                placeholder="your@email.com"
                className="bg-stone-800 border-stone-700 text-stone-200 placeholder:text-stone-500 focus:border-amber-500 text-sm"
              />
              <Button className="bg-amber-700 hover:bg-amber-600 text-amber-50 shrink-0 px-4">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500">
            © 2024 Kettle & Co. Cafe. All rights reserved.
          </p>
          <p className="text-xs text-stone-500">
            Crafted with ☕ and ❤️
          </p>
        </div>
      </div>
    </footer>
  )
}
