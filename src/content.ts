// Semua teks dan data website ada di sini, dalam bahasa Inggris (en) dan Indonesia (id).
export const profile = {
  name: 'Alfa Nailah Ciwandani',
  shortName: 'Alfa Nailah',
  email: 'alfanailahciwandani@gmail.com',
  // Isi dengan format 628xxxxxxxxxx untuk memunculkan tombol WhatsApp.
  whatsapp: '',
}

export type Lang = 'en' | 'id'
export type Text = Record<Lang, string>

export type Project = {
  id: string
  name: string
  category: Text
  url: Text
  summary: Text
  /** Warna panggung: gelap, supaya teks putih terbaca. */
  stage: string
  /** Warna aksen untuk tombol di atas warna panggung. */
  accent: string
  /** Tinggi gambar halaman penuh, lebarnya selalu 1120. */
  pageHeight: number
  need: { title: Text; text: Text; image: string; alt: Text }
  facts: { label: Text; value: Text }[]
  features: { title: Text; text: Text; image: string; alt: Text }[]
}

// Tambah website baru: isi satu objek di sini, lalu simpan gambarnya di public/karya/.
export const projects: Project[] = [
  {
    id: 'senara',
    name: 'Senara Dental',
    category: { en: 'Dental clinic', id: 'Klinik gigi' },
    url: { en: 'https://senara-dental.pages.dev', id: 'https://senara-dental.pages.dev' },
    summary: { en: 'A dental clinic website that reassures patients from the first screen, then helps them choose an appointment.', id: 'Website klinik gigi yang memberikan rasa tenang sejak layar pertama, kemudian membantu pasien memilih jadwal kunjungan.' },
    stage: '#0b3d3e',
    accent: '#ffb598',
    pageHeight: 8803,
    need: {
      title: { en: 'For clinics and service businesses', id: 'Untuk klinik dan usaha jasa' },
      text: { en: 'Visitors choose a treatment, a doctor, and a time. Their request is then prepared as a WhatsApp message.', id: 'Pengunjung memilih perawatan, dokter, dan waktu. Permintaan tersebut kemudian disusun menjadi pesan WhatsApp.' },
      image: 'senara-janji',
      alt: { en: 'Senara Dental appointment form with day and time options', id: 'Formulir janji temu Senara Dental dengan pilihan hari dan waktu' },
    },
    facts: [
      { label: { en: 'Scope', id: 'Cakupan' }, value: { en: 'Single page', id: 'Satu halaman' } },
      { label: { en: 'Language', id: 'Bahasa' }, value: { en: 'Indonesian', id: 'Indonesia' } },
      { label: { en: 'Built with', id: 'Teknologi' }, value: { en: 'Next.js, Three.js', id: 'Next.js, Three.js' } },
    ],
    features: [
      {
        title: { en: 'Guided by symptoms', id: 'Panduan berdasarkan keluhan' },
        text: { en: 'Patients select what they are experiencing. The website suggests the closest treatment, together with an estimated cost.', id: 'Pasien memilih keluhan yang dirasakan. Website menampilkan perawatan yang paling sesuai beserta kisaran biayanya.' },
        image: 'senara-gejala',
        alt: { en: 'Dental symptom options and the suggested treatment card', id: 'Pilihan keluhan gigi dan kartu perawatan yang disarankan' },
      },
      {
        title: { en: 'Tooth shade comparison', id: 'Perbandingan warna gigi' },
        text: { en: 'A single slider shows the difference between tooth shades, which makes whitening options easier to understand.', id: 'Satu penggeser menampilkan perbedaan tingkat warna gigi sehingga pilihan pemutihan lebih mudah dipahami.' },
        image: 'senara-warna',
        alt: { en: 'A row of teeth with a shade slider from warm to bright', id: 'Deretan gigi dengan penggeser warna dari hangat ke cerah' },
      },
      {
        title: { en: 'Appointments through WhatsApp', id: 'Janji temu melalui WhatsApp' },
        text: { en: 'The day, time, and doctor are selected on the website. The clinic receives one well-structured message.', id: 'Hari, waktu, dan dokter dipilih melalui website. Klinik menerima satu pesan yang telah tersusun rapi.' },
        image: 'senara-janji',
        alt: { en: 'Appointment form with day and time options', id: 'Formulir janji temu dengan pilihan hari dan waktu' },
      },
    ],
  },
  {
    id: 'niuvara',
    name: 'Niuvara',
    category: { en: 'Coconut export', id: 'Ekspor kelapa' },
    url: { en: 'https://niuvara.pages.dev', id: 'https://niuvara.pages.dev/id' },
    summary: { en: 'A coconut exporter website for international buyers, with an interactive product story, a container planner, and shipping routes.', id: 'Website eksportir kelapa untuk pembeli internasional, dilengkapi pengenalan produk interaktif, perencana kontainer, dan rute pengiriman.' },
    stage: '#55290f',
    accent: '#d6e25a',
    pageHeight: 13938,
    need: {
      title: { en: 'For exporters and product catalogues', id: 'Untuk eksportir dan katalog produk' },
      text: { en: 'Buyers plan their own container and review its space and weight before requesting a quotation.', id: 'Pembeli menyusun muatan kontainer serta meninjau kapasitas ruang dan beratnya sebelum meminta penawaran.' },
      image: 'niuvara-kontainer',
      alt: { en: 'Niuvara 3D container loaded with bags, drums, and boxes', id: 'Kontainer 3D Niuvara berisi karung, drum, dan kardus' },
    },
    facts: [
      { label: { en: 'Scope', id: 'Cakupan' }, value: { en: 'Multiple pages, 8 products', id: 'Beberapa halaman, 8 produk' } },
      { label: { en: 'Language', id: 'Bahasa' }, value: { en: 'English and Indonesian', id: 'Inggris dan Indonesia' } },
      { label: { en: 'Built with', id: 'Teknologi' }, value: { en: 'Next.js, Three.js, Blender', id: 'Next.js, Three.js, Blender' } },
    ],
    features: [
      {
        title: { en: 'Interactive product story', id: 'Pengenalan produk interaktif' },
        text: { en: 'The coconut opens layer by layer as visitors scroll. Each layer links to the products made from it.', id: 'Kelapa terbuka lapis demi lapis saat halaman digulir. Setiap lapisan terhubung dengan produk yang dihasilkan darinya.' },
        image: 'niuvara-batok',
        alt: { en: '3D coconut opened at the shell layer', id: 'Kelapa 3D yang terbuka pada bagian batok' },
      },
      {
        title: { en: '3D container planner', id: 'Perencana kontainer 3D' },
        text: { en: 'Added products are arranged inside the container automatically, with space and weight calculated.', id: 'Produk yang ditambahkan langsung tersusun di dalam kontainer beserta perhitungan ruang dan beratnya.' },
        image: 'niuvara-kontainer',
        alt: { en: '3D container loaded with bags, drums, and boxes', id: 'Kontainer 3D berisi karung, drum, dan kardus' },
      },
      {
        title: { en: 'Shipping routes and estimated transit time', id: 'Rute dan perkiraan waktu pengiriman' },
        text: { en: 'Buyers select a destination port, and the map displays the route with an estimated transit time.', id: 'Pembeli memilih pelabuhan tujuan, kemudian peta menampilkan rute beserta perkiraan lama pelayaran.' },
        image: 'niuvara-rute',
        alt: { en: 'Map of the shipping route from Bitung to Rotterdam', id: 'Peta rute pengiriman dari Bitung ke Rotterdam' },
      },
    ],
  },
  {
    id: 'cakrabumi',
    name: 'Cakrabumi Jaya',
    category: { en: 'Company profile', id: 'Profil perusahaan' },
    url: { en: 'https://cakrabumi-jaya.vercel.app', id: 'https://cakrabumi-jaya.vercel.app/id' },
    summary: { en: 'An energy company profile with investor data, an asset map, news, tenders, and career opportunities.', id: 'Profil perusahaan energi yang memuat data investor, peta aset, berita, tender, dan lowongan kerja.' },
    stage: '#3a1140',
    accent: '#ffb71f',
    pageHeight: 7813,
    need: {
      title: { en: 'For corporations', id: 'Untuk perusahaan' },
      text: { en: 'Company information, reports, news, tenders, and careers in one place. News, tenders, and careers can be updated through an admin panel.', id: 'Profil, laporan, berita, tender, dan lowongan tersedia di satu tempat. Berita, tender, dan lowongan dapat diperbarui melalui panel admin.' },
      image: 'cakrabumi-peta',
      alt: { en: 'Map of Cakrabumi Jaya assets across Indonesia', id: 'Peta aset Cakrabumi Jaya di seluruh Indonesia' },
    },
    facts: [
      { label: { en: 'Scope', id: 'Cakupan' }, value: { en: '61 pages', id: '61 halaman' } },
      { label: { en: 'Language', id: 'Bahasa' }, value: { en: 'English and Indonesian', id: 'Inggris dan Indonesia' } },
      { label: { en: 'Built with', id: 'Teknologi' }, value: { en: 'Next.js, Cloudflare', id: 'Next.js, Cloudflare' } },
    ],
    features: [
      {
        title: { en: 'Interactive asset map', id: 'Peta aset interaktif' },
        text: { en: 'Twelve assets can be filtered by business line, and each point opens its details.', id: 'Dua belas aset dapat disaring menurut lini bisnis, dan setiap titik menampilkan detailnya.' },
        image: 'cakrabumi-peta',
        alt: { en: 'Dotted map of Indonesia with twelve asset locations', id: 'Peta titik Indonesia dengan dua belas lokasi aset' },
      },
      {
        title: { en: 'Financial data explorer', id: 'Penjelajah data keuangan' },
        text: { en: 'Revenue, profit, and dividends are presented as charts, with tables available for exact figures.', id: 'Pendapatan, laba, dan dividen disajikan dalam grafik, dengan tabel untuk melihat angka secara rinci.' },
        image: 'cakrabumi-angka',
        alt: { en: 'Five-year revenue chart and list of reports', id: 'Grafik pendapatan lima tahun dan daftar laporan' },
      },
      {
        title: { en: 'Five business lines', id: 'Lima lini bisnis' },
        text: { en: 'Each business line is presented at its own time of day, from geothermal at dawn to the power grid at night.', id: 'Setiap lini bisnis ditampilkan pada waktu yang berbeda, dari panas bumi saat fajar hingga jaringan listrik pada malam hari.' },
        image: 'cakrabumi-lini',
        alt: { en: 'Five business line panels with the geothermal photo open', id: 'Panel lima lini bisnis dengan foto panas bumi terbuka' },
      },
    ],
  },
]

