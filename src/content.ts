// Semua teks dan data website ada di sini.
export const profile = {
  name: 'Alfa Nailah Ciwandani',
  shortName: 'Alfa Nailah',
  email: 'alfanailahciwandani@gmail.com',
  // Isi dengan format 628xxxxxxxxxx untuk memunculkan tombol WhatsApp.
  whatsapp: '',
}

export type Project = {
  id: string
  name: string
  category: string
  url: string
  summary: string
  /** Warna panggung: gelap, supaya teks putih terbaca. */
  stage: string
  /** Warna aksen untuk tombol di atas warna panggung. */
  accent: string
  /** Tinggi gambar halaman penuh, lebarnya selalu 1120. */
  pageHeight: number
  need: { title: string; text: string; image: string; alt: string }
  facts: { label: string; value: string }[]
  features: { title: string; text: string; image: string; alt: string }[]
}

// Tambah website baru: isi satu objek di sini, lalu simpan gambarnya di public/karya/.
export const projects: Project[] = [
  {
    id: 'senara',
    name: 'Senara Dental',
    category: 'Klinik gigi',
    url: 'https://senara-dental.pages.dev',
    summary: 'Website klinik gigi yang menenangkan pasien sejak layar pertama, lalu membantu mereka memilih jadwal.',
    stage: '#0b3d3e',
    accent: '#ffb598',
    pageHeight: 8803,
    need: {
      title: 'Buat klinik dan usaha jasa',
      text: 'Pengunjung memilih perawatan, dokter, dan jam. Permintaannya langsung tersusun jadi pesan WhatsApp.',
      image: 'senara-janji',
      alt: 'Formulir janji temu Senara Dental dengan pilihan hari dan jam',
    },
    facts: [
      { label: 'Bentuk', value: 'Satu halaman' },
      { label: 'Bahasa', value: 'Indonesia' },
      { label: 'Dibuat dengan', value: 'Next.js, Three.js' },
    ],
    features: [
      {
        title: 'Mulai dari keluhan',
        text: 'Pasien memilih apa yang mereka rasakan. Website menunjukkan perawatan yang paling mendekati, lengkap dengan kisaran biaya.',
        image: 'senara-gejala',
        alt: 'Pilihan keluhan gigi dan kartu perawatan yang disarankan',
      },
      {
        title: 'Geser warna gigi',
        text: 'Satu penggeser menunjukkan perbedaan tingkat warna gigi, jadi istilah pemutihan lebih gampang dibayangkan.',
        image: 'senara-warna',
        alt: 'Deretan gigi dengan penggeser warna dari hangat ke cerah',
      },
      {
        title: 'Janji temu lewat WhatsApp',
        text: 'Hari, jam, dan dokter dipilih di website. Klinik menerima satu pesan yang sudah rapi.',
        image: 'senara-janji',
        alt: 'Formulir janji temu dengan pilihan hari dan jam',
      },
    ],
  },
  {
    id: 'niuvara',
    name: 'Niuvara',
    category: 'Ekspor kelapa',
    url: 'https://niuvara.pages.dev/id',
    summary: 'Website eksportir kelapa untuk pembeli luar negeri: buka kelapanya, susun kontainernya, lihat rute kapalnya.',
    stage: '#55290f',
    accent: '#d6e25a',
    pageHeight: 13938,
    need: {
      title: 'Buat eksportir dan katalog produk',
      text: 'Pembeli menyusun isi kontainer sendiri dan melihat ruang serta beratnya terisi, sebelum minta penawaran.',
      image: 'niuvara-kontainer',
      alt: 'Kontainer 3D Niuvara yang terisi karung, drum, dan kardus',
    },
    facts: [
      { label: 'Bentuk', value: 'Banyak halaman, 8 produk' },
      { label: 'Bahasa', value: 'Inggris dan Indonesia' },
      { label: 'Dibuat dengan', value: 'Next.js, Three.js, Blender' },
    ],
    features: [
      {
        title: 'Kelapa yang terbuka saat digulir',
        text: 'Sabut, batok, daging, dan air terpisah satu per satu. Tiap lapisan mengarah ke produk yang berasal dari situ.',
        image: 'niuvara-batok',
        alt: 'Kelapa 3D yang terbuka di bagian batok',
      },
      {
        title: 'Penyusun kontainer 3D',
        text: 'Tambah produk, dan muatannya langsung tersusun di dalam kontainer beserta hitungan ruang dan beratnya.',
        image: 'niuvara-kontainer',
        alt: 'Kontainer 3D terisi karung, drum, dan kardus',
      },
      {
        title: 'Rute dan perkiraan waktu kapal',
        text: 'Pilih pelabuhan tujuan, lalu peta menggambar jalurnya dan menampilkan perkiraan lama pelayaran.',
        image: 'niuvara-rute',
        alt: 'Peta rute kapal dari Bitung ke Rotterdam',
      },
    ],
  },
  {
    id: 'cakrabumi',
    name: 'Cakrabumi Jaya',
    category: 'Company profile',
    url: 'https://cakrabumi-jaya.vercel.app/id',
    summary: 'Company profile perusahaan energi dengan data investor, peta aset, berita, tender, dan lowongan.',
    stage: '#3a1140',
    accent: '#ffb71f',
    pageHeight: 7813,
    need: {
      title: 'Buat perusahaan',
      text: 'Profil, laporan, berita, tender, dan lowongan ada di satu tempat, dan isinya bisa diperbarui lewat halaman admin.',
      image: 'cakrabumi-peta',
      alt: 'Peta aset Cakrabumi Jaya di seluruh Indonesia',
    },
    facts: [
      { label: 'Bentuk', value: '61 halaman' },
      { label: 'Bahasa', value: 'Inggris dan Indonesia' },
      { label: 'Dibuat dengan', value: 'Next.js, Cloudflare' },
    ],
    features: [
      {
        title: 'Peta dua belas aset',
        text: 'Titik di peta bisa disaring menurut lini bisnis, dan tiap titik membuka detail asetnya.',
        image: 'cakrabumi-peta',
        alt: 'Peta titik Indonesia dengan dua belas lokasi aset',
      },
      {
        title: 'Angka yang bisa dijelajahi',
        text: 'Pendapatan, laba, dan dividen tampil sebagai grafik, dengan tabel untuk yang mau melihat angka persisnya.',
        image: 'cakrabumi-angka',
        alt: 'Grafik pendapatan lima tahun dan daftar laporan',
      },
      {
        title: 'Lima lini bisnis dalam satu hari',
        text: 'Tiap lini punya jam dan suasananya sendiri, dari panas bumi saat fajar sampai jaringan listrik di malam hari.',
        image: 'cakrabumi-lini',
        alt: 'Panel lima lini bisnis dengan foto panas bumi terbuka',
      },
    ],
  },
]

export const steps = [
  { title: 'Ngobrol', text: 'Kita bahas tujuan, target pengunjung, dan anggaran.' },
  { title: 'Desain', text: 'Kamu lihat rancangan halaman depan dulu sebelum halaman lain dibuat.' },
  { title: 'Bangun', text: 'Progres bisa kamu cek kapan saja lewat link pratinjau.' },
  { title: 'Rilis', text: 'Website online, lalu aku bantu selama masa perbaikan.' },
]
