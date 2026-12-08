export const divisions = [
  'Lab Komputer',
  'Lab Bahasa',
  'Instalasi Software',
  'Maintenance Lab',
  'Jaringan Komputer',
  'Kelistrikan Dasar',
  'Asistensi Dosen',
  'Pembinaan PKL',
  'Pelatihan Hardware & Software',
] as const;

export interface Pillar {
  index: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
  tone: 'light' | 'dark';
}

export const pillars: Pillar[] = [
  {
    index: '01',
    title: 'Layanan Mahasiswa',
    lead: 'Layanan Mahasiswa & Asistensi Dosen',
    body: 'Penanganan kendala perangkat lunak maupun perangkat keras pada laptop atau komputer mahasiswa, fasilitasi instalasi software mata kuliah, serta pendampingan dosen selama proses perkuliahan berlangsung.',
    points: ['Instalasi & troubleshooting software', 'Asistensi dosen saat perkuliahan'],
    tone: 'light',
  },
  {
    index: '02',
    title: 'Infrastruktur',
    lead: 'Pemeliharaan Infrastruktur & Jaringan',
    body: 'Pengelolaan rutin laboratorium komputer sebagai fokus utama beserta laboratorium bahasa, maintenance berkala perangkat, praktik langsung penanganan kendala jaringan komputer, hingga perbaikan kelistrikan dasar seperti stopkontak.',
    points: ['Maintenance rutin lab komputer & bahasa', 'Penanganan jaringan & kelistrikan dasar'],
    tone: 'dark',
  },
  {
    index: '03',
    title: 'Pengembangan SDM',
    lead: 'Pembinaan & Pengembangan Kompetensi',
    body: 'Mendidik dan membimbing peserta Praktik Kerja Lapangan (PKL) yang magang di Kampus Institut Widya Pratama, serta mengadakan pelatihan internal hardware dan software guna membentuk hardskill dan softskill anggota.',
    points: ['Bimbingan peserta PKL kampus', 'Pelatihan internal hardware & software'],
    tone: 'light',
  },
];

export interface Facility {
  index: string;
  title: string;
  short: string;
  status: string;
  capacity: string;
  description: string;
  specs: { label: string; value: string }[];
  visual: 'compute' | 'iot' | 'network' | 'fabrication';
}

export const facilities: Facility[] = [
  {
    index: '01',
    title: 'Manajemen Lab Komputer & Bahasa',
    short: 'LAB KOMPUTER',
    status: 'Aktif',
    capacity: 'Fokus Utama',
    description:
      'Pengelolaan dan pemeliharaan berkala (maintenance) laboratorium komputer sebagai prioritas utama beserta laboratorium bahasa untuk menjamin perangkat selalu siap digunakan dalam kegiatan praktikum.',
    specs: [
      { label: 'Fokus', value: 'Lab Komputer & Bahasa' },
      { label: 'Perawatan', value: 'Maintenance berkala' },
      { label: 'Kesiapan', value: 'Perangkat siap pakai' },
    ],
    visual: 'compute',
  },
  {
    index: '02',
    title: 'Penanganan Jaringan & Kelistrikan Dasar',
    short: 'INFRASTRUKTUR',
    status: 'Siaga',
    capacity: 'Praktik Langsung',
    description:
      'Praktik langsung mengatasi gangguan jaringan komputer di lingkungan laboratorium serta melakukan perbaikan teknis kelistrikan dasar (seperti stopkontak) apabila masih dapat diatasi secara aman.',
    specs: [
      { label: 'Jaringan', value: 'Troubleshooting LAN/Wi-Fi' },
      { label: 'Kelistrikan', value: 'Perbaikan stopkontak' },
      { label: 'Tindakan', value: 'Penanganan langsung' },
    ],
    visual: 'network',
  },
  {
    index: '03',
    title: 'Dukungan Mahasiswa & Asistensi Perkuliahan',
    short: 'AKADEMIK',
    status: 'Aktif',
    capacity: 'Mahasiswa & Dosen',
    description:
      'Layanan penyelesaian kendala (troubleshooting) laptop atau komputer mahasiswa—terutama instalasi software perkuliahan—serta berperan aktif sebagai asisten dosen pada saat jam kuliah berlangsung.',
    specs: [
      { label: 'Mahasiswa', value: 'Instalasi & perbaikan' },
      { label: 'Kelas', value: 'Asistensi dosen' },
      { label: 'Dukungan', value: 'Hardware & software' },
    ],
    visual: 'iot',
  },
  {
    index: '04',
    title: 'Pembinaan PKL & Pelatihan Internal UPT',
    short: 'KOMPETENSI',
    status: 'Terjadwal',
    capacity: 'PKL & Anggota',
    description:
      'Mendidik peserta PKL yang magang di Kampus Institut Widya Pratama, disertai pelatihan rutin hardware dan software bagi anggota UPT agar saling mengerti, bijak mengatasi masalah, serta meraih hardskill dan softskill.',
    specs: [
      { label: 'Magang', value: 'Pembinaan anak PKL' },
      { label: 'Pelatihan', value: 'Hardware & software' },
      { label: 'Capaian', value: 'Hardskill & softskill' },
    ],
    visual: 'fabrication',
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  body: string;
  meta: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Praktik Teknis Langsung',
    body: 'Anggota UPT terjun langsung menangani pemeliharaan laboratorium komputer, perbaikan jaringan komputer, kelistrikan dasar seperti stopkontak, serta troubleshooting dan instalasi software perangkat mahasiswa.',
    meta: 'Operasional',
  },
  {
    index: '02',
    title: 'Asistensi & Bimbingan Magang',
    body: 'Mendampingi dosen sebagai asisten pada waktu perkuliahan sekaligus mendidik peserta PKL yang magang di Institut Widya Pratama agar memahami standar operasional kerja kampus.',
    meta: 'Akademik & PKL',
  },
  {
    index: '03',
    title: 'Penguatan Hardskill & Softskill',
    body: 'Melalui pelatihan internal hardware dan software, setiap anggota dilatih menguasai keahlian teknis yang matang serta menumbuhkan rasa saling mengerti, komunikasi efektif, dan sikap bijak dalam memecahkan masalah.',
    meta: 'Pelatihan Internal',
  },
];

