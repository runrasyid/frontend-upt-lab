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
  points: string[];
  tone: 'light' | 'dark';
  visual: 'student' | 'infra' | 'competency';
}

export const pillars: Pillar[] = [
  {
    index: '01',
    title: 'Layanan Mahasiswa',
    lead: 'Layanan Mahasiswa & Asistensi Dosen',
    points: ['Instalasi & troubleshooting perangkat', 'Asistensi dosen saat perkuliahan'],
    tone: 'light',
    visual: 'student',
  },
  {
    index: '02',
    title: 'Infrastruktur',
    lead: 'Pemeliharaan Infrastruktur & Jaringan',
    points: ['Maintenance rutin lab komputer & bahasa', 'Penanganan jaringan & kelistrikan dasar'],
    tone: 'dark',
    visual: 'infra',
  },
  {
    index: '03',
    title: 'Pengembangan SDM',
    lead: 'Pembinaan & Pengembangan Kompetensi',
    points: ['Bimbingan peserta PKL kampus', 'Pelatihan internal hardware & software'],
    tone: 'light',
    visual: 'competency',
  },
];

export interface Facility {
  index: string;
  title: string;
  short: string;
  status: string;
  capacity: string;
  description: string;
  highlights: string[];
  visual: 'compute' | 'iot' | 'network' | 'fabrication';
}

export const facilities: Facility[] = [
  {
    index: '01',
    title: 'Manajemen Lab Komputer & Bahasa',
    short: 'LAB UTAMA',
    status: 'Aktif',
    capacity: 'Prioritas',
    description: 'Perawatan berkala perangkat lab komputer dan bahasa agar selalu siap praktikum.',
    highlights: ['Maintenance Berkala', 'Perangkat Siap Pakai'],
    visual: 'compute',
  },
  {
    index: '02',
    title: 'Jaringan & Kelistrikan Dasar',
    short: 'INFRASTRUKTUR',
    status: 'Siaga',
    capacity: 'Respons Cepat',
    description: 'Penanganan langsung gangguan LAN/Wi-Fi lab serta perbaikan kelistrikan ringan.',
    highlights: ['Troubleshooting LAN/Wi-Fi', 'Perbaikan Stopkontak'],
    visual: 'network',
  },
  {
    index: '03',
    title: 'Dukungan Mahasiswa & Asistensi',
    short: 'AKADEMIK',
    status: 'Aktif',
    capacity: 'Sivitas',
    description: 'Bantuan instalasi software kuliah, perbaikan laptop mahasiswa, dan asistensi dosen.',
    highlights: ['Instalasi Software', 'Asistensi Kelas'],
    visual: 'iot',
  },
  {
    index: '04',
    title: 'Pembinaan PKL & Pelatihan UPT',
    short: 'KOMPETENSI',
    status: 'Terjadwal',
    capacity: 'SDM & Magang',
    description: 'Bimbingan siswa/mahasiswa PKL serta pelatihan rutin hardware & software anggota.',
    highlights: ['Bimbingan PKL', 'Hardskill & Softskill'],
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
  visual: 'computers' | 'rooms' | 'people' | 'uptime';
}

/** Sesuaikan nilai placeholder berikut dengan data aktual UPT Laboratorium Institut Widya Pratama. */
export const metrics: Metric[] = [
  {
    value: 120,
    decimals: 0,
    suffix: '+',
    label: 'Unit Komputer Terkelola',
    note: 'Maintenance rutin',
    visual: 'computers',
  },
  {
    value: 6,
    decimals: 0,
    suffix: '',
    label: 'Ruang Lab Komputer & Bahasa',
    note: 'Institut Widya Pratama',
    visual: 'rooms',
  },
  {
    value: 500,
    decimals: 0,
    suffix: '+',
    label: 'Peserta PKL & Mahasiswa Terbantu',
    note: 'Layanan & pembinaan',
    visual: 'people',
  },
  {
    value: 99,
    decimals: 0,
    suffix: '%',
    label: 'Kesiapan Perangkat & Jaringan',
    note: 'Operasional praktikum',
    visual: 'uptime',
  },
];

export type OrgCategory = 'Kepala UPT' | 'Admin' | 'Koordinator' | 'Teknisi' | 'Anggota';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: OrgCategory;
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
  avatar: 'adrian' | 'clara' | 'rafi' | 'nadia' | 'dimas';
}

/**
 * 5 perwakilan struktur pengelola di Landing Page:
 * 1 Kepala UPT + 4 pilar peran (Admin, Koordinator, Teknisi, Anggota).
 */
