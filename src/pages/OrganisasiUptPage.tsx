import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowLeftIcon, MoonIcon, SunIcon, UsersThreeIcon } from '@phosphor-icons/react';
import type { DemoOrgMember, OrgCategory } from '../data/demo.js';
import { AvatarIllustration } from '../components/AvatarIllustration';
import { BrandLogo } from '../components/BrandLogo';
import { useTheme } from '../hooks/useTheme';
import { useDemoDb } from '../hooks/useDemoDb';
import { navigateTo } from '../router';

const FILTER_TABS: ('Semua' | Exclude<OrgCategory, 'Kepala UPT'>)[] = [
  'Semua',
  'Admin',
  'Koordinator',
  'Teknisi',
  'Anggota',
];

function MemberCard({ member, featured = false }: { member: DemoOrgMember; featured?: boolean }) {
  return (
    <article
      className={`card-light flex items-center gap-4 rounded-[22px] p-4 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift ${
        featured ? 'md:p-5' : ''
      }`}
    >
      <div
        className={`shrink-0 overflow-hidden rounded-2xl border border-line ${
          featured ? 'h-18 w-18 md:h-20 md:w-20' : 'h-14 w-14'
        }`}
        style={{ background: member.palette.bg }}
      >
        <AvatarIllustration member={member} className="h-full w-full" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-canvas px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-accent-deep uppercase">
            {member.category}
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] text-ink-muted">{member.id}</span>
        </div>

        <h3 className={`mt-1.5 truncate font-bold tracking-tight text-ink ${featured ? 'text-[18px]' : 'text-[15.5px]'}`}>
          {member.name}
        </h3>
        <p className="truncate text-[13px] font-medium text-ink/80">{member.role}</p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-ink-muted">
          <span>{member.division}</span>
          <span aria-hidden="true">&middot;</span>
          <span className="font-mono text-[10.5px]">{member.identity}</span>
        </div>
      </div>
    </article>
  );
}

export function OrganisasiUptPage() {
  const { isDark, toggleTheme } = useTheme();
  const { db } = useDemoDb();
  const organizationMembers = db.organizationMembers;
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_TABS)[number]>('Semua');

  const headMember = useMemo(
    () => organizationMembers.find((m) => m.category === 'Kepala UPT') ?? organizationMembers[0],
    [organizationMembers],
  );

  const nonHeadMembers = useMemo(
    () => organizationMembers.filter((m) => m.category !== 'Kepala UPT'),
    [organizationMembers],
  );

  const filteredMembers = useMemo(() => {
    if (activeFilter === 'Semua') return nonHeadMembers;
    return nonHeadMembers.filter((m) => m.category === activeFilter);
  }, [activeFilter, nonHeadMembers]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: nonHeadMembers.length };
    for (const m of nonHeadMembers) {
      map[m.category] = (map[m.category] ?? 0) + 1;
    }
    return map;
  }, [nonHeadMembers]);

  const handleBackHome = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo('/');
  };

  return (
    <div className="page-wrap min-h-[100svh] bg-canvas text-ink">
      {/* Simple Top Bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 px-5 py-4 backdrop-blur-md md:px-10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={handleBackHome}
              className="glass-pill btn-press inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold text-ink"
            >
              <ArrowLeftIcon size={15} weight="bold" />
              Beranda
            </a>
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="compact" brandText={db.navigation.brandText} />
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="eyebrow hidden sm:inline">Periode 2025 / 2026</span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              aria-pressed={isDark}
              className="glass-pill btn-press grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:text-accent-deep"
            >
              {isDark ? <SunIcon size={17} weight="bold" /> : <MoonIcon size={17} weight="bold" />}
            </button>
          </div>
        </div>
      </header>

      <main className="px-5 pt-12 pb-20 md:px-10 md:pt-16 md:pb-28">
        <div className="mx-auto max-w-[1280px]">
          {/* Page Intro */}
          <div className="max-w-[42rem]">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              UPT Laboratorium &middot; Institut Widya Pratama
            </p>
            <h1 className="display mt-3 text-[clamp(2.1rem,4.6vw,3.8rem)] text-ink">
              Struktur Organisasi &amp; <span className="text-accent">Seluruh Anggota.</span>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Susunan pimpinan, staf administrasi, koordinator, teknisi, beserta seluruh anggota aktif UPT Laboratorium Komputer
              dan Bahasa.
            </p>
          </div>

          {/* Leadership Node: Kepala UPT */}
          <section aria-labelledby="pimpinan-heading" className="mt-12">
            <div className="flex flex-col items-center">
              <span id="pimpinan-heading" className="eyebrow mb-3">
                Pimpinan Unit
              </span>
              <div className="w-full max-w-[440px]">
                <MemberCard member={headMember} featured />
              </div>

              {/* Simple tree connector */}
              <div className="my-4 flex flex-col items-center" aria-hidden="true">
                <span className="h-8 w-[1.5px] bg-ink/20" />
                <span className="h-2.5 w-2.5 rounded-full border-2 border-accent-deep bg-surface" />
              </div>
            </div>
          </section>

          {/* Filter & Directory Grid */}
          <section aria-labelledby="anggota-heading" className="mt-2">
            <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-center">
              <div className="flex items-center gap-2.5">
                <UsersThreeIcon size={20} weight="bold" className="text-accent-deep" />
                <h2 id="anggota-heading" className="text-[18px] font-bold tracking-tight text-ink">
                  Jajaran Pelaksana &amp; Anggota
                </h2>
                <span className="rounded-full bg-canvas-2 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                  {organizationMembers.length} Orang
                </span>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter kategori anggota">
                {FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab)}
                      className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                        active
                          ? 'bg-ink text-paper shadow-sm'
                          : 'border border-line bg-surface text-ink-muted hover:text-ink'
                      }`}
                    >
                      {tab}{' '}
                      <span className={`ml-1 font-mono text-[10.5px] ${active ? 'opacity-80' : 'opacity-65'}`}>
                        ({counts[tab] ?? 0})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-line px-5 py-8 md:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
          <span>&copy; {new Date().getFullYear()} UPT Laboratorium Institut Widya Pratama</span>
          <a href="/" onClick={handleBackHome} className="font-semibold text-ink hover:text-accent-deep">
            &larr; Kembali ke Halaman Utama
          </a>
        </div>
      </footer>
    </div>
  );
}
