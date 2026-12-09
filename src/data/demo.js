/**
 * demo.js — Mock Database & Penyimpanan Sementara UPT Laboratorium
 *
 * File ini berperan sebagai database imitasi sebelum aplikasi dihubungkan ke backend/database asli.
 * Setiap perubahan yang dilakukan melalui halaman /dashboard akan disimpan sementara ke localStorage
 * (dengan fallback data awal DEFAULT_DEMO_DB di file ini) dan langsung disinkronkan ke seluruh halaman.
 */

const STORAGE_KEY = 'upt_lab_demo_db_v1';

export const DEFAULT_DEMO_DB = {
  navigation: {
    brandText: 'UPT LAB',
    links: [
      { id: 'nav-tentang', label: 'Tentang', href: '#tentang', newTab: false },
      { id: 'nav-layanan', label: 'Layanan', href: '#layanan', newTab: false },
      { id: 'nav-pembinaan', label: 'Pembinaan', href: '#pembinaan', newTab: false },
      { id: 'nav-pengelola', label: 'Pengelola', href: '#pengelola', newTab: false },
    ],
    cta: {
      enabled: true,
      label: 'Daftar UPT 2026',
      href: '#daftar',
      newTab: false,
    },
  },

  about: {
    heroEyebrow: 'UPT Laboratorium · Institut Widya Pratama',
    heroDescription:
      'UPT Laboratorium Komputer dan Bahasa Institut Widya Pratama. Berfokus utama pada pemeliharaan infrastruktur laboratorium komputer, dukungan teknis sivitas akademika, serta pengembangan kompetensi praktikum.',
    heroPrimaryCta: {
      enabled: true,
      label: 'Daftar UPT 2026',
      href: '#daftar',
      newTab: false,
    },
    heroSecondaryCta: {
      enabled: true,
      label: 'Tentang Kami',
      href: '#tentang',
      newTab: false,
    },
    divisions: [
      'Lab Komputer',
      'Lab Bahasa',
      'Instalasi Software',
      'Maintenance Lab',
      'Jaringan Komputer',
      'Kelistrikan Dasar',
      'Asistensi Dosen',
      'Pembinaan PKL',
      'Pelatihan Hardware & Software',
    ],
    tentangLine1: 'Garda terdepan',
    tentangLine2: 'operasional teknis kampus.',
    uptDefinition:
      'Menjalankan peran strategis dalam pengelolaan laboratorium komputer dan bahasa, penanganan kendala teknis secara langsung, asistensi perkuliahan, hingga pembinaan kompetensi bagi peserta magang dan anggota internal.',
    uptHighlights: ['pengelolaan', 'laboratorium', 'komputer', 'kendala', 'teknis', 'pembinaan', 'kompetensi'],
  },

  pillars: [
    {
      id: 'pillar-1',
      index: '01',
      title: 'Layanan Mahasiswa',
      lead: 'Layanan Mahasiswa & Asistensi Dosen',
      points: ['Instalasi & troubleshooting perangkat', 'Asistensi dosen saat perkuliahan'],
      tone: 'light',
      visualMode: 'preset',
      visual: 'student',
      customSvg: '',
      imageUrl: '',
    },
    {
      id: 'pillar-2',
      index: '02',
      title: 'Infrastruktur',
      lead: 'Pemeliharaan Infrastruktur & Jaringan',
      points: ['Maintenance rutin lab komputer & bahasa', 'Penanganan jaringan & kelistrikan dasar'],
      tone: 'dark',
      visualMode: 'preset',
      visual: 'infra',
      customSvg: '',
      imageUrl: '',
    },
    {
      id: 'pillar-3',
      index: '03',
      title: 'Pengembangan SDM',
      lead: 'Pembinaan & Pengembangan Kompetensi',
      points: ['Bimbingan peserta PKL kampus', 'Pelatihan internal hardware & software'],
      tone: 'light',
      visualMode: 'preset',
      visual: 'competency',
      customSvg: '',
      imageUrl: '',
    },
  ],

  facilities: [
    {
      id: 'fac-1',
      index: '01',
      title: 'Manajemen Lab Komputer & Bahasa',
      short: 'LAB UTAMA',
      status: 'Aktif',
      capacity: 'Prioritas',
      description: 'Perawatan berkala perangkat lab komputer dan bahasa agar selalu siap praktikum.',
      highlights: ['Maintenance Berkala', 'Perangkat Siap Pakai'],
      visualMode: 'preset',
      visual: 'compute',
      customSvg: '',
      imageUrl: '',
      actionMode: 'section',
      actionLabel: 'Daftar',
      actionHref: '#daftar',
      actionNewTab: false,
    },
    {
      id: 'fac-2',
      index: '02',
      title: 'Jaringan & Kelistrikan Dasar',
      short: 'INFRASTRUKTUR',
      status: 'Siaga',
      capacity: 'Respons Cepat',
      description: 'Penanganan langsung gangguan LAN/Wi-Fi lab serta perbaikan kelistrikan ringan.',
      highlights: ['Troubleshooting LAN/Wi-Fi', 'Perbaikan Stopkontak'],
      visualMode: 'preset',
      visual: 'network',
      customSvg: '',
      imageUrl: '',
      actionMode: 'none',
      actionLabel: 'Daftar',
      actionHref: '#daftar',
      actionNewTab: false,
    },
    {
      id: 'fac-3',
      index: '03',
      title: 'Dukungan Mahasiswa & Asistensi',
      short: 'AKADEMIK',
      status: 'Aktif',
      capacity: 'Sivitas',
      description: 'Bantuan instalasi software kuliah, perbaikan laptop mahasiswa, dan asistensi dosen.',
      highlights: ['Instalasi Software', 'Asistensi Kelas'],
      visualMode: 'preset',
      visual: 'iot',
      customSvg: '',
      imageUrl: '',
      actionMode: 'section',
      actionLabel: 'Daftar',
      actionHref: '#daftar',
      actionNewTab: false,
    },
    {
      id: 'fac-4',
      index: '04',
      title: 'Pembinaan PKL & Pelatihan UPT',
      short: 'KOMPETENSI',
      status: 'Terjadwal',
      capacity: 'SDM & Magang',
      description: 'Bimbingan siswa/mahasiswa PKL serta pelatihan rutin hardware & software anggota.',
      highlights: ['Bimbingan PKL', 'Hardskill & Softskill'],
      visualMode: 'preset',
      visual: 'fabrication',
      customSvg: '',
      imageUrl: '',
      actionMode: 'section',
      actionLabel: 'Daftar',
      actionHref: '#daftar',
      actionNewTab: false,
    },
  ],

  process: {
    headingLine1: 'Ruang Lingkup',
    headingLine2: '& Pembinaan',
    description:
      'Memadukan praktik teknis lapangan dengan pengembangan kapasitas diri untuk menghasilkan layanan laboratorium yang profesional dan berintegritas.',
    steps: [
      {
        id: 'step-1',
        index: '01',
        title: 'Praktik Teknis Langsung',
        body: 'Anggota UPT terjun langsung menangani pemeliharaan laboratorium komputer, perbaikan jaringan komputer, kelistrikan dasar seperti stopkontak, serta troubleshooting dan instalasi software perangkat mahasiswa.',
        meta: 'Operasional',
      },
      {
        id: 'step-2',
        index: '02',
        title: 'Asistensi & Bimbingan Magang',
        body: 'Mendampingi dosen sebagai asisten pada waktu perkuliahan sekaligus mendidik peserta PKL yang magang di Institut Widya Pratama agar memahami standar operasional kerja kampus.',
        meta: 'Akademik & PKL',
      },
      {
        id: 'step-3',
        index: '03',
        title: 'Penguatan Hardskill & Softskill',
        body: 'Melalui pelatihan internal hardware dan software, setiap anggota dilatih menguasai keahlian teknis yang matang serta menumbuhkan rasa saling mengerti, komunikasi efektif, dan sikap bijak dalam memecahkan masalah.',
        meta: 'Pelatihan Internal',
      },
    ],
  },

  achievements: {
    description:
      'Komitmen berkelanjutan UPT Laboratorium Institut Widya Pratama dalam mendukung kesiapan perangkat, jaringan, dan layanan sivitas akademika.',
    metrics: [
      {
        id: 'metric-1',
        value: 120,
        decimals: 0,
        suffix: '+',
        label: 'Unit Komputer Terkelola',
        note: 'Maintenance rutin',
        visualMode: 'preset',
        visual: 'computers',
        customSvg: '',
        imageUrl: '',
      },
      {
        id: 'metric-2',
        value: 6,
        decimals: 0,
        suffix: '',
        label: 'Ruang Lab Komputer & Bahasa',
        note: 'Institut Widya Pratama',
        visualMode: 'preset',
        visual: 'rooms',
        customSvg: '',
        imageUrl: '',
      },
      {
        id: 'metric-3',
        value: 500,
        decimals: 0,
        suffix: '+',
        label: 'Peserta PKL & Mahasiswa Terbantu',
        note: 'Layanan & pembinaan',
        visualMode: 'preset',
        visual: 'people',
        customSvg: '',
        imageUrl: '',
      },
      {
        id: 'metric-4',
        value: 99,
        decimals: 0,
        suffix: '%',
        label: 'Kesiapan Perangkat & Jaringan',
        note: 'Operasional praktikum',
        visualMode: 'preset',
        visual: 'uptime',
        customSvg: '',
        imageUrl: '',
      },
    ],
  },

  team: [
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
    },
  ],

  organizationMembers: [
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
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
      imageUrl: '',
    },
  ],
};

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeDb(parsed) {
  if (!parsed || typeof parsed !== 'object') return cloneDeep(DEFAULT_DEMO_DB);
  return {
    navigation: {
      ...cloneDeep(DEFAULT_DEMO_DB.navigation),
      ...(parsed.navigation || {}),
      cta: {
        ...cloneDeep(DEFAULT_DEMO_DB.navigation.cta),
        ...(parsed.navigation?.cta || {}),
      },
      links: Array.isArray(parsed.navigation?.links)
        ? parsed.navigation.links
        : cloneDeep(DEFAULT_DEMO_DB.navigation.links),
    },
    about: {
      ...cloneDeep(DEFAULT_DEMO_DB.about),
      ...(parsed.about || {}),
      heroPrimaryCta: {
        ...cloneDeep(DEFAULT_DEMO_DB.about.heroPrimaryCta),
        ...(parsed.about?.heroPrimaryCta || {}),
      },
      heroSecondaryCta: {
        ...cloneDeep(DEFAULT_DEMO_DB.about.heroSecondaryCta),
        ...(parsed.about?.heroSecondaryCta || {}),
      },
    },
    pillars:
      Array.isArray(parsed.pillars) && parsed.pillars.length > 0
        ? parsed.pillars
        : cloneDeep(DEFAULT_DEMO_DB.pillars),
    facilities:
      Array.isArray(parsed.facilities) && parsed.facilities.length > 0
        ? parsed.facilities
        : cloneDeep(DEFAULT_DEMO_DB.facilities),
    process: {
      ...cloneDeep(DEFAULT_DEMO_DB.process),
      ...(parsed.process || {}),
      steps:
        Array.isArray(parsed.process?.steps) && parsed.process.steps.length > 0
          ? parsed.process.steps
          : cloneDeep(DEFAULT_DEMO_DB.process.steps),
    },
    achievements: {
      ...cloneDeep(DEFAULT_DEMO_DB.achievements),
      ...(parsed.achievements || {}),
      metrics:
        Array.isArray(parsed.achievements?.metrics) && parsed.achievements.metrics.length > 0
          ? parsed.achievements.metrics
          : cloneDeep(DEFAULT_DEMO_DB.achievements.metrics),
    },
    team:
      Array.isArray(parsed.team) && parsed.team.length > 0
        ? parsed.team
        : cloneDeep(DEFAULT_DEMO_DB.team),
    organizationMembers:
      Array.isArray(parsed.organizationMembers) && parsed.organizationMembers.length > 0
        ? parsed.organizationMembers
        : cloneDeep(DEFAULT_DEMO_DB.organizationMembers),
  };
}

let cachedDb = null;
const listeners = new Set();

function readFromStorage() {
  if (typeof window === 'undefined') return cloneDeep(DEFAULT_DEMO_DB);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDeep(DEFAULT_DEMO_DB);
    return normalizeDb(JSON.parse(raw));
  } catch {
    return cloneDeep(DEFAULT_DEMO_DB);
  }
}

function notifyListeners() {
  for (const fn of listeners) {
    fn(cachedDb);
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      cachedDb = readFromStorage();
      notifyListeners();
    }
  });
}

export function getDemoDb() {
  if (!cachedDb) {
    cachedDb = readFromStorage();
  }
  return cachedDb;
}

export function saveDemoDb(nextDb) {
  cachedDb = normalizeDb(nextDb);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedDb));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage (ukuran gambar/data mungkin terlalu besar):', err);
    }
  }
  notifyListeners();
  return cachedDb;
}

export function resetDemoDb() {
  cachedDb = cloneDeep(DEFAULT_DEMO_DB);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  notifyListeners();
  return cachedDb;
}

export function hasCustomDemoDb() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function subscribeDemoDb(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function exportDemoDbJson() {
  return JSON.stringify(getDemoDb(), null, 2);
}
