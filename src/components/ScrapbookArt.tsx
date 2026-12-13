import type { ReactNode } from 'react';
import { useId } from 'react';

export function RibbonGarlandBorder({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 24"
      fill="none"
      className={`w-full h-6 block ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: 7 }).map((_, i) => {
        const cx = 30 + i * 60;
        return (
          <g key={i}>
            <g stroke="var(--s-accent)" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.82">
              <path d={`M${cx - 30} 12 C${cx - 18} 4, ${cx - 10} 4, ${cx} 11 C${cx + 10} 4, ${cx + 18} 4, ${cx + 30} 12`} />
              <path
                d={`M${cx - 30} 15 C${cx - 18} 8, ${cx - 10} 8, ${cx} 14 C${cx + 10} 8, ${cx + 18} 8, ${cx + 30} 15`}
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
              <path d={`M${cx} 11 C${cx - 8} 4, ${cx - 11} 15, ${cx - 1.5} 12`} />
              <path d={`M${cx} 11 C${cx + 8} 4, ${cx + 11} 15, ${cx + 1.5} 12`} />
              <path d={`M${cx} 12 L${cx - 4} 19 M${cx} 12 L${cx + 4} 19`} strokeWidth="1" />
            </g>
            <circle cx={cx} cy="11.5" r="1.7" fill="var(--s-gold-on-paper)" />
            <circle cx={cx - 15} cy="6.5" r="1" fill="var(--s-gold-on-paper)" fillOpacity="0.8" />
            <circle cx={cx + 15} cy="6.5" r="1" fill="var(--s-gold-on-paper)" fillOpacity="0.8" />
          </g>
        );
      })}
    </svg>
  );
}

export function SatinRibbonBow({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/satin-bow.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain select-none pointer-events-none transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function TranslucentRoseWatermark({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/botanical-rose.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain select-none pointer-events-none opacity-20 mix-blend-luminosity ${className}`}
    />
  );
}

