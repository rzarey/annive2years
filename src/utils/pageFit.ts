import { BabakNumber } from '../types/anniversary';

export function sheetAngle(direction: 1 | -1, phase: 'start' | 'run'): number {
  if (direction === 1) return phase === 'run' ? -180 : 0;
  return phase === 'run' ? 0 : -180;
}

export function spreadForPage(pageIndex: number, spreadCount = 5): number {
  const clamped = Math.max(0, pageIndex);
  return Math.min(spreadCount - 1, Math.floor(clamped / 2));
}

export function totalBookPages(snapshotCount = 6): number {
  return 9 + Math.max(1, snapshotCount);
}

export function couponsPageIndex(snapshotCount = 6): number {
  return 6 + Math.max(1, snapshotCount);
}

export function pageForBabak(babak: BabakNumber, snapshotCount = 6): number {
  const snapshots = Math.max(1, snapshotCount);
  switch (babak) {
    case 1:
      return 0;
    case 2:
      return 2;
    case 3:
      return 3 + snapshots;
    case 4:
      return 5 + snapshots;
    case 5:
      return 7 + snapshots;
  }
}

export function babakForPage(pageIndex: number, snapshotCount = 6): BabakNumber {
  const snapshots = Math.max(1, snapshotCount);
  if (pageIndex < 2) return 1;
  if (pageIndex < 3 + snapshots) return 2;
  if (pageIndex < 5 + snapshots) return 3;
  if (pageIndex < 7 + snapshots) return 4;
  return 5;
}
