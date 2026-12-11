import { useState, type ChangeEvent } from 'react';
import {
  ArrowCounterClockwiseIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  ChartBarIcon,
  CompassIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  ListChecksIcon,
  MoonIcon,
  PlusIcon,
  ShieldStarIcon,
  StackIcon,
  SunIcon,
  TrashIcon,
  UploadSimpleIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react';
import {
  exportDemoDbJson,
  type ActionMode,
  type AvatarKind,
  type DemoDb,
  type OrgCategory,
  type VisualMode,
} from '../data/demo.js';
import { useDemoDb } from '../hooks/useDemoDb';
import { useTheme } from '../hooks/useTheme';
import { navigateTo } from '../router';

type TabKey = 'navigasi' | 'pengertian' | 'garda' | 'layanan' | 'ruanglingkup' | 'kontribusi' | 'struktur';

const TABS: { key: TabKey; label: string; subtitle: string; icon: typeof CompassIcon }[] = [
  { key: 'navigasi', label: 'Navigasi', subtitle: 'Link menu & CTA atas', icon: CompassIcon },
  { key: 'pengertian', label: 'Pengertian UPT', subtitle: 'Hero & definisi UPT', icon: FileTextIcon },
  { key: 'garda', label: 'Garda Terdepan', subtitle: 'Kartu pilar & SVG', icon: ShieldStarIcon },
  { key: 'layanan', label: 'Layanan Teknis', subtitle: 'Kartu & pengalihan link', icon: StackIcon },
  { key: 'ruanglingkup', label: 'Ruang Lingkup', subtitle: 'Tahapan pembinaan', icon: ListChecksIcon },
  { key: 'kontribusi', label: 'Kontribusi Nyata', subtitle: 'Angka & grafik SVG', icon: ChartBarIcon },
  { key: 'struktur', label: 'Struktur (Placeholder)', subtitle: 'Pengelola & organisasi', icon: UsersThreeIcon },
];

const QUICK_HREFS = [
  { label: '#tentang', value: '#tentang' },
  { label: '#layanan', value: '#layanan' },
  { label: '#pembinaan', value: '#pembinaan' },
  { label: '#pencapaian', value: '#pencapaian' },
  { label: '#pengelola', value: '#pengelola' },
  { label: '#daftar', value: '#daftar' },
  { label: '/organisasiupt', value: '/organisasiupt' },
];

const ORG_CATEGORIES: OrgCategory[] = ['Kepala UPT', 'Admin', 'Koordinator', 'Teknisi', 'Anggota'];
const AVATAR_KINDS: AvatarKind[] = ['adrian', 'clara', 'rafi', 'nadia', 'dimas'];

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitComma(text: string): string[] {
  return text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Resize raster uploads so localStorage remains fast and under browser quota. */
async function fileToOptimizedDataUrl(file: File): Promise<string> {
  if (file.type === 'image/svg+xml') {
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Gagal membaca file SVG'));
      reader.readAsDataURL(file);
    });
  }

  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.readAsDataURL(file);
  });

  return await new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 840;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.82));
    };
    img.onerror = () => resolve(rawUrl);
    img.src = rawUrl;
  });
}

interface VisualEditorProps {
  mode: VisualMode;
  presetValue: string;
  presetOptions: { value: string; label: string }[];
  customSvg: string;
  imageUrl: string;
  onChange: (patch: { visualMode?: VisualMode; visual?: string; customSvg?: string; imageUrl?: string }) => void;
}

