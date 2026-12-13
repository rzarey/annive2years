import { BABAK_LIST } from '../data/anniversaryData';
import { BabakNumber } from '../types/anniversary';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface FooterNavProps {
  currentBabak: BabakNumber;
  isDesktop: boolean;
  displayIndex: number;
  displayCount: number;
  busy: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectBabak: (babak: BabakNumber) => void;
}

export function FooterNav({
  currentBabak,
  isDesktop,
  displayIndex,
  displayCount,
  busy,
  onPrev,
  onNext,
  onSelectBabak,
}: FooterNavProps) {
  const isFirst = displayIndex === 0;
  const isLast = displayIndex === displayCount - 1;

  return (
    <footer className="desk-chrome relative z-20 w-full shrink-0 bg-gradient-to-t from-[#240509]/75 via-[#240509]/35 to-transparent">
      <nav
        aria-label="Navigasi lembar buku"
        className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-2 pb-3 sm:pb-4 flex items-center justify-between gap-2"
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst || busy}
          aria-label={isFirst ? 'Sudah di lembar pertama' : 'Balik ke lembar sebelumnya'}
          className="group inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-4 rounded-sm border border-[var(--s-desk-border)] bg-[var(--s-desk-chrome)] text-xs sm:text-sm font-semibold text-[var(--s-desk-text)] transition-all duration-150 hover:bg-[var(--s-accent)] hover:text-[var(--s-accent-text)] hover:border-[var(--s-accent)] active:scale-[0.97] disabled:opacity-45 disabled:active:scale-100 disabled:hover:bg-[var(--s-desk-chrome)] disabled:hover:text-[var(--s-desk-text)] disabled:hover:border-[var(--s-desk-border)]"
        >
          <ArrowLeftIcon
            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-disabled:translate-x-0"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Halaman sebelumnya</span>
          <span className="sm:hidden">Sebelumnya</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <div
            className="hidden md:flex items-center gap-1.5"
            role="list"
            aria-label="Pilih babak cepat"
          >
            {BABAK_LIST.map((item) => {
              const active = item.id === currentBabak;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectBabak(item.id)}
                  disabled={busy}
                  aria-current={active ? 'page' : undefined}
                  aria-label={`Buka ${item.fullName}`}
                  className={`min-h-[44px] min-w-[36px] px-2 rounded-sm text-xs font-semibold transition-all duration-150 active:scale-95 border ${
                    active
                      ? 'bg-[var(--s-accent)] text-[var(--s-accent-text)] border-[var(--s-accent)]'
                      : 'bg-transparent text-[var(--s-desk-muted)] border-transparent hover:border-[var(--s-desk-border)] hover:text-[var(--s-desk-text)]'
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="text-xs font-semibold tracking-wider text-[var(--s-desk-text)] px-2 tabular-nums whitespace-nowrap"
          >
            {displayIndex + 1} / {displayCount}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast || busy}
          aria-label={isLast ? 'Sudah di lembar terakhir' : 'Balik ke lembar berikutnya'}
          className="group inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-4 rounded-sm border border-[var(--s-accent)] bg-[var(--s-accent)] text-xs sm:text-sm font-semibold text-[var(--s-accent-text)] transition-all duration-150 hover:bg-[var(--s-accent-hover)] active:scale-[0.97] disabled:opacity-45 disabled:active:scale-100 disabled:bg-[var(--s-desk-chrome)] disabled:text-[var(--s-desk-text)] disabled:border-[var(--s-desk-border)]"
        >
          <span className="hidden sm:inline">Halaman berikutnya</span>
          <span className="sm:hidden">Berikutnya</span>
          <ArrowRightIcon
            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-disabled:translate-x-0"
            aria-hidden="true"
          />
        </button>
      </nav>
    </footer>
  );
}
