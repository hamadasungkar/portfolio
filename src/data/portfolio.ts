export interface ProjectItem {
  id: string
  code: string
  title: string
  subtitle: string
  period: string
  role: string
  org: string
  liveUrl: string
  displayUrl: string
  screenshot: string
  screenshotAlt: string
  summary: string
  highlights: string[]
  techStack: string[]
  metrics: { label: string; value: string }[]
  architecture: { step: string; detail: string }[]
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  /** Metrik faktual dari CV. Tambahkan angka riil (mis. jumlah perangkat/impresi) bila sudah tersedia. */
  metrics?: string[]
  summary: string[]
  tags: string[]
}

export interface SkillGroup {
  id: string
  title: string
  subtitle: string
  icon: 'monitor' | 'network' | 'code' | 'shield'
  items: string[]
}

export interface EducationItem {
  degree: string
  school: string
  period: string
  badge: string
  detail: string
}

export const PROFILE = {
  name: 'Hamada Sungkar',
  shortName: 'HS.',
  role: 'IT Support • Network • Web Developer',
  location: 'Jakarta Timur, DKI Jakarta',
  availability: 'Terbuka untuk IT Support, Network & Junior Infra',
  tagline:
    'Sudah merancang dan men-deploy dua sistem web nyata yang aktif digunakan di kampus. Siap mendukung operasional IT harian secara responsif, rapi, dan terdokumentasi.',
  email: 'hamadasungkar14@gmail.com',
  phoneDisplay: '+62 882-9335-3161',
  whatsappUrl: 'https://wa.me/6288293353161?text=Halo%20Hamada%2C%20saya%20tertarik%20terhubung%20dari%20portofolio%20Anda.',
  // LinkedIn belum tersedia — tambahkan di sini nanti jika akun sudah siap.
  githubUrl: 'https://github.com/hasoka69',
  githubHandle: 'hasoka69',
  gpa: '3.69',
  gpaMax: '4.00',
  graduationTarget: 'Okt 2027',
  languages: 'Indonesia (Native) · Inggris (Dasar–Menengah)',
  extras: ['Microsoft Word', 'Microsoft Excel', 'Optimasi SEO'],
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lapor-asaindo',
    code: 'SYS-01',
    title: 'Sistem Pengaduan & Penanganan Insiden Kampus',
    subtitle: 'Proyek Skripsi · Keamanan Data & Access Control',
    period: '2026 – Sekarang',
    role: 'Solo Developer',
    org: 'Universitas Asa Indonesia',
    liveUrl: 'https://lapor.asaindo.ac.id',
    displayUrl: 'lapor.asaindo.ac.id',
    screenshot: '/screenshots/lapor/1280x720.png',
    screenshotAlt: 'Tampilan beranda portal pengaduan dan aspirasi Universitas Asa Indonesia (lapor.asaindo.ac.id)',
    summary:
      'Aplikasi web end-to-end untuk pengaduan kampus umum dan penanganan laporan insiden sensitif (PPKPT) dengan fokus pada perlindungan privasi pelapor dan ketahanan kontrol akses.',
    highlights: [
      'Enkripsi AES-256-CBC pada data identitas pelapor dan isi laporan sensitif.',
      'Role-Based Access Control (RBAC) dan masking data di sisi server.',
      'Penyimpanan berkas bukti privat, audit logging lengkap, serta rate limiting.',
      'Notifikasi real-time via Telegram Bot API dan pengujian black-box OWASP Broken Access Control.',
    ],
    techStack: ['Laravel', 'React', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'MySQL'],
    metrics: [
      { label: 'Enkripsi', value: 'AES-256' },
      { label: 'Testing', value: 'OWASP BAC' },
      { label: 'Alerting', value: 'Telegram API' },
    ],
    architecture: [
      { step: '01 · Input & Limit', detail: 'Validasi request + rate limiting' },
      { step: '02 · Security Layer', detail: 'RBAC + Server-side masking' },
      { step: '03 · Storage', detail: 'AES-256-CBC & private evidence' },
      { step: '04 · Monitoring', detail: 'Audit log + Telegram Bot alert' },
    ],
  },
  {
    id: 'simlitasa',
    code: 'SYS-02',
    title: 'SIMLITASA — Manajemen Riset LPPM',
    subtitle: 'Platform Tata Kelola Penelitian Multi-Role',
    period: '2025 – 2026',
    role: 'Solo Developer',
    org: 'Universitas Asa Indonesia',
    liveUrl: 'https://simlitasa.asaindo.ac.id',
    displayUrl: 'simlitasa.asaindo.ac.id',
    screenshot: '/screenshots/simlitasa/1280x720.png',
    screenshotAlt: 'Tampilan halaman utama aplikasi SIMLITASA LPPM Universitas Asa Indonesia (simlitasa.asaindo.ac.id)',
    summary:
      'Platform terintegrasi yang dirancang, dibangun, dan di-deploy ke cPanel untuk mengelola seluruh siklus riset kampus bagi Admin LPPM, Reviewer, Kaprodi, dan Dosen.',
    highlights: [
      'Manajemen alur riset lengkap: usulan proposal & RAB, logbook berkala, hingga laporan kemajuan dan akhir.',
      'Pelacakan luaran penelitian terstruktur mencakup publikasi jurnal dan HKI.',
      'Ekspor dokumen PDF/Word otomatis untuk mempercepat administrasi LPPM.',
      'Audit log aktivitas pengguna dan pencadangan database berkala di environment produksi cPanel.',
    ],
    techStack: ['Laravel', 'React', 'Inertia.js', 'TypeScript', 'Tailwind CSS', 'ShadCN UI', 'MySQL', 'cPanel'],
    metrics: [
      { label: 'Hak Akses', value: '4 Role' },
      { label: 'Output', value: 'PDF / Word' },
      { label: 'Deploy', value: 'cPanel Live' },
    ],
    architecture: [
      { step: '01 · Proposal', detail: 'Pengajuan usulan & RAB dosen' },
      { step: '02 · Review', detail: 'Penilaian Kaprodi & Reviewer' },
      { step: '03 · Tracking', detail: 'Logbook, laporan & luaran HKI' },
      { step: '04 · Reliability', detail: 'Audit log & backup DB berkala' },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Staf Perpustakaan',
    company: 'Universitas Asa Indonesia',
    location: 'Jakarta',
    period: 'Agt 2025 – Sekarang',
    current: true,
    metrics: ['1+ tahun berjalan', '2 sistem kampus live'],
    summary: [
      'Melayani mahasiswa dan dosen dalam navigasi katalog serta penelusuran sumber pustaka.',
      'Mengelola administrasi, pendataan katalog koleksi digital, dan data sirkulasi.',
      'Rutin menangani troubleshooting hardware, software, printer, dan jaringan LAN di lingkungan perpustakaan dan kampus.',
    ],
    tags: ['IT Support', 'LAN/Wi-Fi', 'Administrasi Digital'],
  },
  {
    role: 'Staf Digital Marketing',
    company: 'Universitas Asa Indonesia',
    location: 'Jakarta',
    period: 'Okt 2024 – Agt 2025',
    metrics: ['3 kanal medsos dikelola', '10 bulan masa kerja'],
    summary: [
      'Menjalankan optimasi SEO, riset kata kunci, otomatisasi follow-up pengguna, newsletter, dan pesan siaran WhatsApp.',
      'Mengelola konten serta memantau metrik jangkauan, engagement, dan impresi di Instagram, TikTok, dan Facebook.',
      'Memberikan dukungan teknis internal: troubleshooting hardware, software, dan jaringan workstation tim.',
    ],
    tags: ['SEO', 'Automation', 'Internal Support'],
  },
  {
    role: 'IT Support Intern (PKL)',
    company: 'PT. Liputan6.com',
    location: 'Jakarta',
    period: 'Jan 2022 – Jun 2022',
    metrics: ['6 bulan PKL', '2 OS (Windows & macOS)'],
    summary: [
      'Mendiagnosis dan menyelesaikan kendala hardware, software, dan jaringan kantor pada workstation Windows & macOS.',
      'Melakukan pemeliharaan, pembongkaran komponen, upgrade RAM, serta perbaikan printer dan periferal.',
      'Menginstal dan memelihara sistem operasi serta aplikasi produktivitas karyawan, lengkap dengan dokumentasi insiden.',
    ],
    tags: ['Windows & macOS', 'Upgrade Hardware', 'Dokumentasi'],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'support',
    title: 'IT Support & Hardware',
    subtitle: 'Workstation, OS & Periferal',
    icon: 'monitor',
    items: [
      'Perbaikan & Upgrade RAM/Komponen',
      'Troubleshooting Windows & macOS',
      'Setup Printer & Periferal',
      'Instalasi & Maintenance Software',
    ],
  },
  {
    id: 'network',
    title: 'Jaringan & MikroTik',
    subtitle: 'Infrastruktur LAN/Wi-Fi Dasar',
    icon: 'network',
    items: [
      'Troubleshooting LAN & Wi-Fi',
      'IP Addressing & Routing Dasar',
      'MikroTik (AP, Firewall, NAT/Port Forwarding)',
      'Crimping Kabel Ethernet',
    ],
  },
  {
    id: 'web',
    title: 'Web & Basis Data',
    subtitle: 'Pengembangan & Deployment',
    icon: 'code',
    items: [
      'PHP (Laravel) & MySQL',
      'React.js, Inertia.js & TypeScript',
      'Tailwind CSS & ShadCN UI',
      'Git & Deployment cPanel',
    ],
  },
  {
    id: 'security',
    title: 'Keamanan & Analisis Sistem',
    subtitle: 'Secure Coding & Audit Dasar',
    icon: 'shield',
    items: [
      'Role-Based Access Control (RBAC)',
      'Enkripsi AES-256-CBC',
      'Audit Logging & OWASP BAC Testing',
      'Analisis Kebutuhan Sistem (SRS)',
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'S1 Teknologi Informasi (Kelas Karyawan)',
    school: 'Universitas Asa Indonesia',
    period: '2023 – Okt 2027 (target)',
    badge: 'IPK 3.69 / 4.00',
    detail:
      'Skripsi: Implementasi Access Control dan Kriptografi AES-256 untuk Pengamanan Data Pelaporan Kampus Sensitif pada Sistem Pengaduan Kampus Universitas ASA Indonesia.',
  },
  {
    degree: 'SMK Teknik Komputer dan Jaringan (TKJ)',
    school: 'SMK BPS&K 2 Jakarta Timur',
    period: 'Lulus 2023',
    badge: 'Jaringan & Hardware',
    detail:
      'Praktik konfigurasi router MikroTik, integrasi Access Point, firewall dasar, NAT/port forwarding, serta crimping kabel LAN.',
  },
]
