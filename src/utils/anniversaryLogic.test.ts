import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAnniversaryWhatsAppMessage,
  buildWhatsAppHref,
  calculateElapsedSinceAnniversary,
  padTwoDigits,
} from './anniversaryLogic';

test('calculateElapsedSinceAnniversary computes exact days, hours, minutes, seconds', () => {
  const start = '2024-12-03T00:00:00+07:00';
  const target = new Date('2026-12-03T03:04:05+07:00').getTime();
  const res = calculateElapsedSinceAnniversary(target, start);
  assert.deepEqual(res, { days: 730, hours: 3, minutes: 4, seconds: 5 });
});

test('calculateElapsedSinceAnniversary clamps negative differences to zero', () => {
  const start = '2024-12-03T00:00:00+07:00';
  const before = new Date('2024-12-02T23:59:59+07:00').getTime();
  assert.deepEqual(calculateElapsedSinceAnniversary(before, start), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
});

test('padTwoDigits formats single and double digits cleanly', () => {
  assert.equal(padTwoDigits(4), '04');
  assert.equal(padTwoDigits(12), '12');
});

test('buildAnniversaryWhatsAppMessage includes wish, claimed coupons, and hugs with zero em dashes', () => {
  const msg = buildAnniversaryWhatsAppMessage(
    'Semoga makin kompak jalan bareng.',
    ['ANNIV 01', 'ANNIV 03'],
    5
  );
  assert.ok(msg.includes('balasan Jeni'));
  assert.ok(msg.includes('Semoga makin kompak jalan bareng.'));
  assert.ok(msg.includes('1. ANNIV 01'));
  assert.ok(msg.includes('2. ANNIV 03'));
  assert.ok(msg.includes('5 kali'));
  assert.equal(msg.includes('\u2014'), false);

  const href = buildWhatsAppHref(msg, '6281234567890');
  assert.ok(href.startsWith('https://wa.me/6281234567890?text='));
});
