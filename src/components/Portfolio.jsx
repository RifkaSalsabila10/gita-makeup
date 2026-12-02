import { useState } from 'react'
import { categories, photos } from '../data/content'
import PortfolioModal from './PortfolioModal'

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)
  const list = active === 'All' ? photos : photos.filter((p) => p.category === active)

  return (
    <section id="portofolio" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">Beauty in Every Detail</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter kategori">
        {categories.map((c) => (
          <button key={c} onClick={() => setActive(c)} aria-pressed={active === c}
            className={`min-h-10 rounded-full px-5 text-sm font-medium transition-colors ${active === c ? 'bg-rose-700 text-white' : 'bg-white text-slate-600 ring-1 ring-rose-200 hover:bg-rose-50'}`}>
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mt-12 text-center text-slate-500">Belum ada foto untuk kategori ini.</p>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.id}>
              <button onClick={() => setSelected(p)} aria-label={`Perbesar foto: ${p.alt}`}
                className="group block w-full overflow-hidden rounded-2xl shadow-sm">
                <img src={p.src} alt={p.alt} loading={i < 4 ? 'eager' : 'lazy'}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {selected && <PortfolioModal photo={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