export const team: TeamMember[] = [
  {
    id: '01',
    name: '[Nama Kepala UPT & Gelar]',
    role: 'Kepala UPT Laboratorium',
    category: 'Kepala UPT',
    location: 'Ruang Kepala UPT, Institut Widya Pratama',
    bio: 'Bertanggung jawab atas kebijakan operasional, penjaminan mutu layanan laboratorium, serta pengarahan program pembinaan internal dan PKL.',
    research: ['Kebijakan & Mutu Lab', 'Pengarahan Pembinaan & PKL'],
    email: 'kepala.uptlab@iwima.ac.id',
    tilt: -2.1,
    drop: 30,
    palette: { bg: '#D9D6EE', skin: '#D9A77F', hair: '#1E1E24', top: '#33353C', accent: '#5B598A' },
    avatar: 'adrian',
  },
  {
    id: '02',
    name: '[Nama Admin UPT]',
    role: 'Admin Laboratorium',
    category: 'Admin',
    location: 'Meja Layanan UPT, Institut Widya Pratama',
    bio: 'Mengelola penjadwalan ruang laboratorium, inventaris aset komputer & bahasa, serta layanan administrasi dosen, mahasiswa, dan PKL.',
    research: ['Penjadwalan & Layanan Lab', 'Inventaris & Administrasi PKL'],
    email: 'admin.uptlab@iwima.ac.id',
    tilt: 1.6,
    drop: 56,
    palette: { bg: '#F3D9C8', skin: '#E7B892', hair: '#2A211E', top: '#C9CCD3', accent: '#B0715A' },
    avatar: 'clara',
  },
  {
    id: '03',
    name: '[Nama Koordinator UPT]',
    role: 'Koordinator Operasional',
    category: 'Koordinator',
    location: 'Ruang Koordinasi UPT, Institut Widya Pratama',
    bio: 'Mengkoordinasikan jadwal piket harian, pembagian asistensi perkuliahan, serta pelaksanaan pelatihan internal dan bimbingan PKL.',
    research: ['Koordinasi Asistensi & Piket', 'Program Pelatihan & PKL'],
    email: 'koor.uptlab@iwima.ac.id',
    tilt: -1.3,
    drop: 38,
    palette: { bg: '#CFE6DC', skin: '#C58F68', hair: '#18171B', top: '#6F7D63', accent: '#4E7266' },
    avatar: 'rafi',
  },
  {
    id: '04',
    name: '[Nama Teknisi UPT]',
    role: 'Teknisi Laboratorium',
    category: 'Teknisi',
    location: 'Lab Komputer, Institut Widya Pratama',
    bio: 'Menangani pemeliharaan perangkat keras dan lunak, kendala jaringan komputer, serta perbaikan teknis kelistrikan dasar laboratorium.',
    research: ['Maintenance Hardware & Software', 'Jaringan & Kelistrikan Dasar'],
    email: 'teknisi.uptlab@iwima.ac.id',
    tilt: 1.8,
    drop: 58,
    palette: { bg: '#CFE0F0', skin: '#DDAE88', hair: '#5E6F8F', top: '#2B3550', accent: '#4F6A93' },
    avatar: 'nadia',
  },
  {
    id: '05',
    name: '[Perwakilan Anggota UPT]',
    role: 'Anggota Aktif UPT',
    category: 'Anggota',
    location: 'Lab Komputer & Bahasa, Institut Widya Pratama',
    bio: 'Melaksanakan asistensi dosen saat praktikum, layanan instalasi software mahasiswa, perawatan rutin unit lab, dan pendampingan PKL.',
    research: ['Asistensi Kelas Praktikum', 'Dukungan Teknis Mahasiswa'],
    email: 'anggota.uptlab@iwima.ac.id',
    tilt: -2.0,
    drop: 32,
    palette: { bg: '#EAE2CE', skin: '#D7A179', hair: '#1F1D24', top: '#3E4A59', accent: '#8A7950' },
    avatar: 'dimas',
  },
];

/**
 * Struktur lengkap seluruh anggota UPT untuk halaman /organisasiupt.
 * Disiapkan dengan skema terstruktur agar mudah dihubungkan ke database/API pada iterasi berikutnya.
 */
export interface OrgMember {
  id: string;
  name: string;
  identity: string;
  role: string;
  category: OrgCategory;
  division: string;
  period: string;
  status: 'Aktif';
  avatar: TeamMember['avatar'];
  palette: TeamMember['palette'];
}

