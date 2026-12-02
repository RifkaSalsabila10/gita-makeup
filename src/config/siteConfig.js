// Satu-satunya tempat untuk mengganti info kontak & identitas.
export const siteConfig = {
  brand: 'Gita Makeup',
  whatsappNumber: '6283196604357', // format internasional tanpa + atau 0 di depan
  instagramUrl: 'https://www.instagram.com/gitamakeup___?rpxt=NGcxYWV4NmUxaTJx',
  instagramHandle: '@gitamakeup___',
  serviceArea: 'Pangkal Pinang / Sungailiat Bangka',
  consultationHours: 'Senin - Minggu, 01.00 - 21.00 WIB',
}

export const waLink = (message = 'Halo Gita Makeup, saya ingin bertanya tentang layanan makeup.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`