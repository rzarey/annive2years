import { ANNIVERSARY_START_ISO, WHATSAPP_NUMBER } from '../data/anniversaryData';

export interface ElapsedDuration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function calculateElapsedSinceAnniversary(
  nowMs: number,
  startIso: string = ANNIVERSARY_START_ISO
): ElapsedDuration {
  const startMs = new Date(startIso).getTime();
  if (Number.isNaN(startMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diffSeconds = Math.max(0, Math.floor((nowMs - startMs) / 1000));
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function padTwoDigits(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function buildAnniversaryWhatsAppMessage(
  wishText: string,
  claimedCoupons: string[],
  hugCount: number
): string {
  const cleanWish = wishText.trim();
  const couponSummary =
    claimedCoupons.length > 0
      ? claimedCoupons.map((code, idx) => `${idx + 1}. ${code}`).join('\n')
      : 'Belum ada kupon yang diklaim (bisa dipilih kapan saja).';

  const lines = [
    'Halo Mas Rey, ini balasan Jeni dari Buku Kenangan 2nd Anniversary kita:',
    '',
    'Harapan untuk tahun ketiga:',
    cleanWish || '(Belum sempat menuliskan harapan khusus, tapi siap melangkah bareng di tahun ketiga.)',
    '',
    `Kupon yang diklaim (${claimedCoupons.length}):`,
    couponSummary,
    '',
    `Total peluk virtual terkirim: ${hugCount} kali.`,
  ];

  return lines.join('\n');
}

export function buildWhatsAppHref(
  message: string,
  phone: string = WHATSAPP_NUMBER
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
