import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, } from '../data/content'
import { siteConfig } from '../config/siteConfig'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors ${scrolled || open ? 'bg-white/95 shadow-sm backdrop-blur' : 'bg-neutral-50/80 backdrop-blur'}`}>
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5" aria-label="Navigasi utama">
        <a href="#home" aria-label={`${siteConfig.brand} - Home`}><img src="/images/logo-transparent.png" alt={siteConfig.brand} className="h-14 w-auto" /></a>
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-rose-700">{n.label}</a>
            </li>
          ))}
        </ul>
        <button
          className="rounded-full p-2 text-slate-800 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-rose-100 bg-white px-5 pb-4 md:hidden">
          {navItems.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-slate-700 hover:text-rose-700">{n.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
