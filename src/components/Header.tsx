import { BABAK_LIST } from '../data/anniversaryData';
import { BabakNumber } from '../types/anniversary';

interface HeaderProps {
  currentBabak: BabakNumber;
  onSelectBabak: (babak: BabakNumber) => void;
}

export function Header({
  currentBabak,
  onSelectBabak,
}: HeaderProps) {
  const currentMeta = BABAK_LIST.find((b) => b.id === currentBabak) ?? BABAK_LIST[0];

  return (
    <header className="desk-chrome relative z-20 w-full shrink-0 bg-gradient-to-b from-[#240509]/75 via-[#240509]/35 to-transparent">
      <div className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onSelectBabak(1)}
            className="inline-flex items-baseline gap-2 min-h-[44px] py-1 text-left transition-opacity duration-150 hover:opacity-85 shrink-0"
            aria-label="Kembali ke halaman pertama Rey dan Jeni"
          >
            <span className="font-script text-2xl sm:text-4xl leading-none text-[var(--s-desk-text)]">
              Rey &amp; Jeni
            </span>
            <span className="hidden sm:inline text-xs font-medium tracking-[0.14em] uppercase text-[var(--s-desk-muted)]">
              Edisi Dua Tahun
            </span>
          </button>
          <span
            aria-hidden="true"
            className="hidden md:inline-block h-4 w-px bg-[var(--s-desk-border)] opacity-60"
          />
          <span className="hidden md:inline text-xs font-medium text-[var(--s-desk-muted)] truncate">
            {currentMeta.fullName}
          </span>
        </div>
      </div>
    </header>
  );
}
