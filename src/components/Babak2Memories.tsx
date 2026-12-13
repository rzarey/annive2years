import { useState } from 'react';
import { POLAROIDS, TIMELINE_PHASES } from '../data/anniversaryData';
import { PolaroidItem } from '../types/anniversary';
import { CameraIcon } from './Icons';
import {
  BurgundyTapeStrip,
  FloralCornerCluster,
  GoldPaperclip,
  PressedFlowerSprig,
  TornPaperCard,
  TranslucentRoseWatermark,
  VinylRecordDisc,
  WashiTapeStrip,
} from './ScrapbookArt';

interface Babak2MemoriesProps {
  mode: 'timeline' | 'snapshot';
  snapshotIndex?: number;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

function MapPinMarker({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 36"
      className={`w-6 h-8 drop-shadow-sm ${className}`}
      aria-hidden="true"
    >
      <path
        d="M14 2 C7.4 2 2 7.4 2 14 C2 22.8 14 34 14 34 C14 34 26 22.8 26 14 C26 7.4 20.6 2 14 2 Z"
        fill="var(--s-accent)"
        stroke="var(--s-gold-on-wine)"
        strokeWidth="1.6"
      />
      <path
        d="M14 19.2 C11.4 17.2 9.5 15.4 9.5 13.2 C9.5 11.6 10.7 10.4 12.2 10.4 C13.1 10.4 13.7 10.9 14 11.5 C14.3 10.9 14.9 10.4 15.8 10.4 C17.3 10.4 18.5 11.6 18.5 13.2 C18.5 15.4 16.6 17.2 14 19.2 Z"
        fill="var(--s-wine-text)"
      />
    </svg>
  );
}

function WindingRoadBackdrop() {
  return (
    <>
      {/* Jalur berliku S-curve untuk tablet & desktop */}
      <svg
        viewBox="0 0 400 560"
        preserveAspectRatio="none"
        className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M 200 18 C 315 95, 315 155, 200 210 C 85 265, 85 330, 200 390 C 310 445, 300 500, 200 545"
          fill="none"
          stroke="var(--s-gold-on-wine)"
          strokeOpacity="0.32"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M 200 18 C 315 95, 315 155, 200 210 C 85 265, 85 330, 200 390 C 310 445, 300 500, 200 545"
          fill="none"
          stroke="#3a0c12"
          strokeWidth="32"
          strokeLinecap="round"
        />
        <path
          d="M 200 18 C 315 95, 315 155, 200 210 C 85 265, 85 330, 200 390 C 310 445, 300 500, 200 545"
          fill="none"
          stroke="var(--s-gold-on-wine)"
          strokeOpacity="0.65"
          strokeWidth="1.75"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      {/* Jalur vertikal rapi di sisi kiri untuk mobile */}
      <svg
        viewBox="0 0 32 400"
        preserveAspectRatio="none"
        className="sm:hidden absolute left-1.5 top-2 bottom-2 w-7 h-[calc(100%-16px)] pointer-events-none"
        aria-hidden="true"
      >
        <line
          x1="16"
          y1="8"
          x2="16"
          y2="392"
          stroke="var(--s-gold-on-wine)"
          strokeOpacity="0.32"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="8"
          x2="16"
          y2="392"
          stroke="#3a0c12"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="8"
          x2="16"
          y2="392"
          stroke="var(--s-gold-on-wine)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}

function SnapshotPhotoSlot({
  item,
  index,
  darkPlaceholder = false,
}: {
  item: PolaroidItem;
  index: number;
  darkPlaceholder?: boolean;
}) {
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>(
    item.img ? 'loading' : 'error'
  );
  const slotLabel = `Foto ${String(index + 1).padStart(2, '0')}`;

  if (!item.img || imgStatus === 'error') {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center gap-2 ${
          darkPlaceholder ? 'bg-[#261b1e]' : 'bg-[var(--s-paper-tinted)]'
        }`}
      >
        <CameraIcon
          className={`w-7 h-7 ${
            darkPlaceholder ? 'text-[var(--s-gold-on-wine)]/80' : 'text-[var(--s-paper-muted)]/75'
          }`}
          aria-hidden="true"
        />
        <span
          className={`font-display text-xs font-semibold tracking-[0.14em] uppercase ${
            darkPlaceholder ? 'text-[var(--s-gold-on-wine)]/90' : 'text-[var(--s-paper-muted)]'
          }`}
        >
          {slotLabel}
        </span>
      </div>
    );
  }

  return (
    <>
      {imgStatus === 'loading' && (
        <div
          className={`absolute inset-0 flex items-center justify-center text-xs font-medium ${
            darkPlaceholder ? 'text-[var(--s-wine-muted)]' : 'text-[var(--s-paper-muted)]'
          }`}
        >
          Memuat foto...
        </div>
      )}
      <img
        src={item.img}
        alt={item.title}
        style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
        onLoad={() => setImgStatus('loaded')}
        onError={() => setImgStatus('error')}
        className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.02] ${
          imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

function getSnapshotAspectClass(orientation?: PolaroidItem['orientation']): string {
  if (orientation === 'portrait') return 'aspect-[3/4]';
  if (orientation === 'square') return 'aspect-square';
  return 'aspect-[4/3]';
}

function SinglePolaroidFeature({ item, index }: { item: PolaroidItem; index: number }) {
  const [tapped, setTapped] = useState(false);
  const isEven = index % 2 === 0;
  const maxWidthClass =
    item.orientation === 'portrait' ? 'max-w-[290px] sm:max-w-[300px]' : 'max-w-[380px]';
  const aspectClass = getSnapshotAspectClass(item.orientation);
  const tiltClass = tapped
    ? isEven
      ? 'rotate-[1.2deg]'
      : '-rotate-[1.2deg]'
    : isEven
      ? 'sm:-rotate-[0.8deg]'
      : 'sm:rotate-[0.8deg]';

  return (
    <article
      onClick={() => setTapped((prev) => !prev)}
      className={`group relative w-full ${maxWidthClass} mx-auto pt-2.5 cursor-pointer transition-transform duration-300 ease-out hover:rotate-0 focus-within:rotate-0 active:scale-[0.99] ${tiltClass}`}
    >
      <WashiTapeStrip className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-20 w-28 sm:w-32 h-auto -rotate-2" />
      <GoldPaperclip className="absolute -top-3 left-4 w-6 sm:w-7 h-auto -rotate-12 z-30 group-hover:-rotate-6" />

      <div className="rounded-xs bg-[var(--s-paper-elevated)] border border-[var(--s-paper-border)] p-3.5 sm:p-4 pb-4 shadow-[var(--c-polaroid-shadow)] transition-shadow duration-300 group-hover:shadow-xl">
        <div
          className={`relative w-full ${aspectClass} bg-[var(--s-paper-tinted)] overflow-hidden border border-[var(--s-paper-border)]/75`}
        >
          <SnapshotPhotoSlot item={item} index={index} />
        </div>

        <div className="mt-3.5 text-center sm:text-left">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--s-paper-text)] leading-snug">
            {item.title}
          </h3>
          <p className="font-display italic text-sm sm:text-base text-[var(--s-paper-muted)] mt-1 leading-relaxed">
            {item.front}
          </p>
        </div>
      </div>
    </article>
  );
}

const SPROCKET_COUNT = 6;

function FilmstripSnapshotFeature({ item, index }: { item: PolaroidItem; index: number }) {
  const frameCode = `KODAK 400 · FRAME ${String(index + 1).padStart(2, '0')}A · R&J`;
  const maxWidthClass =
    item.orientation === 'portrait' ? 'max-w-[300px] sm:max-w-[320px]' : 'max-w-[420px]';
  const aspectClass = getSnapshotAspectClass(item.orientation);

  return (
    <article className={`group relative w-full ${maxWidthClass} mx-auto pt-2`}>
      <BurgundyTapeStrip className="absolute -top-1.5 -right-2 z-20 w-24 sm:w-28 h-auto rotate-12" />

      <div className="rounded-[3px] bg-[#1a1416] px-2 py-2.5 shadow-[var(--c-polaroid-shadow)] border border-[#3a262b] transition-all duration-200 hover:border-[var(--s-gold-on-wine)]/60 hover:-translate-y-0.5">
        <div className="flex items-center justify-between px-6 pb-1.5 text-[9px] font-mono tracking-[0.16em] text-[var(--s-gold-on-wine)]/85 uppercase">
          <span>{frameCode}</span>
          <span>35MM</span>
        </div>

        <div className="flex items-stretch gap-2">
          {/* Lubang sproket kiri */}
          <div className="flex flex-col justify-between py-1 shrink-0" aria-hidden="true">
            {Array.from({ length: SPROCKET_COUNT }).map((_, idx) => (
              <span
                key={idx}
                className="block w-2.5 h-3.5 rounded-[2px] bg-[#faf6f2]/90"
              />
            ))}
          </div>

          {/* Foto utama */}
          <div className={`relative flex-1 ${aspectClass} overflow-hidden border border-[#3a262b] bg-[#261b1e]`}>
            <SnapshotPhotoSlot item={item} index={index} darkPlaceholder />
          </div>

          {/* Lubang sproket kanan */}
          <div className="flex flex-col justify-between py-1 shrink-0" aria-hidden="true">
            {Array.from({ length: SPROCKET_COUNT }).map((_, idx) => (
              <span
                key={idx}
                className="block w-2.5 h-3.5 rounded-[2px] bg-[#faf6f2]/90"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 pt-1.5 text-[9px] font-mono tracking-[0.18em] text-[var(--s-gold-on-wine)]/70 uppercase">
          <span>SAFETY FILM</span>
          <span>03.12.24</span>
        </div>
      </div>

      <div className="mt-3 text-center">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--s-paper-text)] leading-snug">
          {item.title}
        </h3>
        <p className="font-display italic text-sm sm:text-base text-[var(--s-paper-muted)] mt-0.5 leading-relaxed">
          {item.front}
        </p>
      </div>
    </article>
  );
}

function EditorialTimesFeature({ item, index }: { item: PolaroidItem; index: number }) {
  const maxWidthClass =
    item.orientation === 'portrait' ? 'max-w-[300px] sm:max-w-[320px]' : 'max-w-[420px]';
  const aspectClass = getSnapshotAspectClass(item.orientation);

  return (
    <article className={`group relative w-full ${maxWidthClass} mx-auto pt-2`}>
      <GoldPaperclip className="absolute -top-2 right-3 w-6 sm:w-7 h-auto rotate-12 z-20 group-hover:rotate-6" />
      <div className="p-1.5 border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] shadow-sm transition-shadow duration-200 group-hover:shadow-md">
        <div className={`relative w-full ${aspectClass} bg-[var(--s-paper-tinted)] overflow-hidden`}>
          <SnapshotPhotoSlot item={item} index={index} />
        </div>
      </div>
    </article>
  );
}

export function Babak2Memories({
  mode,
  snapshotIndex = 0,
  isAudioPlaying,
  onToggleAudio,
}: Babak2MemoriesProps) {
  const [activePhaseId, setActivePhaseId] = useState<string | null>(null);
  const safeIndex = Math.max(0, Math.min(POLAROIDS.length - 1, snapshotIndex));
  const activeItem = POLAROIDS[safeIndex];
  const totalSnapshots = POLAROIDS.length;
  const currentBadge = `${String(safeIndex + 1).padStart(2, '0')} / ${String(totalSnapshots).padStart(2, '0')}`;
  const snapshotVariant = safeIndex % 3;

  return (
    <>
      {mode === 'timeline' && (
      <section
        aria-label="Linimasa perjalanan dua tahun dan lagu Komang"
        className="relative min-h-full overflow-x-clip bg-[var(--s-wine-bg)] text-[var(--s-wine-text)] p-4 sm:p-6 flex flex-col justify-between"
      >
        <TranslucentRoseWatermark className="absolute -top-6 -right-8 w-52 sm:w-56 h-auto opacity-25" />

        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--s-gold-on-wine)]">
            BABAK II · JEJAK LANGKAH
          </p>
          <h1 className="font-script text-5xl sm:text-6xl leading-none text-[var(--s-wine-text)] mt-2">
            Our Love Journey
          </h1>
          <p className="text-xs sm:text-sm text-[var(--s-wine-muted)] mt-1">
            Empat fase perjalanan dua tahun Rey &amp; Jeni
          </p>

          <div className="relative mt-5 py-2">
            <WindingRoadBackdrop />

            <ol className="relative z-10 space-y-4 sm:space-y-5">
              {TIMELINE_PHASES.map((phase, idx) => {
                const isLeft = idx % 2 === 0;
                const isActive = activePhaseId === phase.id;
                return (
                  <li
                    key={phase.id}
                    className={`group relative pl-10 sm:pl-0 flex ${
                      isLeft ? 'sm:justify-start' : 'sm:justify-end'
                    }`}
                  >
                    {/* Pin mobile di jalur kiri */}
                    <span
                      className={`sm:hidden absolute left-2 top-3 z-20 transition-transform duration-200 group-hover:scale-115 group-hover:-translate-y-1 ${
                        isActive ? 'scale-115 -translate-y-1' : ''
                      }`}
                    >
                      <MapPinMarker />
                    </span>

                    <button
                      type="button"
                      onClick={() => setActivePhaseId(isActive ? null : phase.id)}
                      aria-pressed={isActive}
                      className={`relative w-full sm:w-[76%] text-left backdrop-blur-[1px] rounded-sm px-3.5 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--s-gold-on-wine)] ${
                        isActive
                          ? 'bg-[var(--s-wine-elevated)] border border-[var(--s-gold-on-wine)] shadow-md -translate-y-0.5'
                          : 'bg-[var(--s-wine-elevated)]/65 border border-[var(--s-gold-on-wine)]/35 hover:border-[var(--s-gold-on-wine)]/70'
                      }`}
                    >
                      {/* Pin desktop di sisi kartu yang menghadap jalan */}
                      <span
                        className={`hidden sm:block absolute top-3 z-20 transition-transform duration-200 group-hover:scale-115 group-hover:-translate-y-1 ${
                          isActive ? 'scale-115 -translate-y-1' : ''
                        } ${isLeft ? '-right-3.5' : '-left-3.5'}`}
                      >
                        <MapPinMarker />
                      </span>

                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--s-gold-on-wine)]">
                        0{idx + 1} / {phase.label}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--s-wine-text)] leading-snug mt-0.5">
                        {phase.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-[var(--s-wine-muted)] mt-1">
                        {phase.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-[var(--s-wine-border)]">
          <VinylRecordDisc isPlaying={isAudioPlaying} onToggle={onToggleAudio} />
        </div>
      </section>
      )}

      {mode === 'snapshot' && activeItem && snapshotVariant !== 2 && (
      <section
        aria-label={`Love Snapshot ${currentBadge}: ${activeItem.title}`}
        className="relative min-h-full grid-paper-bg overflow-x-clip text-[var(--s-paper-text)] p-4 sm:p-6 flex flex-col justify-between gap-4"
      >
        <FloralCornerCluster
          className={`absolute -top-2 -right-2 w-28 sm:w-36 z-0 ${
            snapshotVariant === 1 ? 'opacity-35' : 'opacity-55'
          }`}
        />
        {snapshotVariant === 0 && (
          <PressedFlowerSprig className="absolute bottom-1 -left-1 w-14 sm:w-16 opacity-35 rotate-6 z-0" />
        )}

        {/* Header halaman */}
        <header className="relative z-10 flex flex-wrap items-end justify-between gap-2 pb-3 border-b border-[var(--s-paper-border)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--s-accent)]">
              Babak II · Love Snapshots
            </p>
            <h2 className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-2xl sm:text-3xl font-bold text-[var(--s-paper-text)]">
                Love
              </span>
              <span className="font-script text-3xl sm:text-4xl text-[var(--s-accent)] leading-none">
                Snapshots
              </span>
            </h2>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-sm border border-[var(--s-paper-border)] bg-[var(--s-paper-tinted)] text-xs font-semibold tabular-nums text-[var(--s-paper-text)]">
            Kenangan {currentBadge}
          </span>
        </header>

        {/* Bingkai foto & blok cerita */}
        <div className="relative z-10 flex-1 flex flex-col justify-center gap-4 py-1">
          {snapshotVariant === 0 ? (
            <SinglePolaroidFeature key={activeItem.id} item={activeItem} index={safeIndex} />
          ) : (
            <FilmstripSnapshotFeature key={activeItem.id} item={activeItem} index={safeIndex} />
          )}

          <div className="w-full max-w-[440px] mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--s-accent)] mb-1.5">
              Catatan Kenangan
            </p>
            <TornPaperCard className="w-full max-w-[440px] mx-auto px-6 py-5 sm:px-7 sm:py-5 hover:-translate-y-0.5">
              <p className="text-sm leading-relaxed text-[var(--s-paper-text)]">
                {activeItem.back}
              </p>
            </TornPaperCard>
          </div>
        </div>
      </section>
      )}

      {mode === 'snapshot' && activeItem && snapshotVariant === 2 && (
      <section
        aria-label={`Love Snapshot ${currentBadge}: ${activeItem.title}`}
        className="relative min-h-full bg-[var(--s-paper-bg)] overflow-x-clip text-[var(--s-paper-text)] p-4 sm:p-6 flex flex-col justify-between gap-3.5"
      >
        {/* Masthead Koran / Majalah */}
        <header className="relative z-10">
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--s-paper-muted)] editorial-double-rule py-1.5">
            <span>THE RELATIONSHIP TIMES</span>
            <span className="tabular-nums">EDISI 03.12.26 · {currentBadge}</span>
          </div>

          <div className="mt-3.5 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--s-accent)] mb-1">
              Babak II · Love Snapshots
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--s-paper-text)] leading-tight">
              {activeItem.title}
            </h2>
            <p className="font-display italic text-sm sm:text-base text-[var(--s-paper-muted)] mt-1">
              &ldquo;{activeItem.front}&rdquo;
            </p>
          </div>
        </header>

        {/* Bingkai Foto Lebar & Kolom Artikel Drop-Cap */}
        <div className="relative z-10 flex-1 flex flex-col justify-center gap-4 py-1">
          <EditorialTimesFeature key={activeItem.id} item={activeItem} index={safeIndex} />

          <div className="w-full max-w-[420px] mx-auto border-t border-[var(--s-paper-border)] pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--s-accent)] mb-1.5">
              Catatan Kenangan
            </p>
            <p className="text-sm leading-relaxed text-[var(--s-paper-text)] first-letter:font-display first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[var(--s-accent)]">
              {activeItem.back}
            </p>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
