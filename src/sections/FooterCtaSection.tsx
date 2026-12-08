import { useState, type FormEvent } from 'react';
import { ArrowUpRightIcon, CheckIcon, ClockIcon, EnvelopeSimpleIcon, MapPinIcon, XIcon } from '@phosphor-icons/react';
import { KineticHeadline } from '../components/KineticHeadline';
import { facilities, navLinks } from '../data/labData';
import { scrollToTarget } from '../animations/smoothScroll';

export function FooterCtaSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedLab, setSelectedLab] = useState(facilities[0].title);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const close = () => {
    setModalOpen(false);
    window.setTimeout(() => setSubmitted(false), 250);
  };

  return (
    <footer id="contact" className="relative z-20 bg-canvas px-5 pt-16 pb-12 md:px-10 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[1400px]">
        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-14 text-paper shadow-[0_36px_80px_-34px_rgba(17,18,20,0.65)] md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(126,124,168,0.34),rgba(126,124,168,0)_68%)]"
          />
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">
                UPT Laboratorium &middot; Open Booking
              </p>
              <KineticHeadline
                as="h2"
                className="display mt-4 text-[clamp(2.2rem,5.4vw,4.6rem)] text-paper"
                lines={[
                  'Ready to build your',
                  <>
                    next <span className="text-[#A8A6D6]">breakthrough?</span>
                  </>,
                ]}
              />
              <p className="mt-5 max-w-[32rem] text-[15px] leading-relaxed text-paper/68">
                Book bench hours, reserve GPU nodes or schedule a technical scoping session with our lab engineers.
              </p>
            </div>
            <div className="md:col-span-4 md:justify-self-end">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-press group inline-flex items-center gap-3 rounded-full bg-paper py-2.5 pr-2.5 pl-6 text-[15px] font-semibold text-ink shadow-lg"
              >
                Schedule a Lab Session
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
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
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#top');
              }}
              className="text-[18px] font-extrabold tracking-tight text-ink"
            >
              UPT LAB<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-[24rem] text-[14px] leading-relaxed text-ink-muted">
              Central research, high-performance computing and instrumentation unit supporting academic teams and industry
              prototyping.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Navigation</p>
            <ul className="mt-4 grid gap-2.5 text-[14px] font-medium text-ink">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(link.href);
                    }}
                    className="transition-colors hover:text-accent-deep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Operating Hours</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-ink-muted">
              <li className="flex items-start gap-2.5">
                <ClockIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>
                  <strong className="font-semibold text-ink">Mon &ndash; Fri</strong> &middot; 08:00 &ndash; 17:00 WIB
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>
                  <strong className="font-semibold text-ink">Saturday</strong> &middot; 09:00 &ndash; 13:00 WIB
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon size={16} weight="bold" className="mt-0.5 shrink-0 text-ink" aria-hidden />
                <span>Building A, Integrated Research Complex</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Contact</p>
            <a
              href="mailto:desk@uptlab.ac.id"
              className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-accent-deep"
            >
              <EnvelopeSimpleIcon size={16} weight="bold" aria-hidden />
              desk@uptlab.ac.id
            </a>
            <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink-muted">EXT. 4410 / OPS DESK</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
          <span>&copy; {new Date().getFullYear()} UPT Laboratorium. All rights reserved.</span>
          <span>Calibrated &middot; Verified &middot; Open Access</span>
        </div>
      </div>

      {/* Lightweight Session Request Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          onClick={close}
        >
          <div
            className="card-light w-full max-w-[480px] rounded-[28px] p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Lab Reservation</p>
                <h3 id="booking-title" className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
                  Schedule a Lab Session
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close modal"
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
                <p className="mt-4 text-[17px] font-semibold text-ink">Session request recorded</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                  Our operations desk will confirm calibration availability for <strong className="text-ink">{selectedLab}</strong>{' '}
                  within one working day.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="btn-press mt-6 rounded-full bg-ink px-6 py-2.5 text-[14px] font-semibold text-paper"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 grid gap-4">
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Researcher Name
                  <input
                    required
                    type="text"
                    placeholder="e.g. Dr. Rina Santoso"
                    className="rounded-xl border border-line bg-canvas/60 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  />
                </label>
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Institutional Email
                  <input
                    required
                    type="email"
                    placeholder="name@university.ac.id"
                    className="rounded-xl border border-line bg-canvas/60 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  />
                </label>
                <label className="grid gap-1.5 text-[13px] font-medium text-ink">
                  Laboratory
                  <select
                    value={selectedLab}
                    onChange={(e) => setSelectedLab(e.target.value)}
                    className="rounded-xl border border-line bg-canvas/60 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-accent-deep"
                  >
                    {facilities.map((f) => (
                      <option key={f.index} value={f.title}>
                        {f.index} &mdash; {f.title}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="submit"
                  className="btn-press mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[14.5px] font-semibold text-paper"
                >
                  Submit Request <ArrowUpRightIcon size={15} weight="bold" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
