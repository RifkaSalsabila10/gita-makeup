import { Check } from 'lucide-react'
import { services } from '../data/content'
import { waLink } from '../config/siteConfig'

export default function Services() {
  return (
    <section id="layanan" className="bg-rose-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center font-display text-3xl font-semibold sm:text-4xl">Find Your Perfect Makeup</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-500">Pilih paket sesuai acara Anda. Harga dapat berubah sesuai kebutuhan.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.id} className="flex flex-col rounded-2xl bg-white p-7 shadow-sm ring-1 ring-rose-100">
              <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-2xl font-bold text-amber-700">{s.price}</p>
              <p className="mt-3 text-slate-500">{s.desc}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check size={16} className="mt-0.5 shrink-0 text-rose-700" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
              <a href={waLink(`Halo Gita Makeup, saya ingin booking paket ${s.name}. Apakah tanggalnya masih tersedia?`)}
                target="_blank" rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-rose-700 font-medium text-white transition-colors hover:bg-rose-800">
                Booking Paket Ini
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