export const steps: { title: Text; text: Text }[] = [
  {
    title: { en: 'Consultation', id: 'Konsultasi' },
    text: {
      en: 'We discuss your objectives, audience, and budget.',
      id: 'Kita membahas tujuan, target pengunjung, dan anggaran Anda.',
    },
  },
  {
    title: { en: 'Design', id: 'Desain' },
    text: {
      en: 'You review the homepage design before the other pages are built.',
      id: 'Anda meninjau rancangan halaman depan sebelum halaman lain dibuat.',
    },
  },
  {
    title: { en: 'Development', id: 'Pengembangan' },
    text: {
      en: 'You can follow the progress at any time through a preview link.',
      id: 'Anda dapat memantau perkembangan kapan saja melalui tautan pratinjau.',
    },
  },
  {
    title: { en: 'Launch', id: 'Peluncuran' },
    text: {
      en: 'Your website goes live, with support during the revision period.',
      id: 'Website Anda dipublikasikan, disertai pendampingan selama masa revisi.',
    },
  },
]

/** Teks tombol, judul bagian, dan pesan singkat. */
export const ui = {
  works: { en: 'Portfolio', id: 'Portofolio' },
  process: { en: 'Process', id: 'Proses' },
  contact: { en: 'Contact', id: 'Kontak' },
  mainMenu: { en: 'Main menu', id: 'Menu utama' },
  language: { en: 'Language', id: 'Bahasa' },
  role: { en: 'Website Developer', id: 'Website Developer' },
  intro: {
    en: 'I design and develop company profiles, product catalogues, and appointment websites, from the initial concept to launch.',
    id: 'Saya merancang dan mengembangkan website profil perusahaan, katalog produk, dan janji temu, dari konsep awal hingga peluncuran.',
  },
  seeWorks: { en: 'View portfolio', id: 'Lihat portofolio' },
  contactMe: { en: 'Contact me', id: 'Hubungi saya' },
  pause: { en: 'Pause animation', id: 'Jeda animasi' },
  play: { en: 'Play animation', id: 'Putar animasi' },
  needs: { en: 'Website services', id: 'Layanan pembuatan website' },
  view: { en: 'View', id: 'Lihat' },
  processTitle: { en: 'From consultation to launch', id: 'Dari konsultasi hingga peluncuran' },
  contactTitle: { en: 'Discuss your website', id: 'Diskusikan website Anda' },
  contactText: {
    en: 'Please share an overview of your business and any websites you admire. The initial consultation is free of charge and carries no obligation.',
    id: 'Silakan sampaikan gambaran usaha Anda beserta contoh website yang Anda sukai. Konsultasi awal tidak dipungut biaya dan tidak mengikat.',
  },
  whatsapp: { en: 'Chat on WhatsApp', id: 'Hubungi via WhatsApp' },
  email: { en: 'Send an email', id: 'Kirim email' },
  copy: { en: 'Copy email address', id: 'Salin alamat email' },
  copied: { en: 'Address copied', id: 'Alamat tersalin' },
  concept: {
    en: 'The websites in this portfolio are concept projects with fictional companies and data.',
    id: 'Website dalam portofolio ini merupakan proyek konsep dengan perusahaan dan data fiktif.',
  },
  worksText: {
    en: 'A selection of websites designed and developed from the ground up. All three are concept projects for fictional companies, and each one is live and ready to explore.',
    id: 'Kumpulan website yang dirancang dan dikembangkan dari awal. Ketiganya merupakan proyek konsep untuk perusahaan fiktif, dan seluruhnya dapat diakses secara langsung.',
  },
  visit: { en: 'Visit website', id: 'Kunjungi website' },
  newTab: { en: '(new tab)', id: '(tab baru)' },
  homepageOf: { en: 'Homepage, scrollable:', id: 'Halaman depan, dapat digulir:' },
  fullPage: { en: 'Full homepage of', id: 'Halaman depan lengkap' },
  onPhone: { en: 'Mobile view of', id: 'Tampilan seluler' },
  conceptOne: {
    en: 'Concept project. The company, people, and data are fictional.',
    id: 'Proyek konsep. Perusahaan, orang, dan data di dalamnya fiktif.',
  },
  features: { en: 'Key features', id: 'Fitur utama' },
  next: { en: 'Next project', id: 'Proyek berikutnya' },
  missingTitle: { en: 'Page not found', id: 'Halaman tidak ditemukan' },
  missingText: {
    en: 'The address may be incorrect. All projects are available in the portfolio.',
    id: 'Alamat yang dimasukkan mungkin keliru. Seluruh proyek tersedia di halaman portofolio.',
  },
  close: { en: 'Close', id: 'Tutup' },
  promptLabel: { en: 'Install and notifications', id: 'Pemasangan dan notifikasi' },
  installTitle: { en: 'Install the app', id: 'Pasang aplikasi' },
  installText: { en: 'Get quick access from your Home Screen.', id: 'Akses lebih cepat dari Layar Utama Anda.' },
  install: { en: 'Install', id: 'Pasang' },
  notifyTitle: { en: 'Get notifications', id: 'Aktifkan notifikasi' },
  notifyText: { en: 'Turn them on for the latest news and updates.', id: 'Dapatkan kabar dan pembaruan terbaru.' },
  doneTitle: { en: 'Notifications enabled', id: 'Notifikasi aktif' },
  doneText: { en: 'This device can now show notifications.', id: 'Perangkat ini kini dapat menampilkan notifikasi.' },
  deniedTitle: { en: 'Notifications are off', id: 'Notifikasi nonaktif' },
  deniedText: { en: 'You can allow them in your device settings.', id: 'Anda dapat mengizinkannya melalui pengaturan perangkat.' },
  sample: { en: 'Updates will look like this.', id: 'Pembaruan akan tampil seperti ini.' },
} satisfies Record<string, Text>
