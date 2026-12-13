import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OPEN_WHEN_ENVELOPES, SCRATCH_CARDS } from '../data/anniversaryData';
import { ScratchCardItem } from '../types/anniversary';
import { spawnCelebrationPetals } from '../utils/effects';
import {
  ChevronDownIcon,
  EnvelopeClosedIcon,
  EnvelopeOpenIcon,
  RotateIcon,
} from './Icons';
import {
  GoldPaperclip,
  LaceVerticalTrim,
  PressedFlowerSprig,
  TranslucentRoseWatermark,
} from './ScrapbookArt';

function GoldFoilScratchCard({
  card,
  revealed,
  onReveal,
  onReset,
}: {
  card: ScratchCardItem;
  revealed: boolean;
  onReveal: () => void;
  onReset: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const [isScratching, setIsScratching] = useState(false);

  const triggerRevealWithPetals = useCallback(() => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (rect) {
      spawnCelebrationPetals(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    onReveal();
  }, [onReveal]);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(1, Math.round(rect.width));
    const cssHeight = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (
      canvas.width !== Math.round(cssWidth * dpr) ||
      canvas.height !== Math.round(cssHeight * dpr)
    ) {
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
    }
    sizeRef.current = { width: cssWidth, height: cssHeight };

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const startColor = styles.getPropertyValue('--s-gold-foil-start').trim();
    const endColor = styles.getPropertyValue('--s-gold-foil-end').trim();
    const inkColor = styles.getPropertyValue('--s-gold-foil-ink').trim();

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, cssWidth, cssHeight);
    grad.addColorStop(0, startColor);
    grad.addColorStop(0.5, endColor);
    grad.addColorStop(1, startColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    ctx.fillStyle = inkColor;
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Gosok lapisan emas ini', cssWidth / 2, cssHeight / 2);
  }, []);

  useEffect(() => {
    if (revealed) return;
    strokeCountRef.current = 0;
    paintGoldFoil();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.round(entry.contentRect.width);
      const nextH = Math.round(entry.contentRect.height);
      if (
        nextW > 0 &&
        nextH > 0 &&
        (nextW !== sizeRef.current.width || nextH !== sizeRef.current.height)
      ) {
        paintGoldFoil();
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [revealed, paintGoldFoil]);

  const scratchAtPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 10 === 0) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const total = pixels.length / 4;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) transparent += 1;
      }
      if (transparent / (total / 4) > 0.42) {
        setIsScratching(false);
        triggerRevealWithPetals();
      }
    }
  };

  return (
    <article className="relative rounded-sm bg-[var(--s-paper-bg)] text-[var(--s-paper-text)] border border-[var(--s-paper-border)] p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--s-accent)]">
          {card.tag}
        </h2>
        {!revealed ? (
          <button
            type="button"
            onClick={triggerRevealWithPetals}
            aria-label={`Buka lapisan emas untuk ${card.tag}`}
            className="inline-flex items-center min-h-[44px] px-3 rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] text-xs font-semibold text-[var(--s-paper-text)] hover:bg-[var(--s-accent)] hover:text-[var(--s-accent-text)] hover:border-[var(--s-accent)] transition-all duration-150 active:scale-[0.96]"
          >
            Buka lapisan
          </button>
        ) : (
          <button
            type="button"
            onClick={onReset}
            aria-label={`Tutup foil lagi untuk ${card.tag}`}
            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] text-xs font-semibold text-[var(--s-paper-text)] hover:bg-[var(--s-paper-tinted)] transition-all duration-150 active:scale-[0.96]"
          >
            <RotateIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Tutup foil lagi</span>
          </button>
        )}
      </div>

      <div
        ref={boxRef}
        className={`relative min-h-[96px] rounded-xs overflow-hidden border bg-[var(--s-paper-elevated)] flex items-center px-4 py-3 transition-all duration-150 ${
          isScratching
            ? 'border-[var(--p-gold-400)] ring-1 ring-[var(--p-gold-400)]/45'
            : 'border-[var(--s-paper-border)]'
        }`}
      >
        {revealed ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="text-xs sm:text-sm leading-relaxed text-[var(--s-paper-text)]"
          >
            {card.text}
          </motion.p>
        ) : (
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--s-paper-text)]">
            {card.text}
          </p>
        )}

        {!revealed && (
          <>
            <canvas
              ref={canvasRef}
              width={360}
              height={110}
              data-testid={`scratch-canvas-${card.id}`}
              aria-label={`Area gosok lapisan emas ${card.tag}`}
              onPointerDown={(e) => {
                isDrawingRef.current = true;
                setIsScratching(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAtPoint(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current) return;
                scratchAtPoint(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
                setIsScratching(false);
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
                setIsScratching(false);
              }}
              className="scratch-canvas absolute inset-0 w-full h-full"
            />
            <span
              aria-hidden="true"
              className="foil-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
          </>
        )}
      </div>
    </article>
  );
}

