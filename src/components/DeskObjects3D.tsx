import { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ANNIVERSARY_START_ISO } from '../data/anniversaryData';
import {
  calculateElapsedSinceAnniversary,
  padTwoDigits,
} from '../utils/anniversaryLogic';
import { playDeskBellChime } from '../utils/audio';
import { spawnCelebrationPetals } from '../utils/effects';

export interface DeskObjects3DProps {
  isBookOpen: boolean;
  hugCount: number;
  onSendHug: () => void;
}

interface DeskObjectVariantProps {
  compact?: boolean;
}

interface DeskBellProps extends DeskObjectVariantProps {
  hugCount: number;
  onSendHug: () => void;
}

export function DeskClock3D({ compact = false }: DeskObjectVariantProps) {
  const [elapsed, setElapsed] = useState(() =>
    calculateElapsedSinceAnniversary(Date.now(), ANNIVERSARY_START_ISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed(calculateElapsedSinceAnniversary(Date.now(), ANNIVERSARY_START_ISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`desk-clock-3d select-none ${
        compact ? 'w-[172px] sm:w-[196px]' : 'w-[208px] xl:w-[228px]'
      }`}
      aria-label={`Jam digital kenangan: ${elapsed.days} hari, ${padTwoDigits(
        elapsed.hours
      )} jam ${padTwoDigits(elapsed.minutes)} menit ${padTwoDigits(
        elapsed.seconds
      )} detik bersama`}
    >
      {/* Casing Kayu Walnut + Bevel Kuningan 3D */}
      <div
        className={`relative rounded-xl border border-[#c9a252]/55 bg-gradient-to-b from-[#4d2718] via-[#34170c] to-[#1e0b05] ${
          compact ? 'p-2' : 'p-2.5'
        } shadow-[0_7px_0_#1a0904,0_16px_28px_rgba(8,2,3,0.78),inset_0_1px_0_rgba(255,222,162,0.3)]`}
      >
        {/* Sekrup kuningan sudut */}
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#fae09e] to-[#8a601a] shadow-xs"
        />
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#fae09e] to-[#8a601a] shadow-xs"
        />

        {/* Bingkai Kuningan Dalam */}
        <div
          className={`rounded-lg border border-[#c9a252]/65 bg-gradient-to-b from-[#2b130a] to-[#160804] ${
            compact ? 'p-1.5' : 'p-2'
          } shadow-[inset_0_1px_2px_rgba(255,220,150,0.22)]`}
        >
          {/* Layar Kaca Gelap Cekung */}
          <div
            className={`relative overflow-hidden rounded-md bg-[#14090b] border border-[#5e341e]/65 ${
              compact ? 'px-2 py-1.5' : 'px-2.5 py-2.5'
            } shadow-[inset_0_4px_12px_rgba(0,0,0,0.92),0_1px_0_rgba(240,204,122,0.24)] text-center`}
          >
            {/* Pantulan kaca diagonal tipis */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 -top-4 h-[65%] -rotate-12 bg-gradient-to-b from-white/10 via-white/[0.03] to-transparent"
            />

            {/* Tajuk Kecil Tanggal Mulai */}
            <p
              className={`relative z-10 font-mono tracking-[0.16em] text-[#e8b85a]/85 ${
                compact ? 'text-[8px]' : 'text-[9px]'
              }`}
            >
              ✦ 03 · 12 · 2024 ✦
            </p>

            {/* Baris Utama: Hari Bersama */}
            <div
              className={`relative z-10 flex items-baseline justify-center gap-1.5 font-mono tabular-nums text-[#ffd075] drop-shadow-[0_0_8px_rgba(255,198,92,0.5)] ${
                compact ? 'mt-0.5' : 'mt-1'
              }`}
            >
              <span
                className={`font-bold leading-none ${
                  compact ? 'text-xl sm:text-2xl' : 'text-2xl xl:text-[28px]'
                }`}
              >
                {elapsed.days}
              </span>
              <span
                className={`font-semibold tracking-[0.18em] text-[#f0be63] ${
                  compact ? 'text-[9px]' : 'text-[10px]'
                }`}
              >
                HARI
              </span>
            </div>

            {/* Baris Jam Digital HH : MM : SS */}
            <div
              className={`relative z-10 flex items-center justify-center gap-1 font-mono tabular-nums text-[#ffd075] drop-shadow-[0_0_8px_rgba(255,198,92,0.5)] ${
                compact ? 'mt-0.5 text-xs sm:text-sm' : 'mt-1 text-sm xl:text-base'
              } font-semibold tracking-wider`}
            >
              <span>{padTwoDigits(elapsed.hours)}</span>
              <span className="clock-colon-blink text-[#ffbe4f]" aria-hidden="true">
                :
              </span>
              <span>{padTwoDigits(elapsed.minutes)}</span>
              <span className="clock-colon-blink text-[#ffbe4f]" aria-hidden="true">
                :
              </span>
              <motion.span
                key={elapsed.seconds}
                initial={{ opacity: 0.6, y: -1 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
              >
                {padTwoDigits(elapsed.seconds)}
              </motion.span>
            </div>
          </div>
        </div>

        {/* Pelat Kuningan Kecil di Bawah Casing */}
        <div className="mt-1.5 flex justify-center">
          <span
            className={`inline-block rounded-xs border border-[#f5db94]/45 bg-gradient-to-b from-[#e9c878] via-[#c4973d] to-[#8b621a] px-2.5 py-0.5 font-mono font-bold uppercase tracking-[0.18em] text-[#241005] shadow-[0_1px_2px_rgba(0,0,0,0.65)] ${
              compact ? 'text-[8px]' : 'text-[9px]'
            }`}
          >
            WIB · REY &amp; JENI
          </span>
        </div>
      </div>

      {/* Dudukan Kaki Kuningan */}
      <div className="mx-auto flex w-[76%] justify-between px-2" aria-hidden="true">
        <span className="h-1.5 w-4 rounded-b-sm bg-gradient-to-b from-[#d9b35f] to-[#745014] shadow-[0_3px_6px_rgba(0,0,0,0.7)]" />
        <span className="h-1.5 w-4 rounded-b-sm bg-gradient-to-b from-[#d9b35f] to-[#745014] shadow-[0_3px_6px_rgba(0,0,0,0.7)]" />
      </div>
    </div>
  );
}

export function DeskBell3D({
  hugCount,
  onSendHug,
  compact = false,
}: DeskBellProps) {
  const [ringing, setRinging] = useState(false);
  const [ringKey, setRingKey] = useState(0);
  const ringTimerRef = useRef<number | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    return () => {
      if (ringTimerRef.current !== null) {
        window.clearTimeout(ringTimerRef.current);
      }
    };
  }, []);

  const handleBellClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    playDeskBellChime();
    spawnCelebrationPetals(
      rect.left + rect.width / 2,
      rect.top + rect.height * 0.35
    );
    onSendHug();
    setRingKey((prev) => prev + 1);
    setRinging(true);
    if (ringTimerRef.current !== null) {
      window.clearTimeout(ringTimerRef.current);
    }
    ringTimerRef.current = window.setTimeout(() => {
      setRinging(false);
      ringTimerRef.current = null;
    }, 1800);
  };

  return (
    <div
      className={`desk-bell-3d flex flex-col items-center select-none ${
        compact ? 'w-[152px] sm:w-[172px]' : 'w-[184px] xl:w-[202px]'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Cincin Gelombang Bunyi Emas & Badge Melayang saat berbunyi */}
        {ringing && (
          <div
            key={`ring-fx-${ringKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span
              className="bell-sound-ripple absolute top-[18%] h-14 w-14 rounded-full border-2 border-[#ffd075]/80"
            />
            <span
              className="bell-sound-ripple absolute top-[18%] h-14 w-14 rounded-full border border-[#f5db94]/65"
              style={{ animationDelay: '180ms' }}
            />
            <span className="float-up-fade -top-6 absolute whitespace-nowrap rounded-full border border-[#f5db94]/60 bg-[#8c1d2c] px-2.5 py-0.5 text-[11px] font-bold text-[#faf4ee] shadow-md">
              Ting! +1 Peluk
            </span>
          </div>
        )}

        {/* Tombol Bel Meja Kuningan 3D Interaktif */}
        <button
          type="button"
          onClick={handleBellClick}
          aria-label={`Tekan bel peluk virtual. Total peluk terkirim: ${hugCount} kali`}
          className={`group relative flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--s-focus-desk)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
            compact ? 'w-[106px] h-[84px]' : 'w-[136px] h-[108px]'
          }`}
        >
          <svg
            viewBox="0 0 180 144"
            className={`w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(8,2,3,0.76)] ${
              ringing ? 'bell-ring-wobble' : ''
            }`}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={`bellDome-${uid}`} cx="36%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#fff6cf" />
                <stop offset="22%" stopColor="#f2cf78" />
                <stop offset="58%" stopColor="#c59436" />
                <stop offset="88%" stopColor="#7a5313" />
                <stop offset="100%" stopColor="#4f3309" />
              </radialGradient>
              <linearGradient id={`bellBrassRim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#754f12" />
                <stop offset="28%" stopColor="#f5db92" />
                <stop offset="52%" stopColor="#c99b3d" />
                <stop offset="78%" stopColor="#fae4a6" />
                <stop offset="100%" stopColor="#69450e" />
              </linearGradient>
              <linearGradient id={`bellWoodBase-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1c0a05" />
                <stop offset="30%" stopColor="#4c2617" />
                <stop offset="68%" stopColor="#2c130a" />
                <stop offset="100%" stopColor="#140603" />
              </linearGradient>
              <linearGradient id={`bellPlunger-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="45%" stopColor="#d9aa4c" />
                <stop offset="100%" stopColor="#734d11" />
              </linearGradient>
            </defs>

            {/* Bayangan meja di bawah alas */}
            <ellipse cx="90" cy="126" rx="74" ry="12" fill="#0c0204" fillOpacity="0.58" />

            {/* Alas kayu walnut gelap */}
            <path
              d="M22 108 C22 101, 158 101, 158 108 L162 120 C162 129, 18 129, 18 120 Z"
              fill={`url(#bellWoodBase-${uid})`}
            />
            <ellipse
              cx="90"
              cy="108"
              rx="68"
              ry="10"
              fill="#3c1c10"
              stroke="#c9a252"
              strokeOpacity="0.35"
              strokeWidth="1"
            />

            {/* Cincin kuningan di atas alas kayu */}
            <ellipse
              cx="90"
              cy="105"
              rx="59"
              ry="8.5"
              fill={`url(#bellBrassRim-${uid})`}
            />

            {/* Kubah logam kuningan */}
            <path
              d="M34 103 C34 56, 56 36, 90 36 C124 36, 146 56, 146 103 C146 110, 34 110, 34 103 Z"
              fill={`url(#bellDome-${uid})`}
            />

            {/* Refleksi cahaya melengkung di kubah */}
            <path
              d="M49 90 C50 61, 63 46, 80 43"
              fill="none"
              stroke="#fffbe6"
              strokeOpacity="0.62"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M126 68 C131 76, 134 86, 134 95"
              fill="none"
              stroke="#ffefc2"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Cincin leher atas kubah */}
            <ellipse cx="90" cy="37" rx="14" ry="4" fill="#6b460f" />
            <ellipse cx="90" cy="36" rx="11" ry="3.2" fill={`url(#bellBrassRim-${uid})`} />

            {/* Tombol plunger atas (turun saat ditekan) */}
            <g
              style={{
                transform: ringing ? 'translateY(4px)' : 'translateY(0px)',
                transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect x="85" y="21" width="10" height="16" rx="2" fill={`url(#bellBrassRim-${uid})`} />
              <ellipse cx="90" cy="21" rx="16" ry="5.5" fill={`url(#bellPlunger-${uid})`} />
              <ellipse cx="90" cy="19.5" rx="13" ry="3.8" fill="#fff7d6" fillOpacity="0.55" />
            </g>
          </svg>
        </button>
      </div>

      {/* Pelat Nama Kuningan Vintage */}
      <div
        className={`mt-1 w-full rounded-md border border-[#c9a252]/55 bg-gradient-to-b from-[#3d1c10] to-[#210d06] ${
          compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
        } text-center shadow-[0_6px_14px_rgba(8,2,3,0.7),inset_0_1px_0_rgba(255,220,160,0.22)]`}
      >
        <p
          className={`inline-flex items-center justify-center gap-1 font-display font-semibold text-[#f7dca0] ${
            compact ? 'text-xs' : 'text-sm'
          }`}
        >
          <span>Peluk ·</span>
          <motion.span
            key={hugCount}
            initial={hugCount > 0 ? { scale: 1.32 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 440, damping: 18 }}
            className="inline-block font-mono font-bold tabular-nums text-[#ffd075]"
          >
            {hugCount}×
          </motion.span>
        </p>
        <p
          aria-live="polite"
          className={`font-display italic text-[#f0d7da]/85 leading-tight ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          {ringing ? 'Ting! Peluk sampai ke Mas.' : 'Tekan bel untuk peluk'}
        </p>
      </div>
    </div>
  );
}

export function DeskObjects3D({
  isBookOpen,
  hugCount,
  onSendHug,
}: DeskObjects3DProps) {
  return (
    <div
      className="hidden lg:block fixed inset-0 pointer-events-none z-20"
      aria-hidden={isBookOpen}
    >
      {/* Kiri tengah: Jam Digital 3D Kayu Walnut & Kuningan */}
      <div
        className={`fixed left-[2.5%] xl:left-[4%] top-1/2 -translate-y-1/2 transition-all duration-700 ease-out ${
          isBookOpen
            ? 'opacity-0 pointer-events-none scale-90 -translate-x-10'
            : 'opacity-100 pointer-events-auto scale-100 translate-x-0'
        }`}
      >
        <div className="[perspective:900px]">
          <div className="[transform:rotateX(11deg)_rotateY(10deg)_rotateZ(-2deg)]">
            <DeskClock3D />
          </div>
        </div>
      </div>

      {/* Kanan tengah: Bel Meja Kuningan 3D Interaktif */}
      <div
        className={`fixed right-[3%] xl:right-[4.5%] top-1/2 -translate-y-1/2 transition-all duration-700 ease-out ${
          isBookOpen
            ? 'opacity-0 pointer-events-none scale-90 translate-x-10'
            : 'opacity-100 pointer-events-auto scale-100 translate-x-0'
        }`}
      >
        <div className="[perspective:900px]">
          <div className="[transform:rotateX(10deg)_rotateY(-8deg)_rotateZ(1.5deg)]">
            <DeskBell3D hugCount={hugCount} onSendHug={onSendHug} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeskCompactTray({
  isBookOpen,
  hugCount,
  onSendHug,
}: DeskObjects3DProps) {
  if (isBookOpen) return null;

  return (
    <div
      aria-label="Jam kenangan dan bel peluk virtual di atas meja"
      className="lg:hidden shrink-0 px-2 pb-1.5 sm:px-4 sm:pb-2 flex items-end justify-center gap-3 sm:gap-6"
    >
      <DeskClock3D compact />
      <DeskBell3D hugCount={hugCount} onSendHug={onSendHug} compact />
    </div>
  );
}
