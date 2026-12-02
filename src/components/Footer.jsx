import { navItems } from '../data/content'
import { siteConfig } from '../config/siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-rose-100 bg-white px-5 py-10 pb-24 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.</p>
        </div>
        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => <li key={n.href}><a href={n.href} className="text-slate-600 hover:text-rose-700">{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