export interface Metric {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
}

/** Sesuaikan nilai placeholder berikut dengan data aktual UPT Laboratorium Institut Widya Pratama. */
export const metrics: Metric[] = [
  { value: 120, decimals: 0, suffix: '+', label: 'Unit Komputer Terkelola', note: 'Maintenance rutin' },
  { value: 6, decimals: 0, suffix: '', label: 'Ruang Lab Komputer & Bahasa', note: 'Institut Widya Pratama' },
  { value: 500, decimals: 0, suffix: '+', label: 'Peserta PKL & Mahasiswa Terbantu', note: 'Layanan & pembinaan' },
  { value: 99, decimals: 0, suffix: '%', label: 'Kesiapan Perangkat & Jaringan', note: 'Operasional praktikum' },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  research: string[];
  email: string;
  tilt: number;
  drop: number;
  palette: {
    bg: string;
    skin: string;
    hair: string;
    top: string;
    accent: string;
  };
  avatar: 'adrian' | 'clara' | 'rafi' | 'nadia';
}

/** Sesuaikan nama lengkap, gelar, lokasi ruang, dan email placeholder di bawah dengan data aktual pengelola. */
export const team: TeamMember[] = [
  {
    id: '01',
    name: '[Nama Kepala UPT & Gelar]',
    role: 'Kepala UPT Laboratorium',
    location: 'Ruang UPT Lab, Institut Widya Pratama',
    bio: 'Bertanggung jawab atas kebijakan operasional, penjaminan mutu layanan laboratorium, serta pengarahan program pembinaan internal dan PKL.',
    research: ['Kebijakan & Mutu Lab', 'Pengarahan Pembinaan & PKL'],
    email: 'kepala.uptlab@iwima.ac.id',
    tilt: -2.5,
    drop: 34,
    palette: { bg: '#D9D6EE', skin: '#D9A77F', hair: '#1E1E24', top: '#33353C', accent: '#5B598A' },
    avatar: 'adrian',
  },
  {
    id: '02',
    name: '[Nama Staf Adm. I & Gelar]',
    role: 'Staf Administrasi I',
    location: 'Meja Layanan UPT, Institut Widya Pratama',
    bio: 'Mengelola penjadwalan ruang laboratorium, koordinasi asistensi perkuliahan, serta layanan administrasi bagi dosen dan mahasiswa.',
    research: ['Penjadwalan Ruang Lab', 'Koordinasi Asistensi Dosen'],
    email: 'adm1.uptlab@iwima.ac.id',
    tilt: 1.8,
    drop: 78,
    palette: { bg: '#F3D9C8', skin: '#E7B892', hair: '#2A211E', top: '#C9CCD3', accent: '#B0715A' },
    avatar: 'clara',
  },
  {
    id: '03',
    name: '[Nama Staf Adm. II & Gelar]',
    role: 'Staf Administrasi II',
    location: 'Ruang Inventaris UPT, Institut Widya Pratama',
    bio: 'Menangani pendataan inventaris aset lab komputer dan bahasa, administrasi peserta PKL, serta dokumentasi pendaftaran anggota UPT.',
    research: ['Inventaris Aset Lab', 'Administrasi PKL & Anggota'],
    email: 'adm2.uptlab@iwima.ac.id',
    tilt: -1.2,
    drop: 46,
    palette: { bg: '#CFE6DC', skin: '#C58F68', hair: '#18171B', top: '#6F7D63', accent: '#4E7266' },
    avatar: 'rafi',
  },
  {
    id: '04',
    name: '[Nama Teknisi & Gelar]',
    role: 'Teknisi Laboratorium',
    location: 'Lab Komputer, Institut Widya Pratama',
    bio: 'Bertanggung jawab atas pemeliharaan perangkat keras dan lunak, penanganan kendala jaringan komputer, serta perbaikan teknis kelistrikan dasar.',
    research: ['Maintenance Hardware & Software', 'Jaringan & Kelistrikan Dasar'],
    email: 'teknisi.uptlab@iwima.ac.id',
    tilt: 2.4,
    drop: 64,
    palette: { bg: '#CFE0F0', skin: '#DDAE88', hair: '#5E6F8F', top: '#2B3550', accent: '#4F6A93' },
    avatar: 'nadia',
  },
];

export const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pembinaan', href: '#pembinaan' },
  { label: 'Pengelola', href: '#pengelola' },
] as const;
