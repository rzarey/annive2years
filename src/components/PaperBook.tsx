import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, PenLine } from 'lucide-react';

const TURN_MS = 700;

interface Turn {
  id: number;
  from: number;
  to: number;
  dir: 1 | -1;
}

interface PaperBookProps {
  index: number;
  pageCount?: number;
  isDesktop: boolean;
  renderPage: (pageIndex: number) => ReactNode;
  renderNotes: (pageIndex: number) => ReactNode;
  noteCountForPage: (pageIndex: number) => number;
  onSettled: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export function PaperBook({
  index,
  pageCount = 15,
  isDesktop,
  renderPage,
  renderNotes,
  noteCountForPage,
  onSettled,
  onNext,
  onPrev,
}: PaperBookProps) {
  const [shown, setShown] = useState(index);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [mobileDir, setMobileDir] = useState<1 | -1>(1);
  const [mobileShowNotes, setMobileShowNotes] = useState(false);

  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;

  const turnIdRef = useRef(0);
  const completedTurnIdRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);
  const prevMobileIndexRef = useRef(index);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const completeTurn = useCallback((turnId: number, targetIndex: number) => {
    if (completedTurnIdRef.current === turnId) return;
    completedTurnIdRef.current = turnId;
    setShown(targetIndex);
    setTurn(null);
    onSettledRef.current();
  }, []);

  // Sinkronkan saat berpindah mode Desktop <-> Mobile agar tidak macet
  useEffect(() => {
    setTurn(null);
    setShown(index);
    setMobileShowNotes(false);
    prevMobileIndexRef.current = index;
    onSettledRef.current();
  }, [isDesktop]);