function VisualEditorFields({
  mode,
  presetValue,
  presetOptions,
  customSvg,
  imageUrl,
  onChange,
}: VisualEditorProps) {
  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToOptimizedDataUrl(file);
    onChange({ visualMode: 'image', imageUrl: dataUrl });
    e.target.value = '';
  };

  return (
    <div className="rounded-2xl border border-line bg-canvas/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
          Visual Kartu (SVG / Gambar)
        </span>
        <div className="flex flex-wrap gap-1">
          {(
            [
              { value: 'preset', label: 'Preset SVG' },
              { value: 'svg', label: 'Kode <svg>' },
              { value: 'image', label: 'Gambar / Foto' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ visualMode: opt.value })}
              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                mode === opt.value ? 'bg-ink text-paper' : 'bg-surface text-ink-muted hover:text-ink'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'preset' && (
        <label className="mt-3 grid gap-1.5 text-[12.5px] font-medium text-ink">
          Pilih Ilustrasi Bawaan
          <select
            value={presetValue}
            onChange={(e) => onChange({ visual: e.target.value })}
            className="rounded-xl border border-line bg-surface px-3 py-2 text-[13.5px] text-ink outline-none focus:border-accent-deep"
          >
            {presetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      )}

      {mode === 'svg' && (
        <label className="mt-3 grid gap-1.5 text-[12.5px] font-medium text-ink">
          Tempel Kode &lt;svg&gt;...&lt;/svg&gt;
          <textarea
            rows={4}
            value={customSvg}
            onChange={(e) => onChange({ customSvg: e.target.value })}
            placeholder='<svg viewBox="0 0 320 180" fill="none">...</svg>'
            className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[12px] text-ink outline-none focus:border-accent-deep"
          />
          <span className="text-[11px] text-ink-muted">
            Otomatis disesuaikan dengan ukuran bingkai kartu tanpa merusak layout. Kosongkan untuk kembali ke preset.
          </span>
        </label>
      )}

      {mode === 'image' && (
        <div className="mt-3 grid gap-2.5">
          <label className="grid gap-1.5 text-[12.5px] font-medium text-ink">
            URL Gambar atau Unggah File
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => onChange({ imageUrl: e.target.value })}
              placeholder="https://... atau unggah gambar di bawah"
              className="rounded-xl border border-line bg-surface px-3 py-2 text-[13px] text-ink outline-none focus:border-accent-deep"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] font-semibold text-ink hover:border-accent-deep">
              <UploadSimpleIcon size={14} weight="bold" />
              Pilih File Gambar
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
            {imageUrl && (
              <button
                type="button"
                onClick={() => onChange({ imageUrl: '' })}
                className="text-[12px] font-medium text-ink-muted hover:text-ink"
              >
                Hapus gambar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function DashboardPage() {
  const { db, updateDb, resetDb, isCustomized } = useDemoDb();
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabKey>('navigasi');
  const [strukturSubTab, setStrukturSubTab] = useState<'landing' | 'organisasi'>('landing');
  const [notice, setNotice] = useState<string | null>(null);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((cur) => (cur === msg ? null : cur));
    }, 2400);
  };

  const patchDb = (mutator: (draft: DemoDb) => void, message = 'Perubahan tersimpan di demo.js') => {
    updateDb((prev) => {
      const clone: DemoDb = JSON.parse(JSON.stringify(prev));
      mutator(clone);
      return clone;
    });
    flashNotice(message);
  };

  const handleExportJson = () => {
    const json = exportDemoDbJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'demo-db-upt-lab.json';
    a.click();
    URL.revokeObjectURL(url);
    flashNotice('Data demo.js berhasil diunduh sebagai JSON');
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        updateDb(parsed);
        flashNotice('Data JSON berhasil dimuat ke penyimpanan sementara');
      } catch {
        flashNotice('Format file JSON tidak valid');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Kembalikan seluruh data ke isi bawaan demo.js?')) {
      resetDb();
      flashNotice('Data dikembalikan ke default demo.js');
    }
  };

  return (
    <div className="min-h-[100svh] bg-canvas text-ink">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 px-4 py-3.5 backdrop-blur-md md:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="glass-pill btn-press inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold text-ink"
            >
              <ArrowLeftIcon size={14} weight="bold" />
              Ke Landing Page
            </button>

            <div className="flex items-center gap-2.5">
              <img
                src="/logo-upt-mark.png"
                alt="Logo UPT Laboratorium"
                width={38}
                height={20}
                className="h-7 w-auto shrink-0 object-contain"
              />
              <div>
                <p className="text-[14px] leading-tight font-bold tracking-tight text-ink">
                  Dashboard Konten UPT Lab
                </p>
                <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                  Mode: demo.js &middot; {isCustomized ? 'Data Kustom Aktif' : 'Data Default'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {notice && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5FAF8C]/15 px-3 py-1.5 text-[12px] font-semibold text-[#3C8D6B] dark:text-[#7CD0AA]">
                <CheckCircleIcon size={15} weight="bold" />
                {notice}
              </span>
            )}

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill btn-press hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-ink sm:inline-flex"
            >
              Pratinjau Tab Baru
              <ArrowUpRightIcon size={13} weight="bold" />
            </a>

            <button
              type="button"
              onClick={handleExportJson}
              title="Unduh cadangan data JSON"
              className="glass-pill btn-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-ink"
            >
              <DownloadSimpleIcon size={14} weight="bold" />
              <span className="hidden md:inline">Ekspor</span>
            </button>

            <label
              title="Muat cadangan data JSON"
              className="glass-pill btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-ink"
            >
              <UploadSimpleIcon size={14} weight="bold" />
              <span className="hidden md:inline">Impor</span>
              <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
            </label>

            <button
              type="button"
              onClick={handleReset}
              title="Reset ke data bawaan demo.js"
              className="glass-pill btn-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-ink hover:text-accent-deep"
            >
              <ArrowCounterClockwiseIcon size={14} weight="bold" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ubah tema"
              className="glass-pill btn-press grid h-9 w-9 place-items-center rounded-full text-ink"
            >
              {isDark ? <SunIcon size={16} weight="bold" /> : <MoonIcon size={16} weight="bold" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-6 md:px-8 md:py-8 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="card-light sticky top-[82px] rounded-[24px] p-3">
            <p className="px-3 pt-1 pb-2 font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Modul Halaman
            </p>
            <nav className="grid gap-1" aria-label="Kategori pengaturan">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors ${
                      active ? 'bg-ink text-paper' : 'text-ink hover:bg-canvas'
                    }`}
                  >
                    <Icon size={18} weight="bold" className={active ? 'text-paper' : 'text-accent-deep'} />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] leading-tight font-semibold">{tab.label}</p>
                      <p className={`truncate text-[11px] ${active ? 'text-paper/75' : 'text-ink-muted'}`}>
                        {tab.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="mt-3 rounded-2xl bg-canvas p-3.5 text-[11.5px] leading-relaxed text-ink-muted">
              <strong className="font-semibold text-ink">Penyimpanan Sementara:</strong> Seluruh perubahan langsung
              tersimpan melalui <code className="font-mono text-ink">demo.js</code> di browser dan menyinkronkan tab
              pratinjau secara langsung.
            </div>
          </div>
        </aside>

        {/* Active Panel */}
        <main className="lg:col-span-9">
          {/* 1. NAVIGASI */}
          {activeTab === 'navigasi' && (
            <div className="grid gap-5">
              <div className="card-light rounded-[26px] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">01 &middot; Bilah Navigasi &amp; Footer</p>
                    <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">Pengaturan Navigasi Utama</h2>
                    <p className="mt-1 text-[13.5px] text-ink-muted">
                      Mendukung anchor halaman (<code className="font-mono">#tentang</code>), rute internal (
                      <code className="font-mono">/organisasiupt</code>), maupun URL website lain (
                      <code className="font-mono">https://...</code>). Jika melebihi 5 menu, item selebihnya otomatis
                      dirapikan ke menu <em>Lainnya</em> agar navbar tetap proporsional.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      patchDb((draft) => {
                        draft.navigation.links.push({
                          id: makeId('nav'),
                          label: 'Menu Baru',
                          href: '#tentang',
                          newTab: false,
                        });
                      }, 'Menu navigasi ditambahkan')
                    }
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                  >
                    <PlusIcon size={14} weight="bold" />
                    Tambah Link
                  </button>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Teks Brand Kiri
                    <input
                      type="text"
                      value={db.navigation.brandText}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.navigation.brandText = e.target.value;
                        })
                      }
                      placeholder="UPT LAB"
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                    />
                  </label>
                </div>

                {/* Nav Links List */}
                <div className="mt-6 grid gap-3">
                  {db.navigation.links.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-line p-5 text-center text-[13.5px] text-ink-muted">
                      Belum ada item menu tengah. Klik <strong>Tambah Link</strong> untuk menambahkan navigasi.
                    </p>
                  )}

                  {db.navigation.links.map((item, idx) => (
                    <div key={item.id} className="rounded-2xl border border-line bg-canvas/55 p-4">
                      <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-4">
                          Label Menu #{idx + 1}
                          <input
                            type="text"
                            value={item.label}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.navigation.links[idx].label = e.target.value;
                              })
                            }
                            className="rounded-xl border border-line bg-surface px-3 py-2 text-[13.5px] text-ink outline-none focus:border-accent-deep"
                          />
                        </label>

                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-5">
                          Tujuan (Anchor / Rute / URL)
                          <input
                            type="text"
                            value={item.href}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.navigation.links[idx].href = e.target.value;
                              })
                            }
                            placeholder="#tentang atau https://..."
                            className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[12.5px] text-ink outline-none focus:border-accent-deep"
                          />
                        </label>

                        <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-ink">
                            <input
                              type="checkbox"
                              checked={item.newTab}
                              onChange={(e) =>
                                patchDb((draft) => {
                                  draft.navigation.links[idx].newTab = e.target.checked;
                                })
                              }
                              className="h-4 w-4 accent-accent-deep"
                            />
                            Tab Baru
                          </label>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                patchDb((draft) => {
                                  const arr = draft.navigation.links;
                                  [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                })
                              }
                              aria-label="Geser naik"
                              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface text-ink disabled:opacity-35"
                            >
                              <ArrowUpIcon size={13} weight="bold" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === db.navigation.links.length - 1}
                              onClick={() =>
                                patchDb((draft) => {
                                  const arr = draft.navigation.links;
                                  [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                                })
                              }
                              aria-label="Geser turun"
                              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface text-ink disabled:opacity-35"
                            >
                              <ArrowDownIcon size={13} weight="bold" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                patchDb((draft) => {
                                  draft.navigation.links.splice(idx, 1);
                                }, 'Menu navigasi dihapus')
                              }
                              aria-label="Hapus menu"
                              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface text-ink hover:border-red-500/40 hover:text-red-500"
                            >
                              <TrashIcon size={14} weight="bold" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] text-ink-muted uppercase">Pintasan:</span>
                        {QUICK_HREFS.map((q) => (
                          <button
                            key={q.value}
                            type="button"
                            onClick={() =>
                              patchDb((draft) => {
                                draft.navigation.links[idx].href = q.value;
                              })
                            }
                            className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10.5px] text-ink-muted transition-colors hover:text-ink"
                          >
                            {q.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right CTA Button Config */}
              <div className="card-light rounded-[26px] p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-bold tracking-tight text-ink">Tombol Aksi Kanan Navbar</h3>
                    <p className="text-[13px] text-ink-muted">
                      Dapat diarahkan ke form pendaftaran bawah (<code className="font-mono">#daftar</code>), website
                      lain, atau disembunyikan.
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-ink">
                    <input
                      type="checkbox"
                      checked={db.navigation.cta.enabled}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.navigation.cta.enabled = e.target.checked;
                        })
                      }
                      className="h-4 w-4 accent-accent-deep"
                    />
                    Tampilkan
                  </label>
                </div>

                {db.navigation.cta.enabled && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-12 sm:items-end">
                    <label className="grid gap-1 text-[12.5px] font-medium text-ink sm:col-span-4">
                      Label Tombol
                      <input
                        type="text"
                        value={db.navigation.cta.label}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.navigation.cta.label = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none focus:border-accent-deep"
                      />
                    </label>
                    <label className="grid gap-1 text-[12.5px] font-medium text-ink sm:col-span-6">
                      Tujuan / Link
                      <input
                        type="text"
                        value={db.navigation.cta.href}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.navigation.cta.href = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 font-mono text-[12.5px] text-ink outline-none focus:border-accent-deep"
                      />
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2 pb-2 text-[12.5px] font-medium text-ink sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={db.navigation.cta.newTab}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.navigation.cta.newTab = e.target.checked;
                          })
                        }
                        className="h-4 w-4 accent-accent-deep"
                      />
                      Tab Baru
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. PENGERTIAN UPT & BERANDA */}
          {activeTab === 'pengertian' && (
            <div className="grid gap-5">
              <div className="card-light rounded-[26px] p-6">
                <p className="eyebrow">02 &middot; Beranda &amp; Pengertian UPT</p>
                <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">Teks Pengertian &amp; Pengantar UPT</h2>

                <div className="mt-5 grid gap-4">
                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Label Atas Hero (Eyebrow)
                    <input
                      type="text"
                      value={db.about.heroEyebrow}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.about.heroEyebrow = e.target.value;
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                    />
                  </label>

                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Deskripsi Singkat UPT di Beranda (Hero)
                    <textarea
                      rows={3}
                      value={db.about.heroDescription}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.about.heroDescription = e.target.value;
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] leading-relaxed text-ink outline-none focus:border-accent-deep"
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-canvas/55 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-ink">Tombol Utama Hero</span>
                        <label className="inline-flex items-center gap-1.5 text-[12px]">
                          <input
                            type="checkbox"
                            checked={db.about.heroPrimaryCta.enabled}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.about.heroPrimaryCta.enabled = e.target.checked;
                              })
                            }
                            className="h-4 w-4 accent-accent-deep"
                          />
                          Aktif
                        </label>
                      </div>
                      <div className="mt-3 grid gap-2">
                        <input
                          type="text"
                          value={db.about.heroPrimaryCta.label}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.about.heroPrimaryCta.label = e.target.value;
                            })
                          }
                          placeholder="Label tombol"
                          className="rounded-xl border border-line bg-surface px-3 py-2 text-[13px] text-ink outline-none"
                        />
                        <input
                          type="text"
                          value={db.about.heroPrimaryCta.href}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.about.heroPrimaryCta.href = e.target.value;
                            })
                          }
                          placeholder="#daftar atau https://..."
                          className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[12px] text-ink outline-none"
                        />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line bg-canvas/55 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-ink">Tombol Sekunder Hero</span>
                        <label className="inline-flex items-center gap-1.5 text-[12px]">
                          <input
                            type="checkbox"
                            checked={db.about.heroSecondaryCta.enabled}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.about.heroSecondaryCta.enabled = e.target.checked;
                              })
                            }
                            className="h-4 w-4 accent-accent-deep"
                          />
                          Aktif
                        </label>
                      </div>
                      <div className="mt-3 grid gap-2">
                        <input
                          type="text"
                          value={db.about.heroSecondaryCta.label}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.about.heroSecondaryCta.label = e.target.value;
                            })
                          }
                          placeholder="Label tombol"
                          className="rounded-xl border border-line bg-surface px-3 py-2 text-[13px] text-ink outline-none"
                        />
                        <input
                          type="text"
                          value={db.about.heroSecondaryCta.href}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.about.heroSecondaryCta.href = e.target.value;
                            })
                          }
                          placeholder="#tentang"
                          className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[12px] text-ink outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Pita Bidang Operasional Berjalan (Pisahkan dengan koma)
                    <input
                      type="text"
                      value={db.about.divisions.join(', ')}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.about.divisions = splitComma(e.target.value);
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[13.5px] text-ink outline-none focus:border-accent-deep"
                    />
                  </label>
                </div>
              </div>

              <div className="card-light rounded-[26px] p-6">
                <h3 className="text-[18px] font-bold tracking-tight text-ink">Pengertian &amp; Peran Strategis UPT</h3>
                <div className="mt-4 grid gap-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                      Judul Seksi Tentang (Baris 1)
                      <input
                        type="text"
                        value={db.about.tentangLine1}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.about.tentangLine1 = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] text-ink outline-none focus:border-accent-deep"
                      />
                    </label>
                    <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                      Judul Seksi Tentang (Baris 2)
                      <input
                        type="text"
                        value={db.about.tentangLine2}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.about.tentangLine2 = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] text-ink outline-none focus:border-accent-deep"
                      />
                    </label>
                  </div>

                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Paragraf Pengertian UPT (Teks Animasi Scroll)
                    <textarea
                      rows={4}
                      value={db.about.uptDefinition}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.about.uptDefinition = e.target.value;
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] leading-relaxed text-ink outline-none focus:border-accent-deep"
                    />
                  </label>

                  <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                    Kata Kunci Berwarna Aksen (Pisahkan dengan koma, huruf kecil)
                    <input
                      type="text"
                      value={db.about.uptHighlights.join(', ')}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.about.uptHighlights = splitComma(e.target.value).map((w) => w.toLowerCase());
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none focus:border-accent-deep"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* 3. GARDA TERDEPAN */}
          {activeTab === 'garda' && (
            <div className="grid gap-5">
              <div className="card-light flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-6">
                <div>
                  <p className="eyebrow">03 &middot; Kartu Garda Terdepan</p>
                  <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">Visual SVG/Gambar, Judul &amp; Ceklis</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    patchDb((draft) => {
                      const nextNum = String(draft.pillars.length + 1).padStart(2, '0');
                      draft.pillars.push({
                        id: makeId('pillar'),
                        index: nextNum,
                        title: 'Pilar Baru',
                        lead: 'Judul Pilar Baru UPT',
                        points: ['Poin keunggulan pertama', 'Poin keunggulan kedua'],
                        tone: 'light',
                        visualMode: 'preset',
                        visual: 'student',
                        customSvg: '',
                        imageUrl: '',
                      });
                    }, 'Kartu Garda Terdepan ditambahkan')
                  }
                  className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                >
                  <PlusIcon size={14} weight="bold" />
                  Tambah Kartu
                </button>
              </div>

              {db.pillars.map((pillar, idx) => (
                <div key={pillar.id} className="card-light rounded-[26px] p-6">
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
                      Kartu #{idx + 1} &middot; {pillar.title}
                    </span>
                    {db.pillars.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          patchDb((draft) => {
                            draft.pillars.splice(idx, 1);
                          }, 'Kartu Garda Terdepan dihapus')
                        }
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-muted hover:text-red-500"
                      >
                        <TrashIcon size={14} weight="bold" /> Hapus
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid gap-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Nomor
                        <input
                          type="text"
                          value={pillar.index}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.pillars[idx].index = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Label Atas
                        <input
                          type="text"
                          value={pillar.title}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.pillars[idx].title = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Tema Kartu
                        <select
                          value={pillar.tone}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.pillars[idx].tone = e.target.value as 'light' | 'dark';
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        >
                          <option value="light">Terang (Surface)</option>
                          <option value="dark">Gelap (Highlight)</option>
                        </select>
                      </label>
                    </div>

                    <VisualEditorFields
                      mode={pillar.visualMode}
                      presetValue={pillar.visual}
                      presetOptions={[
                        { value: 'student', label: 'Ilustrasi Layanan Mahasiswa & Laptop' },
                        { value: 'infra', label: 'Ilustrasi Infrastruktur & Jaringan' },
                        { value: 'competency', label: 'Ilustrasi Pembinaan & Kompetensi' },
                      ]}
                      customSvg={pillar.customSvg}
                      imageUrl={pillar.imageUrl}
                      onChange={(patch) =>
                        patchDb((draft) => {
                          Object.assign(draft.pillars[idx], patch);
                        })
                      }
                    />

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Judul Kartu
                      <input
                        type="text"
                        value={pillar.lead}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.pillars[idx].lead = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] font-semibold text-ink outline-none"
                      />
                    </label>

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Daftar Poin Ceklis Bawah (Satu poin per baris)
                      <textarea
                        rows={3}
                        value={pillar.points.join('\n')}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.pillars[idx].points = splitLines(e.target.value);
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. LAYANAN TEKNIS */}
          {activeTab === 'layanan' && (
            <div className="grid gap-5">
              <div className="card-light flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-6">
                <div>
                  <p className="eyebrow">04 &middot; Kartu Layanan Teknis</p>
                  <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">
                    Konten Kartu &amp; Mode Tombol Layanan
                  </h2>
                  <p className="mt-1 text-[13.5px] text-ink-muted">
                    Setiap kartu dapat diatur tanpa tombol (sekadar info/layanan fisik), dialihkan ke website lain,
                    atau diarahkan ke seksi pendaftaran.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    patchDb((draft) => {
                      const nextNum = String(draft.facilities.length + 1).padStart(2, '0');
                      draft.facilities.push({
                        id: makeId('fac'),
                        index: nextNum,
                        title: 'Layanan Baru UPT',
                        short: 'LAYANAN',
                        status: 'Aktif',
                        capacity: 'Prioritas',
                        description: 'Deskripsi singkat layanan laboratorium.',
                        highlights: ['Poin Utama 1', 'Poin Utama 2'],
                        visualMode: 'preset',
                        visual: 'compute',
                        customSvg: '',
                        imageUrl: '',
                        actionMode: 'none',
                        actionLabel: 'Buka Portal',
                        actionHref: 'https://',
                        actionNewTab: true,
                      });
                    }, 'Kartu layanan ditambahkan')
                  }
                  className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                >
                  <PlusIcon size={14} weight="bold" />
                  Tambah Layanan
                </button>
              </div>

              {db.facilities.map((fac, idx) => (
                <div key={fac.id} className="card-light rounded-[26px] p-6">
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
                      Layanan #{idx + 1} &middot; {fac.title}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          patchDb((draft) => {
                            const arr = draft.facilities;
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                          })
                        }
                        className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-canvas text-ink disabled:opacity-35"
                      >
                        <ArrowUpIcon size={13} weight="bold" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === db.facilities.length - 1}
                        onClick={() =>
                          patchDb((draft) => {
                            const arr = draft.facilities;
                            [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                          })
                        }
                        className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-canvas text-ink disabled:opacity-35"
                      >
                        <ArrowDownIcon size={13} weight="bold" />
                      </button>
                      {db.facilities.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            patchDb((draft) => {
                              draft.facilities.splice(idx, 1);
                            }, 'Kartu layanan dihapus')
                          }
                          className="inline-flex items-center gap-1 pl-2 text-[12px] font-semibold text-ink-muted hover:text-red-500"
                        >
                          <TrashIcon size={14} weight="bold" /> Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Nomor
                        <input
                          type="text"
                          value={fac.index}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.facilities[idx].index = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Kategori Singkat
                        <input
                          type="text"
                          value={fac.short}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.facilities[idx].short = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[13px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Badge Status
                        <input
                          type="text"
                          value={fac.status}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.facilities[idx].status = e.target.value;
                            })
                          }
                          placeholder="Aktif / Siaga / Terjadwal"
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        />
                      </label>
                    </div>

                    <VisualEditorFields
                      mode={fac.visualMode}
                      presetValue={fac.visual}
                      presetOptions={[
                        { value: 'compute', label: 'Diagram Unit Workstation Lab' },
                        { value: 'network', label: 'Diagram Jaringan & Kelistrikan (Gelap)' },
                        { value: 'iot', label: 'Diagram Dukungan & Asistensi Akademik' },
                        { value: 'fabrication', label: 'Diagram Modul Kompetensi & PKL' },
                      ]}
                      customSvg={fac.customSvg}
                      imageUrl={fac.imageUrl}
                      onChange={(patch) =>
                        patchDb((draft) => {
                          Object.assign(draft.facilities[idx], patch);
                        })
                      }
                    />

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Judul Layanan
                      <input
                        type="text"
                        value={fac.title}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.facilities[idx].title = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] font-semibold text-ink outline-none"
                      />
                    </label>

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Deskripsi Ringkas (Disarankan 1 kalimat pendek)
                      <textarea
                        rows={2}
                        value={fac.description}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.facilities[idx].description = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                      />
                    </label>

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Chip Poin Bawah (Pisahkan dengan koma)
                      <input
                        type="text"
                        value={fac.highlights.join(', ')}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.facilities[idx].highlights = splitComma(e.target.value);
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                      />
                    </label>

                    {/* Action Mode Box */}
                    <div className="rounded-2xl border border-line bg-canvas/60 p-4">
                      <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                        Tombol Aksi Pojok Kanan Bawah Kartu
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {(
                          [
                            { value: 'none', label: 'Tanpa Tombol (Sekadar Informasi / Dunia Nyata)' },
                            { value: 'external', label: 'Alihkan ke Website / Link Lain' },
                            { value: 'section', label: 'Arahkan ke Seksi Halaman (#daftar)' },
                          ] as { value: ActionMode; label: string }[]
                        ).map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              patchDb((draft) => {
                                draft.facilities[idx].actionMode = opt.value;
                                if (opt.value === 'section' && !draft.facilities[idx].actionHref.startsWith('#')) {
                                  draft.facilities[idx].actionHref = '#daftar';
                                  draft.facilities[idx].actionLabel = draft.facilities[idx].actionLabel || 'Daftar';
                                }
                              })
                            }
                            className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                              fac.actionMode === opt.value
                                ? 'bg-ink text-paper'
                                : 'bg-surface text-ink-muted hover:text-ink'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {fac.actionMode !== 'none' && (
                        <div className="mt-3.5 grid gap-3 sm:grid-cols-12 sm:items-end">
                          <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-4">
                            Teks Tombol
                            <input
                              type="text"
                              value={fac.actionLabel}
                              onChange={(e) =>
                                patchDb((draft) => {
                                  draft.facilities[idx].actionLabel = e.target.value;
                                })
                              }
                              placeholder={fac.actionMode === 'external' ? 'Kunjungi Website' : 'Daftar'}
                              className="rounded-xl border border-line bg-surface px-3 py-2 text-[13px] text-ink outline-none"
                            />
                          </label>

                          <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-6">
                            {fac.actionMode === 'external' ? 'URL Website Tujuan' : 'Target Seksi (#daftar, dll.)'}
                            <input
                              type="text"
                              value={fac.actionHref}
                              onChange={(e) =>
                                patchDb((draft) => {
                                  draft.facilities[idx].actionHref = e.target.value;
                                })
                              }
                              placeholder={fac.actionMode === 'external' ? 'https://...' : '#daftar'}
                              className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[12.5px] text-ink outline-none"
                            />
                          </label>

                          {fac.actionMode === 'external' && (
                            <label className="inline-flex cursor-pointer items-center gap-1.5 pb-2 text-[12px] font-medium text-ink sm:col-span-2">
                              <input
                                type="checkbox"
                                checked={fac.actionNewTab}
                                onChange={(e) =>
                                  patchDb((draft) => {
                                    draft.facilities[idx].actionNewTab = e.target.checked;
                                  })
                                }
                                className="h-4 w-4 accent-accent-deep"
                              />
                              Tab Baru
                            </label>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. RUANG LINGKUP */}
          {activeTab === 'ruanglingkup' && (
            <div className="grid gap-5">
              <div className="card-light rounded-[26px] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="eyebrow">05 &middot; Ruang Lingkup &amp; Pembinaan</p>
                    <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">Tahapan &amp; Fokus Operasional</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      patchDb((draft) => {
                        const nextNum = String(draft.process.steps.length + 1).padStart(2, '0');
                        draft.process.steps.push({
                          id: makeId('step'),
                          index: nextNum,
                          title: 'Tahap Pembinaan Baru',
                          body: 'Penjelasan singkat mengenai fokus kegiatan operasional atau pelatihan.',
                          meta: 'Operasional',
                        });
                      }, 'Tahap Ruang Lingkup ditambahkan')
                    }
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                  >
                    <PlusIcon size={14} weight="bold" />
                    Tambah Tahap
                  </button>
                </div>

                <div className="mt-4 grid gap-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Judul Baris 1
                      <input
                        type="text"
                        value={db.process.headingLine1}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.process.headingLine1 = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] text-ink outline-none"
                      />
                    </label>
                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Judul Baris 2
                      <input
                        type="text"
                        value={db.process.headingLine2}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.process.headingLine2 = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] text-ink outline-none"
                      />
                    </label>
                  </div>

                  <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                    Deskripsi Pengantar Kiri
                    <textarea
                      rows={2}
                      value={db.process.description}
                      onChange={(e) =>
                        patchDb((draft) => {
                          draft.process.description = e.target.value;
                        })
                      }
                      className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                    />
                  </label>
                </div>
              </div>

              {db.process.steps.map((step, idx) => (
                <div key={step.id} className="card-light rounded-[26px] p-6">
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
                      Tahap #{idx + 1}
                    </span>
                    {db.process.steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          patchDb((draft) => {
                            draft.process.steps.splice(idx, 1);
                          }, 'Tahap dihapus')
                        }
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-muted hover:text-red-500"
                      >
                        <TrashIcon size={14} weight="bold" /> Hapus
                      </button>
                    )}
                  </div>

                  <div className="mt-4 grid gap-3">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Nomor
                        <input
                          type="text"
                          value={step.index}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.process.steps[idx].index = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink sm:col-span-2">
                        Label Kategori Kanan Atas
                        <input
                          type="text"
                          value={step.meta}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.process.steps[idx].meta = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        />
                      </label>
                    </div>

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Judul Tahap
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.process.steps[idx].title = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[14px] font-semibold text-ink outline-none"
                      />
                    </label>

                    <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                      Isi Penjelasan
                      <textarea
                        rows={3}
                        value={step.body}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.process.steps[idx].body = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. KONTRIBUSI NYATA */}
          {activeTab === 'kontribusi' && (
            <div className="grid gap-5">
              <div className="card-light rounded-[26px] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="eyebrow">06 &middot; Kontribusi Nyata</p>
                    <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">Kartu Angka &amp; Grafik SVG</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      patchDb((draft) => {
                        draft.achievements.metrics.push({
                          id: makeId('metric'),
                          value: 10,
                          decimals: 0,
                          suffix: '+',
                          label: 'Capaian Baru',
                          note: 'UPT Laboratorium',
                          visualMode: 'preset',
                          visual: 'computers',
                          customSvg: '',
                          imageUrl: '',
                        });
                      }, 'Kartu metrik ditambahkan')
                    }
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                  >
                    <PlusIcon size={14} weight="bold" />
                    Tambah Metrik
                  </button>
                </div>

                <label className="mt-4 grid gap-1.5 text-[13px] font-medium text-ink">
                  Deskripsi Kanan Atas Seksi
                  <textarea
                    rows={2}
                    value={db.achievements.description}
                    onChange={(e) =>
                      patchDb((draft) => {
                        draft.achievements.description = e.target.value;
                      })
                    }
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2 text-[13.5px] text-ink outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {db.achievements.metrics.map((metric, idx) => (
                  <div key={metric.id} className="card-light rounded-[26px] p-5">
                    <div className="flex items-center justify-between border-b border-line pb-3">
                      <span className="font-mono text-[11.5px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
                        Metrik #{idx + 1}
                      </span>
                      {db.achievements.metrics.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            patchDb((draft) => {
                              draft.achievements.metrics.splice(idx, 1);
                            }, 'Metrik dihapus')
                          }
                          className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-muted hover:text-red-500"
                        >
                          <TrashIcon size={13} weight="bold" /> Hapus
                        </button>
                      )}
                    </div>

                    <div className="mt-3.5 grid gap-3">
                      <div className="grid grid-cols-3 gap-2.5">
                        <label className="col-span-2 grid gap-1 text-[12px] font-medium text-ink">
                          Angka
                          <input
                            type="number"
                            step="any"
                            value={metric.value}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.achievements.metrics[idx].value = parseFloat(e.target.value) || 0;
                              })
                            }
                            className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[14px] text-ink outline-none"
                          />
                        </label>
                        <label className="grid gap-1 text-[12px] font-medium text-ink">
                          Akhiran
                          <input
                            type="text"
                            value={metric.suffix}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.achievements.metrics[idx].suffix = e.target.value;
                              })
                            }
                            placeholder="+ / %"
                            className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[14px] text-ink outline-none"
                          />
                        </label>
                      </div>

                      <label className="grid gap-1 text-[12px] font-medium text-ink">
                        Label Capaian
                        <input
                          type="text"
                          value={metric.label}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.achievements.metrics[idx].label = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] font-semibold text-ink outline-none"
                        />
                      </label>

                      <label className="grid gap-1 text-[12px] font-medium text-ink">
                        Catatan Kecil Atas
                        <input
                          type="text"
                          value={metric.note}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.achievements.metrics[idx].note = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13px] text-ink outline-none"
                        />
                      </label>

                      <VisualEditorFields
                        mode={metric.visualMode}
                        presetValue={metric.visual}
                        presetOptions={[
                          { value: 'computers', label: 'Klaster Unit Komputer' },
                          { value: 'rooms', label: 'Denah 6 Ruang Lab' },
                          { value: 'people', label: 'Grafik Pertumbuhan Mahasiswa & PKL' },
                          { value: 'uptime', label: 'Cincin & Sinyal Kesiapan 99%' },
                        ]}
                        customSvg={metric.customSvg}
                        imageUrl={metric.imageUrl}
                        onChange={(patch) =>
                          patchDb((draft) => {
                            Object.assign(draft.achievements.metrics[idx], patch);
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. STRUKTUR PLACEHOLDER */}
          {activeTab === 'struktur' && (
            <div className="grid gap-5">
              <div className="card-light rounded-[26px] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow">07 &middot; Struktur Pengelola (Placeholder Sementara)</p>
                    <h2 className="mt-1 text-[22px] font-bold tracking-tight text-ink">
                      5 Kartu Landing Page &amp; Anggota Organisasi
                    </h2>
                  </div>

                  <div className="flex rounded-full border border-line bg-canvas p-1">
                    <button
                      type="button"
                      onClick={() => setStrukturSubTab('landing')}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        strukturSubTab === 'landing' ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      5 Kartu Landing Page
                    </button>
                    <button
                      type="button"
                      onClick={() => setStrukturSubTab('organisasi')}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        strukturSubTab === 'organisasi' ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      Halaman /organisasiupt ({db.organizationMembers.length})
                    </button>
                  </div>
                </div>
              </div>

              {strukturSubTab === 'landing' &&
                db.team.map((member, idx) => (
                  <div key={member.id} className="card-light rounded-[26px] p-6">
                    <span className="font-mono text-[11.5px] font-semibold tracking-[0.14em] text-accent-deep uppercase">
                      Kartu #{member.id} &middot; {member.category}
                    </span>

                    <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Nama &amp; Gelar
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].name = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Jabatan
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].role = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Kategori Peran
                        <select
                          value={member.category}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].category = e.target.value as OrgCategory;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        >
                          {ORG_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Email
                        <input
                          type="text"
                          value={member.email}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].email = e.target.value;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 font-mono text-[12.5px] text-ink outline-none"
                        />
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        Ilustrasi Avatar Bawaan
                        <select
                          value={member.avatar}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].avatar = e.target.value as AvatarKind;
                            })
                          }
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13.5px] text-ink outline-none"
                        >
                          {AVATAR_KINDS.map((av) => (
                            <option key={av} value={av}>
                              Preset {av}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="grid gap-1 text-[12.5px] font-medium text-ink">
                        URL Foto (Opsional)
                        <input
                          type="text"
                          value={member.imageUrl ?? ''}
                          onChange={(e) =>
                            patchDb((draft) => {
                              draft.team[idx].imageUrl = e.target.value;
                            })
                          }
                          placeholder="Kosongkan untuk avatar vektor"
                          className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[12.5px] text-ink outline-none"
                        />
                      </label>
                    </div>

                    <label className="mt-3 grid gap-1 text-[12.5px] font-medium text-ink">
                      Deskripsi Tugas (Sisi Belakang Kartu)
                      <textarea
                        rows={2}
                        value={member.bio}
                        onChange={(e) =>
                          patchDb((draft) => {
                            draft.team[idx].bio = e.target.value;
                          })
                        }
                        className="rounded-xl border border-line bg-canvas/70 px-3 py-2 text-[13px] text-ink outline-none"
                      />
                    </label>
                  </div>
                ))}

              {strukturSubTab === 'organisasi' && (
                <div className="grid gap-4">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        patchDb((draft) => {
                          const nextIdx = String(draft.organizationMembers.length + 1).padStart(3, '0');
                          draft.organizationMembers.push({
                            id: `UPT-${nextIdx}`,
                            name: '[Nama Anggota Baru]',
                            identity: 'NIM. [Placeholder]',
                            role: 'Anggota UPT',
                            category: 'Anggota',
                            division: 'Lab Komputer',
                            period: '2025 / 2026',
                            status: 'Aktif',
                            avatar: 'dimas',
                            palette: {
                              bg: '#EAE2CE',
                              skin: '#D7A179',
                              hair: '#1F1D24',
                              top: '#3E4A59',
                              accent: '#8A7950',
                            },
                            imageUrl: '',
                          });
                        }, 'Anggota placeholder ditambahkan')
                      }
                      className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper"
                    >
                      <PlusIcon size={14} weight="bold" />
                      Tambah Anggota
                    </button>
                  </div>

                  {db.organizationMembers.map((m, idx) => (
                    <div key={m.id} className="card-light rounded-[22px] p-4">
                      <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-3">
                          Nama ({m.id})
                          <input
                            type="text"
                            value={m.name}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.organizationMembers[idx].name = e.target.value;
                              })
                            }
                            className="rounded-xl border border-line bg-canvas/70 px-3 py-1.5 text-[13px] text-ink outline-none"
                          />
                        </label>
                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-2">
                          Kategori
                          <select
                            value={m.category}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.organizationMembers[idx].category = e.target.value as OrgCategory;
                              })
                            }
                            className="rounded-xl border border-line bg-canvas/70 px-2.5 py-1.5 text-[13px] text-ink outline-none"
                          >
                            {ORG_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-3">
                          Jabatan
                          <input
                            type="text"
                            value={m.role}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.organizationMembers[idx].role = e.target.value;
                              })
                            }
                            className="rounded-xl border border-line bg-canvas/70 px-3 py-1.5 text-[13px] text-ink outline-none"
                          />
                        </label>
                        <label className="grid gap-1 text-[12px] font-medium text-ink sm:col-span-3">
                          Divisi / Bidang
                          <input
                            type="text"
                            value={m.division}
                            onChange={(e) =>
                              patchDb((draft) => {
                                draft.organizationMembers[idx].division = e.target.value;
                              })
                            }
                            className="rounded-xl border border-line bg-canvas/70 px-3 py-1.5 text-[13px] text-ink outline-none"
                          />
                        </label>
                        <div className="flex justify-end sm:col-span-1">
                          {db.organizationMembers.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                patchDb((draft) => {
                                  draft.organizationMembers.splice(idx, 1);
                                }, 'Anggota dihapus')
                              }
                              aria-label="Hapus anggota"
                              className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-canvas text-ink hover:text-red-500"
                            >
                              <TrashIcon size={14} weight="bold" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