export function Babak3Secrets({ face }: { face: 'left' | 'right' }) {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [openEnvelopeId, setOpenEnvelopeId] = useState<string | null>(null);

  const revealCard = (id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const resetCard = (id: string) => {
    setRevealedIds((prev) => prev.filter((item) => item !== id));
  };

  return (
    <>
      {face === 'left' && (
      <section
        aria-label="Tiga kartu gosok rahasia berlapis foil emas"
        className="relative min-h-full overflow-x-clip bg-[var(--s-wine-bg)] text-[var(--s-wine-text)] p-4 sm:p-6 flex flex-col justify-between"
      >
        <TranslucentRoseWatermark className="absolute -top-6 -right-8 w-48 h-48 opacity-20 z-0" />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--s-gold-on-wine)]">
            <span>Babak III: Kotak Rahasia</span>
            <span className="tabular-nums">
              {revealedIds.length} / {SCRATCH_CARDS.length} terbuka
            </span>
          </div>

          <h1 className="font-script text-5xl sm:text-6xl leading-none text-[var(--s-wine-text)] mt-3">
            Secret Notes
          </h1>
          <p className="text-xs sm:text-sm text-[var(--s-wine-muted)] mt-2">
            Gosok lapisan emas dengan jari atau kursor, atau gunakan tombol Buka lapisan untuk membuka pesan rahasia dari Mas.
          </p>

          <div className="mt-5 space-y-4">
            {SCRATCH_CARDS.map((card, idx) => (
              <div key={card.id} className="group relative">
                {idx === 0 && (
                  <GoldPaperclip className="absolute -top-3 right-3 w-5 sm:w-6 h-auto rotate-12 z-20" />
                )}
                <GoldFoilScratchCard
                  card={card}
                  revealed={revealedIds.includes(card.id)}
                  onReveal={() => revealCard(card.id)}
                  onReset={() => resetCard(card.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {face === 'right' && (
      <section
        aria-label="Empat amplop Open When untuk dibaca saat dibutuhkan"
        className="relative min-h-full grid-paper-bg overflow-x-clip text-[var(--s-paper-text)] flex items-stretch"
      >
        <PressedFlowerSprig className="absolute top-3 right-8 w-16 sm:w-20 opacity-40 rotate-12 z-0" />

        <div className="relative z-10 flex-1 p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--s-accent)]">
            Pesan Siaga Kapan Saja
          </p>
          <h2 className="font-script text-5xl leading-none text-[var(--s-paper-text)] mt-1">
            Open When...
          </h2>
          <p className="text-xs sm:text-sm text-[var(--s-paper-muted)] mt-2">
            Simpan keempat amplop ini untuk momen saat kamu sedang lelah, rindu, atau butuh ruang tenang.
          </p>

          <div className="mt-5 space-y-3">
            {OPEN_WHEN_ENVELOPES.map((env) => {
              const isOpen = openEnvelopeId === env.id;
              return (
                <div
                  key={env.id}
                  className={`group rounded-sm border transition-all duration-150 hover:translate-x-0.5 ${
                    isOpen
                      ? 'border-[var(--s-accent)] bg-[var(--s-paper-elevated)] shadow-xs'
                      : 'border-[var(--s-paper-border)] bg-[var(--s-paper-tinted)] hover:border-[var(--s-paper-border-strong)]'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenEnvelopeId(isOpen ? null : env.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${env.id}`}
                      className="w-full min-h-[52px] px-4 py-3 text-left flex items-center justify-between gap-3"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        {isOpen ? (
                          <EnvelopeOpenIcon
                            className="w-5 h-5 text-[var(--s-accent)] shrink-0 transition-transform duration-200 group-hover:-rotate-6"
                            aria-hidden="true"
                          />
                        ) : (
                          <EnvelopeClosedIcon
                            className="w-5 h-5 text-[var(--s-paper-muted)] shrink-0 transition-transform duration-200 group-hover:-rotate-6"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-display text-base sm:text-lg font-semibold text-[var(--s-paper-text)] leading-snug">
                          {env.title}
                        </span>
                      </span>
                      <ChevronDownIcon
                        className={`w-4 h-4 text-[var(--s-paper-muted)] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--s-accent)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`panel-${env.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-2 border-t border-[var(--s-paper-border)]">
                          <p className="text-sm leading-relaxed text-[var(--s-paper-text)]">
                            {env.body}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <LaceVerticalTrim className="bg-[var(--s-wine-bg)]" />
      </section>
      )}
    </>
  );
}