export function VinylRecordDisc({
  isPlaying,
  onToggle,
}: {
  isPlaying: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Jeda lagu Komang' : 'Putar lagu Komang'}
      className="group relative inline-flex items-center gap-4 text-left rounded-full pr-4 py-1 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
    >
      <span className="relative block w-24 h-24 sm:w-28 sm:h-28 shrink-0">
        {/* Glow lembut saat piringan berputar */}
        <span
          aria-hidden="true"
          className={`absolute -inset-1.5 rounded-full bg-[var(--s-gold-on-wine)]/25 blur-md transition-opacity duration-500 pointer-events-none ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <span
          className={`relative block w-full h-full rounded-full shadow-lg ${
            isPlaying ? 'vinyl-spinning' : ''
          }`}
        >
          <img
            src="/assets/decor/vinyl-record.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-full h-full object-contain select-none pointer-events-none"
          />
        </span>

        {/* Tonearm (jarum piringan hitam) klasik emas/perunggu */}
        <svg
          viewBox="0 0 44 64"
          aria-hidden="true"
          className={`pointer-events-none absolute -top-1 -right-2.5 w-10 h-14 sm:w-11 sm:h-16 origin-[34px_10px] transition-transform duration-500 ease-out drop-shadow-sm ${
            isPlaying ? 'rotate-[22deg]' : '-rotate-[6deg]'
          }`}
        >
          {/* Pivot base */}
          <circle cx="34" cy="10" r="6" fill="#c9a252" stroke="#5c141d" strokeWidth="1.5" />
          <circle cx="34" cy="10" r="2.2" fill="#3a262b" />
          {/* Arm shaft */}
          <path
            d="M34 10 L27 42 L18 52"
            fill="none"
            stroke="#e6c87a"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cartridge head */}
          <rect
            x="13"
            y="49"
            width="8"
            height="5"
            rx="1"
            transform="rotate(-38 17 51.5)"
            fill="#b58c38"
            stroke="#2d0a10"
            strokeWidth="0.9"
          />
        </svg>
      </span>

      <span className="flex flex-col gap-0.5">
        <span className="font-script text-3xl leading-none text-[var(--s-gold-on-wine)]">
          Our soundtrack
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--s-wine-text)]">
          <span>
            {isPlaying ? 'Komang sedang berputar' : 'Ketuk piringan untuk putar Komang'}
          </span>
          {isPlaying && (
            <span
              aria-hidden="true"
              className="inline-flex items-end gap-[2px] h-3"
            >
              <span
                className="eq-bar w-[2.5px] h-full rounded-full bg-[var(--s-gold-on-wine)]"
                style={{ animationDelay: '0ms' }}
              />
              <span
                className="eq-bar w-[2.5px] h-full rounded-full bg-[var(--s-gold-on-wine)]"
                style={{ animationDelay: '180ms' }}
              />
              <span
                className="eq-bar w-[2.5px] h-full rounded-full bg-[var(--s-gold-on-wine)]"
                style={{ animationDelay: '340ms' }}
              />
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

export function LaceVerticalTrim({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const patternId = `lace-pattern-${uid}`;
  const maskId = `lace-mask-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`w-6 shrink-0 hidden sm:block opacity-90 ${className}`}
    >
      <svg className="w-full h-full block" preserveAspectRatio="none">
        <defs>
          <mask id={maskId}>
            <rect width="24" height="32" fill="white" />
            <ellipse cx="12" cy="8" rx="2.4" ry="3.2" fill="black" />
            <ellipse cx="12" cy="24" rx="2.4" ry="3.2" fill="black" />
            <path d="M5 16 L7.5 13.5 L10 16 L7.5 18.5 Z" fill="black" />
            <circle cx="5.5" cy="8" r="1.1" fill="black" />
            <circle cx="5.5" cy="24" r="1.1" fill="black" />
          </mask>
          <pattern id={patternId} width="24" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M0 0 H15 C23 4, 23 12, 15 16 C23 20, 23 28, 15 32 H0 Z"
              fill="var(--s-paper-bg)"
              mask={`url(#${maskId})`}
            />
            <path
              d="M15 0 C23 4, 23 12, 15 16 C23 20, 23 28, 15 32"
              fill="none"
              stroke="var(--s-paper-border)"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <line
              x1="2.5"
              y1="0"
              x2="2.5"
              y2="32"
              stroke="var(--s-paper-border)"
              strokeWidth="0.8"
              strokeDasharray="2 2.5"
              strokeOpacity="0.55"
            />
            <ellipse
              cx="12"
              cy="8"
              rx="2.6"
              ry="3.4"
              fill="none"
              stroke="var(--s-paper-border)"
              strokeWidth="0.7"
              strokeOpacity="0.5"
            />
            <ellipse
              cx="12"
              cy="24"
              rx="2.6"
              ry="3.4"
              fill="none"
              stroke="var(--s-paper-border)"
              strokeWidth="0.7"
              strokeOpacity="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

export function VintagePostageStamp({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/postage-stamp.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none transition-transform duration-300 ease-out group-hover:rotate-3 ${className}`}
    />
  );
}

export function WashiTapeStrip({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/washi-tape.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none drop-shadow-xs transition-transform duration-300 ease-out group-hover:-translate-y-0.5 ${className}`}
    />
  );
}

export function FloralCornerCluster({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/floral-corner.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none ${className}`}
    />
  );
}

export function BurgundyTapeStrip({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/burgundy-tape.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none drop-shadow-xs transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}
    />
  );
}

export function PressedFlowerSprig({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/pressed-flower.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none transition-transform duration-300 ease-out group-hover:rotate-2 ${className}`}
    />
  );
}

export function GoldPaperclip({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/decor/paperclip-gold.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`object-contain pointer-events-none select-none drop-shadow-sm transition-transform duration-300 ease-out group-hover:rotate-6 ${className}`}
    />
  );
}

export function TornPaperCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative transition-transform duration-200 ease-out ${className}`}>
      <img
        src="/assets/decor/torn-paper-note.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-fill drop-shadow-xs"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function VintageLabelBanner({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center transition-transform duration-300 ease-out ${className}`}>
      <img
        src="/assets/decor/vintage-label.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-fill drop-shadow-sm"
      />
      <div className="relative z-10 w-full text-[var(--s-paper-text)]">{children}</div>
    </div>
  );
}
