import { useEffect, useRef } from 'react'
import { X, MessageCircle, Instagram } from 'lucide-react'
import { siteConfig, waLink } from '../config/siteConfig'

export default function PortfolioModal({ photo, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="photo-title" onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6">
      <div onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white md:grid md:grid-cols-2">
        <button ref={closeRef} onClick={onClose} aria-label="Tutup"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-white">
          <X size={22} />
        </button>
        <img src={photo.src} alt={photo.alt} className="h-80 w-full object-cover md:h-full md:min-h-[32rem]" />
        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-700">{photo.category}</p>
          <h3 id="photo-title" className="mt-3 font-display text-3xl font-semibold leading-tight text-rose-700">{photo.title}</h3>
          <div className="mt-3 h-0.5 w-16 bg-rose-700" />
          <p className="mt-5 leading-relaxed text-slate-600">{photo.desc}</p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Bagi Anda yang berlokasi di <strong className="text-slate-800">{siteConfig.serviceArea}</strong> bisa konsultasi dan booking
            sekarang. Layanan lainnya: Wedding, Engagement, Graduation, Prewedding, Photoshoot, dan acara lainnya.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <a href={waLink(`Halo Gita Makeup, saya tertarik dengan ${photo.title}. Apakah tanggalnya masih tersedia?`)}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-rose-700 px-5 font-medium text-rose-700 transition-colors hover:bg-rose-700 hover:text-white">
              <MessageCircle size={20} aria-hidden="true" /> Booking via WhatsApp
            </a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-rose-700 px-5 font-medium text-rose-700 transition-colors hover:bg-rose-700 hover:text-white">
              <Instagram size={20} aria-hidden="true" /> {siteConfig.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}