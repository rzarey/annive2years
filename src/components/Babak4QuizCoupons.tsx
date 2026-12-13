import { AnimatePresence, motion } from 'motion/react';
import { COUPONS, QUIZ_ITEMS } from '../data/anniversaryData';
import { spawnCelebrationPetals } from '../utils/effects';
import { CheckIcon } from './Icons';
import {
  FloralCornerCluster,
  SatinRibbonBow,
  VintageLabelBanner,
} from './ScrapbookArt';

interface Babak4QuizCouponsProps {
  face: 'left' | 'right';
  quizAnswers: Record<number, 'A' | 'B'>;
  onAnswerQuiz: (questionId: number, option: 'A' | 'B') => void;
  claimedCoupons: string[];
  onClaimCoupon: (code: string) => void;
}

export function Babak4QuizCoupons({
  face,
  quizAnswers,
  onAnswerQuiz,
  claimedCoupons,
  onClaimCoupon,
}: Babak4QuizCouponsProps) {
  const answeredCount = Object.keys(quizAnswers).length;
  const progressPct = Math.round((answeredCount / QUIZ_ITEMS.length) * 100);

  const handleSelectOption = (
    questionId: number,
    label: 'A' | 'B',
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const willComplete =
      !quizAnswers[questionId] && answeredCount + 1 === QUIZ_ITEMS.length;
    onAnswerQuiz(questionId, label);
    if (willComplete) {
      const rect = event.currentTarget.getBoundingClientRect();
      spawnCelebrationPetals(rect.left + rect.width / 2, rect.top);
    }
  };

  const handleClaim = (
    code: string,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (!claimedCoupons.includes(code)) {
      const rect = event.currentTarget.getBoundingClientRect();
      spawnCelebrationPetals(rect.left + rect.width / 2, rect.top);
    }
    onClaimCoupon(code);
  };

  return (
    <>
      {face === 'left' && (
      <section
        aria-label="Kuis kekompakan empat pertanyaan"
        className="relative min-h-full grid-paper-bg overflow-x-clip text-[var(--s-paper-text)] p-3.5 pt-7 sm:p-5 sm:pt-8 flex flex-col"
      >
        <FloralCornerCluster className="absolute -bottom-2 -left-2 w-24 opacity-25 rotate-180 z-0" />
        <div className="group relative z-10 flex-1 rounded-sm border-2 border-[var(--s-accent)]/75 p-3.5 pt-16 sm:p-5 sm:pt-20 bg-[var(--s-paper-elevated)]/60">
          <div className="pointer-events-none absolute -top-6 sm:-top-7 left-1/2 -translate-x-1/2">
            <SatinRibbonBow className="w-20 sm:w-24 h-auto drop-shadow-sm" />
          </div>

          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--s-paper-muted)]">
              Babak IV: Kuis &amp; Kupon
            </p>
            <h1 className="font-script text-4xl sm:text-5xl leading-none text-[var(--s-accent)] mt-0.5">
              Kuis Kompak
            </h1>
            <p className="text-xs text-[var(--s-paper-muted)] mt-1">
              Pilih jawaban paling cocok menurutmu ({answeredCount} dari {QUIZ_ITEMS.length} terjawab).
            </p>
          </div>

          <div
            aria-label={`Progres kuis ${answeredCount} dari ${QUIZ_ITEMS.length}`}
            className="w-full h-2 rounded-full bg-[var(--s-paper-tinted)] border border-[var(--s-paper-border)] overflow-hidden mt-2.5 mb-3.5"
          >
            <motion.div
              className="h-full bg-[var(--s-accent)]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            />
          </div>

          <h2 className="sr-only">Empat Pertanyaan Kuis Kompak</h2>
          <div className="space-y-3">
            {QUIZ_ITEMS.map((item) => {
              const selected = quizAnswers[item.id];
              const chosenOption = item.options.find((opt) => opt.label === selected);
              return (
                <div
                  key={item.id}
                  role="group"
                  aria-labelledby={`quiz-q-${item.id}`}
                  className="rounded-sm bg-[var(--s-paper-bg)] border border-[var(--s-paper-border)] p-3"
                >
                  <h3
                    id={`quiz-q-${item.id}`}
                    className="font-display text-sm sm:text-base font-bold text-[var(--s-paper-text)] leading-snug"
                  >
                    {item.question}
                  </h3>

                  <div className="grid grid-cols-1 gap-1.5 mt-2">
                    {item.options.map((opt) => {
                      const isChosen = selected === opt.label;
                      return (
                        <motion.button
                          key={opt.label}
                          type="button"
                          onClick={(e) => handleSelectOption(item.id, opt.label, e)}
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.985 }}
                          aria-pressed={isChosen}
                          className={`w-full min-h-[44px] px-3 py-2 rounded-sm border text-left text-xs sm:text-sm transition-colors duration-150 flex items-start gap-2.5 ${
                            isChosen
                              ? 'bg-[var(--s-accent)] text-[var(--s-accent-text)] border-[var(--s-accent)] font-semibold'
                              : 'bg-[var(--s-paper-elevated)] text-[var(--s-paper-text)] border-[var(--s-paper-border)] hover:border-[var(--s-accent)]'
                          }`}
                        >
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-xs text-[11px] font-bold shrink-0 mt-0.5 ${
                              isChosen
                                ? 'bg-[var(--s-paper-elevated)] text-[var(--s-accent)]'
                                : 'bg-[var(--s-paper-tinted)] text-[var(--s-paper-text)]'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="leading-snug">{opt.text}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence initial={false}>
                    {chosenOption && (
                      <motion.p
                        key={chosenOption.label}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        aria-live="polite"
                        className="mt-2.5 pt-2 border-t border-[var(--s-paper-border)] text-xs font-medium text-[var(--s-accent)] leading-relaxed"
                      >
                        {chosenOption.feedback}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {face === 'right' && (
      <section
        aria-label="Empat kupon cinta tanpa masa berlaku"
        className="relative min-h-full overflow-x-clip tartan-plaid-bg text-[var(--s-wine-text)] p-4 sm:p-5 flex flex-col"
      >
        <div>
          <div className="text-center">
            <VintageLabelBanner className="w-full max-w-[360px] mx-auto px-8 py-4 text-center">
              <h2 className="font-script text-4xl leading-none text-[var(--s-accent)]">
                Love Coupons
              </h2>
              <p className="text-xs text-[var(--s-paper-text)] mt-1">
                Berlaku seumur hidup tanpa syarat. Ketuk tiket untuk mengklaim ({claimedCoupons.length} / {COUPONS.length} terklaim).
              </p>
            </VintageLabelBanner>
          </div>

          <div className="mt-4 space-y-3">
            {COUPONS.map((coupon) => {
              const isClaimed = claimedCoupons.includes(coupon.code);
              return (
                <article
                  key={coupon.code}
                  className={`relative rounded-xs bg-[var(--s-ticket-bg)] text-[var(--s-ticket-text)] border shadow-md px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    isClaimed
                      ? 'border-[var(--s-accent)]/70'
                      : 'border-[var(--s-paper-border-strong)]'
                  }`}
                >
                  <span className="coupon-notch-left" aria-hidden="true" />
                  <span className="coupon-notch-right" aria-hidden="true" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="sm:pr-3 sm:border-r sm:border-dashed sm:border-[var(--s-paper-border-strong)] flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--s-accent)]">
                        {coupon.code}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--s-ticket-text)] leading-snug mt-0.5">
                        {coupon.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--s-ticket-muted)] mt-1">
                        {coupon.desc}
                      </p>
                    </div>

                    <div className="shrink-0 flex sm:flex-col items-center justify-between sm:justify-center gap-2 sm:w-28">
                      {isClaimed ? (
                        <motion.div
                          initial={{ scale: 1.25, rotate: -10, opacity: 0 }}
                          animate={{ scale: 1, rotate: -4, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xs border-2 border-[var(--s-accent)] text-[var(--s-accent)] text-xs font-bold uppercase tracking-wider"
                        >
                          <CheckIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Terklaim</span>
                        </motion.div>
                      ) : null}

                      <button
                        type="button"
                        onClick={(e) => handleClaim(coupon.code, e)}
                        aria-pressed={isClaimed}
                        aria-label={
                          isClaimed
                            ? `Batalkan klaim ${coupon.title}`
                            : `Klaim ${coupon.title}`
                        }
                        className={`min-h-[44px] px-3.5 rounded-sm text-xs font-semibold transition-all duration-150 active:scale-[0.96] ${
                          isClaimed
                            ? 'border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] text-[var(--s-ticket-text)] hover:bg-[var(--s-paper-tinted)]'
                            : 'bg-[var(--s-accent)] text-[var(--s-accent-text)] hover:bg-[var(--s-accent-hover)]'
                        }`}
                      >
                        {isClaimed ? 'Batal klaim' : 'Klaim kupon'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
