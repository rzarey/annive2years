function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getThemePaletteTokens(): string[] {
  const styles = getComputedStyle(document.documentElement);
  return [
    styles.getPropertyValue('--s-accent').trim(),
    styles.getPropertyValue('--s-gold-on-wine').trim(),
    styles.getPropertyValue('--s-ticket-bg').trim(),
  ].filter(Boolean);
}

export function spawnCelebrationPetals(originX?: number, originY?: number): void {
  if (prefersReducedMotion()) return;
  const palette = getThemePaletteTokens();
  if (palette.length === 0) return;

  const baseX = originX ?? window.innerWidth / 2;
  const baseY = originY ?? window.innerHeight * 0.35;

  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('div');
    const isLong = i % 3 === 0;
    piece.className = isLong
      ? 'celebration-petal w-2.5 h-1.5 rounded-xs'
      : 'celebration-petal w-2 h-2 rounded-full';
    piece.style.backgroundColor = palette[i % palette.length];
    const spreadX = (Math.random() - 0.5) * 260;
    const spreadY = (Math.random() - 0.5) * 90;
    piece.style.left = `${Math.max(12, Math.min(window.innerWidth - 12, baseX + spreadX))}px`;
    piece.style.top = `${Math.max(12, Math.min(window.innerHeight - 12, baseY + spreadY))}px`;
    piece.style.setProperty('--drift-x', `${Math.round((Math.random() - 0.5) * 90)}px`);
    piece.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 1800);
  }
}
