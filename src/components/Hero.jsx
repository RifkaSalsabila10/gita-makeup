import { MessageCircle } from 'lucide-react'
import { waLink } from '../config/siteConfig'

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:pt-32 lg:gap-16">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-700">Freelance Makeup Artist</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-slate-800 sm:text-5xl lg:text-6xl">
          Your Beauty, Your Special Moment.
        </h1>
        <div className="mt-6 h-px w-20 bg-pink-300" />
        <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-500">
          Makeup elegan yang menonjolkan kecantikan alami Anda di setiap momen istimewa.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waLink()} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rose-700 px-7 font-medium text-white transition-colors hover:bg-rose-800">
            <MessageCircle size={20} aria-hidden="true" /> Booking via WhatsApp
          </a>
          <a href="#portofolio"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-rose-700 px-7 font-medium text-rose-700 transition-colors hover:bg-rose-50">
            Lihat Portofolio
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm md:max-w-none">
        <div className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border border-pink-300" aria-hidden="true" />
        <img src="/images/behind-the-scenes.jpg" alt="Gita sedang merias pengantin adat dengan mahkota emas"
          className="relative aspect-[3/4] w-full rounded-3xl object-cover shadow-lg" fetchPriority="high" />
      </div>
    </section>
  )
}
