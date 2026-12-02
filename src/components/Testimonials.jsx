import { Star } from 'lucide-react'
import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section id="testimoni" className="bg-rose-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">Kind Words from Our Clients</h2>
        {/* Mobile: carousel scroll-snap sederhana. Desktop: tiga kartu sejajar. */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {testimonials.map((t) => (
            <li key={t.id} className="w-[85%] shrink-0 snap-center md:w-auto">
              <figure className="h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-rose-100">
                <div className="flex gap-1 text-amber-700" role="img" aria-label={`Rating ${t.rating} dari 5`}>
                  {Array.from({ length: t.rating }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <blockquote className="mt-4 leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-medium text-slate-800">{t.name}</span>
                  <span className="text-slate-500"> — {t.service}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
