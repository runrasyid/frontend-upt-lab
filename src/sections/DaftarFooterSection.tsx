import { useState, type FormEvent } from 'react';
import { ArrowUpRightIcon, CheckIcon, ClockIcon, EnvelopeSimpleIcon, MapPinIcon, XIcon } from '@phosphor-icons/react';
import { KineticHeadline } from '../components/KineticHeadline';
import { BrandLogo } from '../components/BrandLogo';
import { useDemoDb } from '../hooks/useDemoDb';
import { isExternalHref, openSmartHref } from '../router';

export function DaftarFooterSection() {
  const { db } = useDemoDb();
  const facilities = db.facilities;
  const navLinks = db.navigation.links;
  const brandText = db.navigation.brandText || 'UPT LAB';
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(() => facilities[0]?.title ?? 'Layanan UPT');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const close = () => {
    setModalOpen(false);
    window.setTimeout(() => setSubmitted(false), 250);
  };

  return (
    <footer id="daftar" className="relative z-20 bg-canvas px-5 pt-16 pb-12 md:px-10 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[1400px]">
        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-[32px] border border-panel-dark-border bg-panel-dark px-7 py-14 text-panel-dark-ink shadow-[0_36px_80px_-34px_rgba(8,6,22,0.68)] md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(15,66,192,0.44),rgba(15,66,192,0)_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(245,196,107,0.16),rgba(245,196,107,0)_68%)]"
          />
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-panel-dark-muted uppercase">
                UPT Laboratorium &middot; Rekrutmen 2026
              </p>
              <KineticHeadline
                as="h2"
                className="display mt-4 text-[clamp(2.1rem,5vw,4.3rem)] text-panel-dark-ink"
                lines={[
                  'Siap Mengembangkan',
                  'Hardskill & Softskill',
                  <>
                    Bersama <span className="text-[#F5C46B]">UPT 2026?</span>
                  </>,
                ]}
              />
              <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-panel-dark-muted">
                Bergabunglah bersama UPT Laboratorium Institut Widya Pratama untuk mendapatkan pengalaman teknis langsung, pelatihan
                hardware dan software, serta peran aktif dalam mendukung kegiatan akademik.
              </p>
            </div>
            <div className="md:col-span-4 md:justify-self-end">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-press group inline-flex items-center gap-3 rounded-full bg-[#F5C46B] py-2.5 pr-2.5 pl-6 text-[15px] font-semibold text-[#080616] shadow-lg"
              >
                Daftar Sekarang
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#080616] text-[#F5C46B] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRightIcon size={16} weight="bold" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Minimalist Footer */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-line pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#beranda"
              onClick={(e) => openSmartHref('#beranda', { event: e })}
              className="inline-flex items-center"
            >
              <BrandLogo variant="footer" brandText={brandText} />
            </a>
            <p className="mt-3 max-w-[26rem] text-[14px] leading-relaxed text-ink-muted">
              Unit Pelaksana Teknis Laboratorium Komputer dan Bahasa Institut Widya Pratama yang mendukung operasional teknis,
              praktikum, dan pengembangan kompetensi mahasiswa.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Navigasi</p>
            <ul className="mt-4 grid gap-2.5 text-[14px] font-medium text-ink">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.newTab ? '_blank' : undefined}
                    rel={link.newTab ? 'noopener noreferrer' : undefined}
                    onClick={(e) => openSmartHref(link.href, { newTab: link.newTab, event: e })}
                    className="inline-flex items-center gap-1 transition-colors hover:text-accent-deep"
                  >
                    <span className="truncate">{link.label}</span>
                    {(link.newTab || isExternalHref(link.href)) && (
                      <ArrowUpRightIcon size={12} weight="bold" className="shrink-0 opacity-70" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Jam Operasional</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-ink-muted">
              <li className="flex items-start gap-2.5">
                <ClockIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>
                  <strong className="font-semibold text-ink">Senin &ndash; Jumat</strong> &middot; 08:00 &ndash; 17:00 WIB
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>
                  <strong className="font-semibold text-ink">Sabtu</strong> &middot; 08:00 &ndash; 13:00 WIB
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>Kampus Institut Widya Pratama</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Kontak</p>
            <a
              href="mailto:uptlab@iwima.ac.id"
              className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-accent-deep"
            >
              <EnvelopeSimpleIcon size={16} weight="bold" aria-hidden />
              uptlab@iwima.ac.id
            </a>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink-muted">UPT LABORATORIUM &middot; IWP</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
          <span>&copy; {new Date().getFullYear()} UPT Laboratorium Institut Widya Pratama. Seluruh hak cipta dilindungi.</span>
          <span>Profesional &middot; Tanggap &middot; Berkompeten</span>
        </div>
      </div>

      {/* Modal Form Pendaftaran UPT 2026 */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="daftar-title"
          onClick={close}
        >
          <div
            className="card-light w-full max-w-[480px] rounded-[28px] p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Pendaftaran Anggota</p>
                <h3 id="daftar-title" className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
                  Daftar UPT Laboratorium 2026
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Tutup jendela"
                className="grid h-9 w-9 place-items-center rounded-full bg-canvas text-ink transition-colors hover:bg-canvas-2"
              >
                <XIcon size={16} weight="bold" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-canvas p-6 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-ink text-paper">
                  <CheckIcon size={20} weight="bold" />
                </span>
                <p className="mt-4 text-[17px] font-semibold text-ink">Pendaftaran berhasil dicatat</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                  Terima kasih telah mendaftar UPT Laboratorium 2026 pada bidang{' '}
                  <strong className="text-ink">{selectedService}</strong>. Pengelola UPT akan menghubungi Anda untuk jadwal seleksi
                  dan pembekalan.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="btn-press mt-6 rounded-full bg-ink px-6 py-2.5 text-[14px] font-semibold text-paper"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 grid gap-4">
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Nama Lengkap
                  <input
                    required
                    type="text"
                    placeholder="mis. Ahmad Pratama"
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  />
                </label>
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  NIM / Program Studi
                  <input
                    required
                    type="text"
                    placeholder="mis. 24.240.0001 — Teknik Informatika"
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  />
                </label>
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Email / No. WhatsApp
                  <input
                    required
                    type="text"
                    placeholder="mis. nama@iwima.ac.id / 0812xxxx"
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  />
                </label>
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Bidang Minat Utama
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="rounded-xl border border-line bg-canvas/70 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  >
                    {facilities.map((f) => (
                      <option key={f.id} value={f.title}>
                        {f.index} &mdash; {f.title}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="submit"
                  className="btn-press mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[14.5px] font-semibold text-paper"
                >
                  Kirim Pendaftaran <ArrowUpRightIcon size={15} weight="bold" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
