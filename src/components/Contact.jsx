import { Instagram, MapPin, Clock, MessageCircle } from 'lucide-react'
import { siteConfig, waLink } from '../config/siteConfig'

export default function Contact() {
  return (
    <section id="kontak" className="mx-auto max-w-4xl px-5 py-20 text-center">
      <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">Let's Make Your Day Beautiful.</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
        Ceritakan acara dan konsep yang Anda inginkan. Kami siap membantu memilih look yang paling cocok.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 text-slate-700 sm:flex-row sm:gap-8">
        <p className="flex items-center gap-2"><MapPin size={18} className="text-rose-700" aria-hidden="true" /> Area layanan: {siteConfig.serviceArea}</p>
        <p className="flex items-center gap-2"><Clock size={18} className="text-rose-700" aria-hidden="true" /> {siteConfig.consultationHours}</p>
      </div>
      <a href={waLink('Halo Gita Makeup, saya ingin booking appointment.')} target="_blank" rel="noopener noreferrer"
        className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full bg-rose-700 px-10 text-lg font-medium text-white shadow-md transition-colors hover:bg-rose-800">
        Book Your Appointment
      </a>
      <div className="mt-8 flex justify-center gap-4">
        <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram Gita Makeup"
          className="rounded-full bg-white p-3 text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50"><Instagram size={22} /></a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Gita Makeup"
          className="rounded-full bg-white p-3 text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50"><MessageCircle size={22} /></a>
      </div>
    </section>
  )
}
