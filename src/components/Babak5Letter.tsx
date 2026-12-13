import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { COUPONS, MAIN_LETTER_PARAGRAPHS } from '../data/anniversaryData';
import {
  buildAnniversaryWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/anniversaryLogic';
import {
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  SendIcon,
} from './Icons';
import {
  GoldPaperclip,
  LaceVerticalTrim,
  TranslucentRoseWatermark,
  VintagePostageStamp,
} from './ScrapbookArt';

interface Babak5LetterProps {
  face: 'left' | 'right';
  claimedCoupons: string[];
  hugCount: number;
  wishText: string;
  onChangeWishText: (value: string) => void;
  onGoToCoupons: () => void;
}

export function Babak5Letter({
  face,
  claimedCoupons,
  hugCount,
  wishText,
  onChangeWishText,
  onGoToCoupons,
}: Babak5LetterProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const claimedObjects = COUPONS.filter((c) => claimedCoupons.includes(c.code));
  const messageBody = buildAnniversaryWhatsAppMessage(
    wishText,
    claimedObjects.map((c) => `${c.code}: ${c.title}`),
    hugCount
  );
  const waHref = buildWhatsAppHref(messageBody);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageBody);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <>
      {face === 'left' && (
      <section
        aria-label="Surat dua tahun untuk Jeni"
        className="relative min-h-full overflow-x-clip bg-[var(--s-wine-bg)] text-[var(--s-wine-text)] flex items-stretch"
      >
        <LaceVerticalTrim className="bg-[var(--s-wine-elevated)]" />
        <TranslucentRoseWatermark className="absolute -bottom-6 -right-6 w-48 h-48 opacity-15 z-0" />

        <div className="relative z-10 flex-1 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="border-y border-[var(--s-gold-on-wine)]/40 py-1 mb-3 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--s-gold-on-wine)]">
              <span>OUR LOVE STORY</span>
              <span className="tabular-nums">03.12.2024 — 03.12.2026</span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--s-gold-on-wine)]">
              Babak V: Surat &amp; Harapan
            </p>
            <h1 className="font-script text-4xl sm:text-5xl leading-tight text-[var(--s-wine-text)] mt-1.5">
              Happy 2nd Anniversary!
            </h1>
            <p className="font-display italic text-lg text-[var(--s-wine-muted)] pb-3 border-b border-[var(--s-wine-border)]">
              Surat Dua Tahun untuk Jeni
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--s-wine-text)]">
              {MAIN_LETTER_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-display italic text-lg text-[var(--s-gold-on-wine)]'
                      : idx === 1
                        ? 'first-letter:font-display first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-[var(--s-gold-on-wine)]'
                        : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-7 pt-4 border-t border-[var(--s-wine-border)] flex items-baseline justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--s-wine-muted)]">Selalu di pihakmu,</p>
              <p className="font-script text-4xl text-[var(--s-gold-on-wine)] leading-none mt-1">
                Mas (Rey)
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--s-wine-muted)] tabular-nums">
              3 Des 2026
            </span>
          </div>
        </div>
      </section>
      )}

      {face === 'right' && (
      <section
        aria-label="Kapsul harapan tahun ketiga dan ringkasan kupon"
        className="relative min-h-full grid-paper-bg overflow-x-clip text-[var(--s-paper-text)] p-4 sm:p-6 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--s-accent)]">
                Catatan Balasan Jeni
              </p>
              <h2 className="font-script text-4xl sm:text-5xl leading-none text-[var(--s-paper-text)] mt-0.5">
                Kapsul Harapan
              </h2>
              <p className="text-xs sm:text-sm text-[var(--s-paper-muted)] mt-1">
                Tulis harapan, doa, atau hal kecil yang ingin kita wujudkan bersama di tahun ketiga nanti.
              </p>
            </div>
            <VintagePostageStamp className="w-14 sm:w-16 h-auto opacity-80 rotate-6 shrink-0" />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="wish-textarea"
                className="block text-xs font-bold uppercase tracking-[0.12em] text-[var(--s-paper-text)]"
              >
                Harapan Tahun Ketiga
              </label>
              <AnimatePresence>
                {wishText.trim().length > 0 && (
                  <motion.span
                    initial={{ opacity: 0, x: 4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--s-accent)]"
                  >
                    <CheckIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Tersimpan otomatis</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <textarea
              id="wish-textarea"
              rows={4}
              value={wishText}
              onChange={(e) => onChangeWishText(e.target.value)}
              placeholder="Tulis harapan atau pesan untuk Mas di sini..."
              className="w-full resize-none rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] lined-stationery px-4 py-2 text-sm text-[var(--s-paper-text)] placeholder:text-[var(--s-paper-muted)]/75 focus:border-[var(--s-accent)]"
            />
          </div>

          {/* Kantong Kupon Terklaim dengan Empty State yang Jelas */}
          <div className="group relative rounded-sm border border-[var(--s-paper-border)] bg-[var(--s-paper-tinted)] p-4">
            <GoldPaperclip className="absolute -top-3.5 right-4 w-6 h-auto rotate-6 z-20 group-hover:rotate-12" />
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--s-paper-text)]">
                Kupon yang Diklaim ({claimedObjects.length})
              </h3>
              <span className="text-xs text-[var(--s-paper-muted)] tabular-nums">
                Peluk virtual: {hugCount}x
              </span>
            </div>

            {claimedObjects.length === 0 ? (
              <div className="space-y-2.5">
                <p className="text-xs leading-relaxed text-[var(--s-paper-muted)]">
                  Belum ada kupon yang masuk ke kantongmu. Pilih kupon favoritmu di Babak IV agar ikut terlampir di pesan balasan.
                </p>
                <button
                  type="button"
                  onClick={onGoToCoupons}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-sm border border-[var(--s-accent)] bg-[var(--s-paper-elevated)] text-xs font-semibold text-[var(--s-accent)] hover:bg-[var(--s-accent)] hover:text-[var(--s-accent-text)] transition-colors duration-150"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Pilih kupon di Babak IV</span>
                </button>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {claimedObjects.map((coupon, idx) => (
                  <motion.li
                    key={coupon.code}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[var(--s-paper-text)]"
                  >
                    <CheckIcon
                      className="w-4 h-4 text-[var(--s-accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[var(--s-accent)]">
                      {coupon.code}:
                    </span>
                    <span>{coupon.title}</span>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>

          {/* Pratinjau Pesan WhatsApp */}
          <div className="rounded-sm border border-[var(--s-paper-border)] bg-[var(--s-paper-elevated)]">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              aria-expanded={showPreview}
              aria-controls="wa-preview-panel"
              className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--s-paper-text)] hover:text-[var(--s-accent)]"
            >
              <span>Lihat pratinjau pesan WhatsApp</span>
              <ChevronDownIcon
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                  showPreview ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {showPreview && (
                <motion.div
                  id="wa-preview-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <pre className="px-4 pb-3 pt-2 border-t border-[var(--s-paper-border)] text-xs leading-relaxed text-[var(--s-paper-muted)] whitespace-pre-wrap font-sans">
                    {messageBody}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Tombol Kirim & Salin */}
        <div className="mt-6 pt-4 border-t border-[var(--s-paper-border)] space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-sm bg-[var(--s-accent)] text-[var(--s-accent-text)] text-xs sm:text-sm font-semibold hover:bg-[var(--s-accent-hover)] transition-all duration-150 active:scale-[0.97]"
            >
              <SendIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Kirim balasan ke WhatsApp Mas</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] text-xs sm:text-sm font-semibold text-[var(--s-paper-text)] hover:bg-[var(--s-paper-tinted)] transition-all duration-150 active:scale-[0.97]"
            >
              {copyStatus === 'copied' ? (
                <>
                  <CheckIcon className="w-4 h-4 shrink-0 text-[var(--s-accent)]" aria-hidden="true" />
                  <span className="text-[var(--s-accent)]">Tersalin!</span>
                </>
              ) : (
                <>
                  <CopyIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Salin teks balasan</span>
                </>
              )}
            </button>
          </div>

          <div aria-live="polite" className="min-h-[20px]">
            {copyStatus === 'copied' && (
              <p className="text-xs font-semibold text-[var(--s-accent)]">
                Teks balasan berhasil disalin ke papan klip.
              </p>
            )}
            {copyStatus === 'error' && (
              <p role="alert" className="text-xs font-semibold text-[var(--s-accent)]">
                Gagal menyalin otomatis. Buka pratinjau pesan di atas untuk menyalin manual.
              </p>
            )}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
