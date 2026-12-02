import { MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { waLink } from './config/siteConfig'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp"
        className="fixed bottom-5 right-5 z-30 rounded-full bg-rose-700 p-4 text-white shadow-lg hover:bg-rose-800 md:hidden">
        <MessageCircle size={24} />
      </a>
    </>
  )
}
