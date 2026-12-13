import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COVER_PHOTO,
  WELCOME_LETTER_PARAGRAPHS,
} from '../data/anniversaryData';
import { spawnCelebrationPetals } from '../utils/effects';
import {
  ArrowRightIcon,
  EnvelopeClosedIcon,
  EnvelopeOpenIcon,
} from './Icons';
import {
  BurgundyTapeStrip,
  PressedFlowerSprig,
  RibbonGarlandBorder,
  VintagePostageStamp,
} from './ScrapbookArt';

interface Babak1GateProps {
  face: 'left' | 'right';
  envelopeOpened: boolean;
  onOpenEnvelope: () => void;
  onContinueToMemories: () => void;
}

const WEEKDAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const DECEMBER_2024_DAYS = Array.from({ length: 31 }, (_, idx) => idx + 1);

export function Babak1Gate({
  face,
  envelopeOpened,
  onOpenEnvelope,
  onContinueToMemories,
}: Babak1GateProps) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [calendarNoteActive, setCalendarNoteActive] = useState(false);

  const handleEnvelopeClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnCelebrationPetals(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onOpenEnvelope();
  };

  const handleCalendarHeartClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    spawnCelebrationPetals(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setCalendarNoteActive((prev) => !prev);
  };

  return (
    <>
      {face === 'left' && (
      <section
        aria-label="Sampul majalah anniversary"
        className="group relative min-h-full overflow-hidden flex flex-col justify-between bg-[#1c0c10] text-white"
      >
        {/* Latar Foto Full-Bleed */}
        {COVER_PHOTO && !coverFailed ? (
          <img
            src={COVER_PHOTO}
            alt="Foto sampul utama edisi dua tahun Rey dan Jeni"
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[50%_55%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#3a0f19] via-[#1c0c10] to-[#120508]"
          />
        )}

        {/* 2 Lapisan Gradasi Halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-black/65 via-black/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-black/30 via-transparent to-transparent"
        />

        {/* Masthead Atas */}
        <header className="px-5 pt-4 sm:px-6 sm:pt-5 relative z-10">
          <div className="flex items-center justify-between text-xs sm:text-sm font-display tracking-wide text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
            <span>Our</span>
            <span>Love Story</span>
            <span>Journey</span>
          </div>
          <div className="text-center mt-0.5">
            <h1 className="font-display text-[38px] sm:text-[48px] font-semibold tracking-[0.14em] leading-[0.95] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              ANNIVERSARY
            </h1>
            <p className="text-right font-display italic text-xl sm:text-2xl font-semibold tracking-wide text-[#e0485c] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] -mt-1 pr-0.5">
              Magazine
            </p>
          </div>
        </header>

        {/* Overlay Editorial Tengah Kiri & Tengah Kanan */}
        <div className="relative z-10 flex-1 flex items-center justify-between gap-3 px-5 sm:px-6 py-2">
          <div className="max-w-[46%] text-left self-start mt-4 sm:mt-6">
            <p className="font-display text-lg sm:text-xl font-semibold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
              Special Gift to
            </p>
            <p className="flex items-baseline gap-1.5 leading-none mt-0.5">
              <span className="font-display text-lg sm:text-xl font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                my
              </span>
              <span className="font-script text-4xl sm:text-[42px] text-[#ffe8ec] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                Jeni
              </span>
            </p>
            <p className="text-[11px] sm:text-xs leading-snug text-white/90 mt-1 max-w-[160px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              Who always stays and grows with me
            </p>
          </div>

          <div className="text-right self-start mt-5 sm:mt-8">
            <div className="text-[#f05368] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              <p className="font-display text-3xl sm:text-4xl font-bold leading-[0.9] tracking-tight">
                03
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold leading-[0.95] tracking-[0.06em]">
                DEC
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold leading-tight tracking-[0.12em] text-[#ffd7de]">
                2026
              </p>
            </div>
            <div className="mt-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] leading-tight text-[#ff6b7f] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              <p>TWO YEARS</p>
              <p>WITH YOU</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {face === 'right' && (
      <section
        aria-label="Kalender tanggal jadian dan amplop surat sambutan"
        className="relative min-h-full overflow-x-clip bg-[var(--s-paper-bg)] text-[var(--s-paper-text)] p-4 sm:p-6 flex flex-col justify-between"
      >
        <RibbonGarlandBorder />

        <VintagePostageStamp className="hidden sm:block absolute top-11 right-5 w-16 sm:w-20 opacity-85 rotate-6 z-10" />

        <div className="my-3 space-y-4">
          {/* Kalender Desember 2024 */}
          <div className="relative text-center">
            <PressedFlowerSprig className="absolute -bottom-2 -left-1 w-14 sm:w-16 opacity-35 -rotate-12 z-0" />
            <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--s-paper-muted)]">
              Bulan yang tidak pernah terlupakan
            </p>
            <h2 className="relative z-10 font-script text-3xl sm:text-4xl text-[var(--s-paper-text)] leading-tight mt-0.5">
              December 2024
            </h2>

            <div className="relative z-10 max-w-[320px] mx-auto mt-2">
              <div className="grid grid-cols-7 gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--s-paper-muted)] pb-1 border-b border-[var(--s-paper-border)]">
                {WEEKDAYS_ID.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-1 gap-x-1 pt-1.5 font-display text-base text-[var(--s-paper-text)] tabular-nums">
                {DECEMBER_2024_DAYS.map((day) => {
                  const isAnniversary = day === 3;
                  return (
                    <div
                      key={day}
                      className="relative flex items-center justify-center h-8"
                    >
                      {isAnniversary ? (
                        <motion.button
                          type="button"
                          onClick={handleCalendarHeartClick}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.9 }}
                          aria-pressed={calendarNoteActive}
                          aria-label="Tanggal 3 Desember 2024, hari jadi Rey dan Jeni"
                          className="relative inline-flex items-center justify-center w-8 h-8 font-bold text-[var(--s-accent-text)] rounded-full focus-visible:outline-2 focus-visible:outline-[var(--s-accent)]"
                        >
                          <svg
                            viewBox="0 0 36 34"
                            className="absolute inset-0 w-full h-full"
                            aria-hidden="true"
                          >
                            <path
                              d="M18 31 C9 24, 2 18, 2 11 C2 5.5, 6.5 2, 11.5 2 C14.5 2, 16.8 3.6, 18 6 C19.2 3.6, 21.5 2, 24.5 2 C29.5 2, 34 5.5, 34 11 C34 18, 27 24, 18 31 Z"
                              fill="var(--s-accent)"
                            />
                          </svg>
                          <span className="relative z-10 text-sm">3</span>
                        </motion.button>
                      ) : (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors duration-150 hover:bg-[var(--s-paper-tinted)]">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={calendarNoteActive ? 'active' : 'default'}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.18 }}
                  className={`font-display italic text-sm mt-2 ${
                    calendarNoteActive
                      ? 'text-[var(--s-accent)] font-semibold'
                      : 'text-[var(--s-paper-muted)]'
                  }`}
                >
                  {calendarNoteActive
                    ? '3 Desember 2024 · Hari pertama semuanya dimulai'
                    : 'Hari di mana dua langkah mulai berjalan searah.'}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Amplop Kejutan dengan Segel Lilin */}
          <div className="border-t border-[var(--s-paper-border)] pt-5">
            <div className="relative">
              <BurgundyTapeStrip className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-20 h-auto -rotate-1" />
              <AnimatePresence mode="wait">
              {!envelopeOpened ? (
                <motion.div
                  key="closed-envelope"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] p-5 text-center shadow-xs"
                >
                  <button
                    type="button"
                    onClick={handleEnvelopeClick}
                    aria-label="Ketuk segel lilin R&J untuk membuka amplop kejutan"
                    className="mx-auto mb-2.5 block rounded-full transition-transform duration-200 hover:scale-105 hover:-rotate-3 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--s-accent)]"
                  >
                    <img
                      src="/assets/decor/wax-seal-rj.png"
                      alt="Segel lilin R&J"
                      draggable={false}
                      className="wax-seal-invite w-16 h-16 object-contain select-none"
                    />
                  </button>
                  <h3 className="font-display text-2xl font-semibold text-[var(--s-paper-text)]">
                    Amplop Surat Sambutan
                  </h3>
                  <p className="text-sm text-[var(--s-paper-muted)] mt-1 max-w-sm mx-auto">
                    Buka segel lilin untuk membaca catatan pembuka dari Mas dan menyalakan lagu Komang.
                  </p>
                  <button
                    type="button"
                    onClick={handleEnvelopeClick}
                    className="group mt-4 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-sm bg-[var(--s-accent)] text-[var(--s-accent-text)] text-sm font-semibold hover:bg-[var(--s-accent-hover)] transition-all duration-150 active:scale-[0.97]"
                  >
                    <EnvelopeClosedIcon
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-6"
                      aria-hidden="true"
                    />
                    <span>Buka amplop kejutan</span>
                  </button>
                </motion.div>
              ) : (
                <motion.article
                  key="opened-letter"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  aria-label="Surat Sambutan dari Mas Rey"
                  className="rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--s-paper-border)]">
                    <div className="inline-flex items-center gap-2">
                      <EnvelopeOpenIcon className="w-4 h-4 text-[var(--s-accent)] shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xl font-semibold text-[var(--s-paper-text)]">
                        Surat Sambutan
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[var(--s-gold-on-paper)]">
                      Segel terbuka
                    </span>
                  </div>
                  {WELCOME_LETTER_PARAGRAPHS.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed text-[var(--s-paper-text)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <span className="font-script text-2xl text-[var(--s-accent)]">
                      Dari Mas Rey
                    </span>
                    <button
                      type="button"
                      onClick={onContinueToMemories}
                      className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-[var(--s-accent)] text-[var(--s-accent-text)] text-xs font-semibold hover:bg-[var(--s-accent-hover)] transition-all duration-150 active:scale-[0.97]"
                    >
                      <span>Lanjut ke Babak II</span>
                      <ArrowRightIcon
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
            </div>
          </div>
        </div>

        <RibbonGarlandBorder />
      </section>
      )}
    </>
  );
}
