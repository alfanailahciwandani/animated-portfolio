// Ganti semua teks di file ini dengan data kamu sendiri.
export const profile = {
  name: 'Alfa Nailah Ciwandani',
  email: 'alfanailahciwandani@gmail.com',
  // Isi dengan format 628xxxxxxxxxx untuk memunculkan tombol WhatsApp.
  whatsapp: '',
}

export const services = [
  { title: 'Landing page', text: 'Satu halaman yang fokus mengubah pengunjung jadi calon pembeli.' },
  { title: 'Website bisnis', text: 'Profil usaha yang rapi, cepat, dan nyaman dibuka dari HP.' },
  { title: 'Aplikasi web', text: 'Dashboard dan sistem sederhana sesuai alur kerja timmu.' },
]

// Desain konsep, bukan proyek klien. Ganti dengan karya asli kalau sudah ada.
export const projects = [
  { id: 'kopi', title: 'Toko kopi', tag: 'Landing page', text: 'Menu dan tombol pesan langsung terlihat di layar pertama.' },
  { id: 'klinik', title: 'Klinik gigi', tag: 'Website bisnis', text: 'Jadwal dokter dan pendaftaran dalam satu halaman.' },
  { id: 'kasir', title: 'Kasir UMKM', tag: 'Aplikasi web', text: 'Pesanan di kiri, total bayar di kanan, tanpa pindah layar.' },
] as const

export const steps = [
  { title: 'Ngobrol', text: 'Kita bahas tujuan, target pengunjung, dan anggaran.' },
  { title: 'Desain', text: 'Kamu lihat rancangan dulu sebelum satu baris kode ditulis.' },
  { title: 'Bangun', text: 'Progres bisa kamu cek lewat link preview.' },
  { title: 'Rilis', text: 'Website online, lalu aku bantu selama masa perbaikan.' },
]