export const organizationMembers: OrgMember[] = [
  {
    id: 'UPT-001',
    name: '[Nama Kepala UPT & Gelar]',
    identity: 'NIP. [Placeholder]',
    role: 'Kepala UPT Laboratorium',
    category: 'Kepala UPT',
    division: 'Pimpinan Unit',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'adrian',
    palette: { bg: '#D9D6EE', skin: '#D9A77F', hair: '#1E1E24', top: '#33353C', accent: '#5B598A' },
  },
  {
    id: 'UPT-002',
    name: '[Nama Admin I]',
    identity: 'NIP/NIM. [Placeholder]',
    role: 'Admin Layanan & Penjadwalan',
    category: 'Admin',
    division: 'Administrasi & Jadwal Lab',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'clara',
    palette: { bg: '#F3D9C8', skin: '#E7B892', hair: '#2A211E', top: '#C9CCD3', accent: '#B0715A' },
  },
  {
    id: 'UPT-003',
    name: '[Nama Admin II]',
    identity: 'NIP/NIM. [Placeholder]',
    role: 'Admin Inventaris & PKL',
    category: 'Admin',
    division: 'Inventaris Aset & Arsip',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'nadia',
    palette: { bg: '#E6D8EC', skin: '#DDAE88', hair: '#4A3F59', top: '#3A3248', accent: '#7B6394' },
  },
  {
    id: 'UPT-004',
    name: '[Nama Koordinator I]',
    identity: 'NIM. [Placeholder]',
    role: 'Koordinator Operasional & Asistensi',
    category: 'Koordinator',
    division: 'Operasional Harian',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'rafi',
    palette: { bg: '#CFE6DC', skin: '#C58F68', hair: '#18171B', top: '#6F7D63', accent: '#4E7266' },
  },
  {
    id: 'UPT-005',
    name: '[Nama Koordinator II]',
    identity: 'NIM. [Placeholder]',
    role: 'Koordinator Pelatihan & PKL',
    category: 'Koordinator',
    division: 'Pengembangan SDM & Magang',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'dimas',
    palette: { bg: '#D8E5D3', skin: '#D7A179', hair: '#1F1D24', top: '#4A5D4E', accent: '#5A785F' },
  },
  {
    id: 'UPT-006',
    name: '[Nama Teknisi I]',
    identity: 'NIM. [Placeholder]',
    role: 'Teknisi Jaringan & Server Lab',
    category: 'Teknisi',
    division: 'Infrastruktur Jaringan',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'nadia',
    palette: { bg: '#CFE0F0', skin: '#DDAE88', hair: '#5E6F8F', top: '#2B3550', accent: '#4F6A93' },
  },
  {
    id: 'UPT-007',
    name: '[Nama Teknisi II]',
    identity: 'NIM. [Placeholder]',
    role: 'Teknisi Hardware & Kelistrikan',
    category: 'Teknisi',
    division: 'Maintenance Perangkat',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'rafi',
    palette: { bg: '#D6DEE8', skin: '#C9956E', hair: '#202127', top: '#3B4654', accent: '#586A80' },
  },
  {
    id: 'UPT-008',
    name: '[Nama Teknisi III]',
    identity: 'NIM. [Placeholder]',
    role: 'Teknisi Software & Lab Bahasa',
    category: 'Teknisi',
    division: 'Sistem & Lab Bahasa',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'clara',
    palette: { bg: '#DCE8EC', skin: '#E4B48E', hair: '#27201E', top: '#586F78', accent: '#4B7482' },
  },
  {
    id: 'UPT-009',
    name: '[Nama Anggota 01]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Lab Komputer & Asistensi',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'dimas',
    palette: { bg: '#EAE2CE', skin: '#D7A179', hair: '#1F1D24', top: '#3E4A59', accent: '#8A7950' },
  },
  {
    id: 'UPT-010',
    name: '[Nama Anggota 02]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Lab Komputer & Instalasi',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'clara',
    palette: { bg: '#F0DFD3', skin: '#E5B690', hair: '#2A211E', top: '#6D6875', accent: '#9A6B56' },
  },
  {
    id: 'UPT-011',
    name: '[Nama Anggota 03]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Lab Bahasa & Asistensi',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'nadia',
    palette: { bg: '#DEE2F2', skin: '#DDAE88', hair: '#515A7A', top: '#2E3448', accent: '#5D6894' },
  },
  {
    id: 'UPT-012',
    name: '[Nama Anggota 04]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Maintenance & Jaringan',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'rafi',
    palette: { bg: '#D8EAE2', skin: '#C58F68', hair: '#1B1A1F', top: '#4F635A', accent: '#497362' },
  },
  {
    id: 'UPT-013',
    name: '[Nama Anggota 05]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Pendampingan PKL',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'adrian',
    palette: { bg: '#E3DFEE', skin: '#D9A77F', hair: '#23232B', top: '#444654', accent: '#6B689B' },
  },
  {
    id: 'UPT-014',
    name: '[Nama Anggota 06]',
    identity: 'NIM. [Placeholder]',
    role: 'Anggota UPT',
    category: 'Anggota',
    division: 'Layanan Teknis Mahasiswa',
    period: '2025 / 2026',
    status: 'Aktif',
    avatar: 'dimas',
    palette: { bg: '#DCE6EE', skin: '#D59F76', hair: '#1E1D24', top: '#354856', accent: '#52738C' },
  },
];

export const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pembinaan', href: '#pembinaan' },
  { label: 'Pengelola', href: '#pengelola' },
] as const;