  // Mulai animasi balik halaman saat index berubah
  useEffect(() => {
    if (!isDesktop) {
      if (index === 0) {
        setMobileShowNotes(false);
      }
      if (index !== prevMobileIndexRef.current) {
        setMobileDir(index > prevMobileIndexRef.current ? 1 : -1);
        prevMobileIndexRef.current = index;
        setMobileShowNotes(false);
      }
      setShown(index);
      onSettledRef.current();
      return;
    }

    if (index === shown) return;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setTurn(null);
      setShown(index);
      onSettledRef.current();
      return;
    }

    const dir: 1 | -1 = index > shown ? 1 : -1;
    turnIdRef.current += 1;
    setTurn({ id: turnIdRef.current, from: shown, to: index, dir });
  }, [index, shown, isDesktop]);

  // Fallback timer bila event onAnimationEnd tidak terpanggil
  useEffect(() => {
    if (!isDesktop || !turn) return;
    const timer = window.setTimeout(() => {
      completeTurn(turn.id, turn.to);
    }, TURN_MS + 100);
    return () => window.clearTimeout(timer);
  }, [turn, isDesktop, completeTurn]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isDesktop || event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    const ignore = Boolean(
      target?.closest('.scratch-canvas, input, textarea, select, button')
    );
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignore };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isDesktop || !touchStartRef.current) return;
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (start.ignore || event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        onNext?.();
      } else {
        onPrev?.();
      }
    }
  };

  if (!isDesktop) {
    const isCover = index === 0;
    const showNotes = !isCover && mobileShowNotes;
    const activeNoteCount = noteCountForPage(index);
    return (
      <div
        className="book-scene h-full"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className={`book-spread is-single${isCover ? ' is-closed' : ''}`}>
          <AnimatePresence mode="popLayout" initial={false} custom={mobileDir}>
            <motion.div
              key={index}
              custom={mobileDir}
              variants={{
                enter: (dir: 1 | -1) => ({
                  opacity: 0,
                  x: dir > 0 ? 28 : -28,
                }),
                center: {
                  opacity: 1,
                  x: 0,
                },
                exit: (dir: 1 | -1) => ({
                  opacity: 0,
                  x: dir > 0 ? -28 : 28,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.24, ease: [0.32, 0.08, 0.24, 1] }}
              className="book-leaf slot-single"
            >
              <div className="paper-face flex flex-col">
                {!isCover && (
                  <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2 border-b border-[var(--s-paper-border)] bg-[var(--s-paper-tinted)]/85">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--s-paper-muted)]">
                      {showNotes
                        ? `Balik Halaman ${index + 1}`
                        : `Halaman ${index + 1} / ${pageCount}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileShowNotes((prev) => !prev)}
                      aria-pressed={showNotes}
                      className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] text-xs font-semibold text-[var(--s-paper-text)] hover:border-[var(--s-accent)] hover:text-[var(--s-accent)] transition-colors"
                    >
                      {showNotes ? (
                        <>
                          <BookOpen className="w-3.5 h-3.5 text-[var(--s-accent)]" aria-hidden="true" />
                          <span>Kembali ke halaman</span>
                        </>
                      ) : (
                        <>
                          <PenLine className="w-3.5 h-3.5 text-[var(--s-accent)]" aria-hidden="true" />
                          <span>Catatan di balik kertas ({activeNoteCount})</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="paper-scroll flex-1 min-h-0">
                  {showNotes ? renderNotes(index) : renderPage(index)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Mode Desktop (>= 960px):
  // Halaman 0 = Sampul tertutup tepat di tengah layar (tanpa slot-left & tanpa book-spine).
  // Halaman 1..N-1 = Kiri Lembar Catatan (1..N-1), Kanan Konten Halaman (1..N-1).
  const isClosed = turn ? turn.to === 0 : shown === 0;
  const leftPage = turn ? (turn.dir === 1 ? turn.from : turn.to) : shown;
  const rightPage = turn ? (turn.dir === 1 ? turn.to : turn.from) : shown;
  const turnFrontPage = turn ? (turn.dir === 1 ? turn.from : turn.to) : null;
  const turnBackPage = turn ? (turn.dir === 1 ? turn.to : turn.from) : null;
  const showLeftSlot = !isClosed && leftPage > 0;

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (!isDesktop || !isClosed || turn) {
      el.style.setProperty('--cam-rx', '0deg');
      el.style.setProperty('--cam-ry', '0deg');
    }
  }, [isDesktop, isClosed, turn]);

  const handleScenePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isClosed || turn || event.pointerType === 'touch') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    el.style.setProperty('--cam-rx', `${(-ny * 2.2).toFixed(2)}deg`);
    el.style.setProperty('--cam-ry', `${(nx * 2.8).toFixed(2)}deg`);
  };

  const handleScenePointerLeave = () => {
    const el = sceneRef.current;
    if (!el) return;
    el.style.setProperty('--cam-rx', '0deg');
    el.style.setProperty('--cam-ry', '0deg');
  };

  return (
    <div
      ref={sceneRef}
      className="book-scene h-full is-open"
      onPointerMove={handleScenePointerMove}
      onPointerLeave={handleScenePointerLeave}
    >
      <div className={`book-spread is-open${isClosed ? ' is-closed' : ''}`}>
        {showLeftSlot && (
          <div className="book-leaf slot-left">
            <div className="paper-face paper-front">
              <div className="paper-scroll">{renderNotes(leftPage)}</div>
            </div>
          </div>
        )}

        <div className="book-leaf slot-right">
          <div className="paper-face paper-front">
            <div className="paper-scroll">{renderPage(rightPage)}</div>
          </div>
        </div>

        {turn && turnFrontPage !== null && turnBackPage !== null && (
          <div
            key={turn.id}
            className={`book-leaf slot-turn ${
              turn.dir === 1 ? 'slot-turn-forward' : 'slot-turn-backward'
            }`}
            aria-hidden="true"
            onAnimationEnd={(event) => {
              if (event.target !== event.currentTarget) return;
              completeTurn(turn.id, turn.to);
            }}
          >
            <div className="paper-face paper-front">
              <div className="paper-scroll">{renderPage(turnFrontPage)}</div>
            </div>
            <div className="paper-face paper-back">
              <div className="paper-scroll">{renderNotes(turnBackPage)}</div>
            </div>
          </div>
        )}

        {showLeftSlot && <div className="book-spine" aria-hidden="true" />}
      </div>
    </div>
  );
}
