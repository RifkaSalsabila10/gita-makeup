export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

export const services = [
  {
    id: 'wedding',
    name: 'Wedding Makeup',
    price: 'Rp1.500.000',
    desc: 'Makeup pengantin yang tahan lama dan tetap natural di depan kamera.',
    features: ['Konsultasi look', 'Makeup pengantin', 'Hijab/hairdo styling', 'Bulu mata & touch-up kit'],
  },
  {
    id: 'graduation',
    name: 'Graduation Makeup',
    price: 'Rp350.000',
    desc: 'Tampil segar dan percaya diri di hari wisuda.',
    features: ['Makeup wisuda', 'Hijab/hairdo styling', 'Bulu mata', 'Touch-up ringan'],
  },
  {
    id: 'prewedding',
    name: 'Prewedding Makeup',
    price: 'Rp350.000',
    desc: 'Makeup untuk sesi foto prewedding, cocok indoor maupun outdoor.',
    features: ['Makeup foto', 'Styling rambut/hijab', 'Konsultasi konsep'],
  },
]

export const categories = ['All', 'Wedding', 'Engagement', 'Graduation', 'Prewedding', 'Photoshoot', 'Birthday Party']

// Foto portofolio. Ganti/tambah file di public/images/ lalu tambahkan objek baru di sini.
// title + desc tampil di jendela detail saat foto diklik.
export const photos = [
  {
    id: 1, src: '/images/wedding-minang.jpg', category: 'Wedding',
    alt: 'Pengantin tanpa hijab dengan mahkota emas tinggi dan kebaya marun bertabur kristal',
    title: 'Makeup Wedding Adat',
    desc: 'Ingin tampil anggun dan menawan di hari pernikahan? Gita Makeup menyediakan layanan makeup pengantin adat lengkap dengan hairdo dan pemasangan mahkota. Hasil makeup tahan lama dan tetap natural di depan kamera.',
  },
  {
    id: 2, src: '/images/wedding-akad.jpg', category: 'Wedding',
    alt: 'Makeup pengantin dengan veil renda dan busana putih',
    title: 'Makeup Wedding Akad',
    desc: 'Tampil suci dan elegan saat akad nikah. Gita Makeup menyediakan makeup pengantin dengan sentuhan lembut yang cocok untuk busana putih dan veil renda, lengkap dengan styling hijab.',
  },
  {
    id: 3, src: '/images/party.jpg', category: 'Engagement',
    alt: 'Makeup engagement dengan hijab plum dan dekorasi bunga',
    title: 'Makeup Engagement',
    desc: 'Ingin tampil cantik dan menawan saat acara Engagement / Lamaran / Pertunangan? Gita Makeup menyediakan layanan makeup engagement lengkap dengan styling hijab atau hairdo.',
  },
  {
    id: 4, src: '/images/graduation.jpg', category: 'Graduation',
    alt: 'Makeup wisuda dengan toga dan hijab cokelat',
    title: 'Makeup Graduation',
    desc: 'Hari wisuda adalah momen yang pantas diabadikan dengan tampilan terbaik. Gita Makeup menyediakan makeup wisuda yang segar, awet seharian, dan tetap rapi saat memakai toga.',
  },
  {
    id: 5, src: '/images/wedding-navy.jpg', category: 'Prewedding',
    alt: 'Makeup prewedding dengan hijab navy dan mahkota emas',
    title: 'Makeup Prewedding',
    desc: 'Siap untuk sesi foto prewedding? Gita Makeup menyediakan makeup yang kuat di kamera, cocok untuk indoor maupun outdoor, lengkap dengan konsultasi konsep look.',
  },
  {
    id: 6, src: '/images/wedding-maroon.jpg', category: 'Photoshoot',
    alt: 'Makeup photoshoot dengan hijab merah marun dan siger emas',
    title: 'Makeup Photoshoot',
    desc: 'Butuh tampilan istimewa untuk sesi photoshoot? Gita Makeup menyediakan makeup glam yang detail dan tegas di depan kamera, dengan styling hijab sesuai konsep foto Anda.',
  },
  {
    id: 7, src: '/images/prewedding.jpg', category: 'Birthday Party',
    alt: 'Makeup birthday party tanpa hijab dengan rambut curly dan nuansa soft pink',
    title: 'Makeup Birthday Party',
    desc: 'Rayakan ulang tahun dengan tampilan yang fresh dan manis. Gita Makeup menyediakan makeup birthday party dengan nuansa soft pink dan hairdo sesuai tema acara Anda.',
  },
]

// CATATAN: testimoni di bawah hanya CONTOH. Ganti dengan ulasan klien asli sebelum dipublikasikan.
export const testimonials = [
  { id: 1, name: 'Aulia R.', service: 'Wedding Makeup', rating: 5, quote: 'Makeup-nya awet dari akad sampai resepsi dan hasilnya natural. Sangat puas!' },
  { id: 2, name: 'Nadia S.', service: 'Graduation Makeup', rating: 5, quote: 'Datang tepat waktu, ramah, dan hasil makeup-nya cocok sama toga dan hijab saya.' },
  { id: 3, name: 'Rina A.', service: 'Prewedding Makeup', rating: 5, quote: 'Hasil foto prewedding kami cantik sekali. Makeup tidak luntur walau outdoor.' },
]