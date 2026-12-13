import { POLAROIDS } from '../data/anniversaryData';

export type NoteAuthor = 'Jeni' | 'Rey';

export interface PageNote {
  id: string;
  pageIndex: number;
  author: NoteAuthor;
  text: string;
  createdAt: string;
  updatedAt?: string;
}

export type NotesByPage = Record<number, PageNote[]>;
export type DraftsByPage = Record<number, string>;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const NOTES_STORAGE_KEY = 'rey-jeni-page-notes-v3';
export const AUTHOR_STORAGE_KEY = 'rey-jeni-note-author-v3';
export const DRAFT_STORAGE_KEY = 'rey-jeni-note-drafts-v3';
const SNAPSHOT_CONTENT_LABELS = POLAROIDS.map((item, idx) => {
  const shortTitle = item.title.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return `Babak II · Love Snapshot ${idx + 1}/${POLAROIDS.length}: ${shortTitle}`;
});

export const PAGE_CONTENT_LABELS: readonly string[] = [
  'Babak I · Sampul Edisi Dua Tahun',
  'Babak I · Kalender Des 2024 & Amplop Sambutan',
  'Babak II · Jejak Langkah & Vinyl Komang',
  ...SNAPSHOT_CONTENT_LABELS,
  'Babak III · Secret Notes (3 Kartu Gosok)',
  'Babak III · Amplop Open When...',
  'Babak IV · Kuis Kompak',
  'Babak IV · Love Coupons',
  'Babak V · Surat Dua Tahun',
  'Babak V · Kapsul Harapan & WhatsApp',
];

export const TOTAL_BOOK_PAGES = PAGE_CONTENT_LABELS.length;

export function getNoteSheetMeta(pageIndex: number): {
  sheetNumber: string;
  title: string;
  subtitle: string;
} {
  const clamped = Math.max(1, Math.min(TOTAL_BOOK_PAGES - 1, pageIndex));
  const sheetNumber = String(clamped).padStart(2, '0');

  return {
    sheetNumber,
    title: `Catatan di Balik Halaman ${clamped}`,
    subtitle: PAGE_CONTENT_LABELS[clamped - 1] ?? `Halaman ${clamped}`,
  };
}

function getBrowserStorage(storage?: StorageLike): StorageLike | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function createNoteId(now = new Date()): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `note-${now.getTime()}-${rand}`;
}

export function loadAllNotes(storage?: StorageLike): NotesByPage {
  const store = getBrowserStorage(storage);
  if (!store) return {};
  try {
    const raw = store.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};

    const result: NotesByPage = {};
    for (const [key, value] of Object.entries(parsed)) {
      const idx = Number(key);
      if (!Number.isInteger(idx) || idx < 1 || idx >= TOTAL_BOOK_PAGES) continue;
      if (!Array.isArray(value)) continue;

      const validNotes = value.filter((item): item is PageNote => {
        if (!item || typeof item !== 'object') return false;
        const n = item as Partial<PageNote>;
        return (
          typeof n.id === 'string' &&
          typeof n.text === 'string' &&
          (n.author === 'Jeni' || n.author === 'Rey') &&
          typeof n.createdAt === 'string'
        );
      });

      if (validNotes.length > 0) {
        result[idx] = validNotes.map((n) => ({
          ...n,
          pageIndex: idx,
        }));
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveAllNotes(notesMap: NotesByPage, storage?: StorageLike): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  try {
    store.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi peramban
  }
}

export function getNotesForPage(notesMap: NotesByPage, pageIndex: number): PageNote[] {
  return notesMap[pageIndex] ?? [];
}

export function addPageNote(
  notesMap: NotesByPage,
  input: {
    pageIndex: number;
    author: NoteAuthor;
    text: string;
    now?: Date;
    id?: string;
  }
): NotesByPage {
  const trimmed = input.text.trim();
  if (!trimmed) return notesMap;

  const now = input.now ?? new Date();
  const note: PageNote = {
    id: input.id ?? createNoteId(now),
    pageIndex: input.pageIndex,
    author: input.author,
    text: trimmed,
    createdAt: now.toISOString(),
  };

  const existing = notesMap[input.pageIndex] ?? [];
  return {
    ...notesMap,
    [input.pageIndex]: [note, ...existing],
  };
}

export function updatePageNote(
  notesMap: NotesByPage,
  pageIndex: number,
  noteId: string,
  text: string,
  now = new Date()
): NotesByPage {
  const trimmed = text.trim();
  if (!trimmed) return notesMap;

  const existing = notesMap[pageIndex];
  if (!existing || existing.length === 0) return notesMap;

  let changed = false;
  const updated = existing.map((note) => {
    if (note.id !== noteId) return note;
    changed = true;
    return {
      ...note,
      text: trimmed,
      updatedAt: now.toISOString(),
    };
  });

  if (!changed) return notesMap;
  return {
    ...notesMap,
    [pageIndex]: updated,
  };
}

export function deletePageNote(
  notesMap: NotesByPage,
  pageIndex: number,
  noteId: string
): NotesByPage {
  const existing = notesMap[pageIndex];
  if (!existing || existing.length === 0) return notesMap;

  const filtered = existing.filter((note) => note.id !== noteId);
  if (filtered.length === existing.length) return notesMap;

  const next = { ...notesMap };
  if (filtered.length === 0) {
    delete next[pageIndex];
  } else {
    next[pageIndex] = filtered;
  }
  return next;
}

export function loadPreferredAuthor(storage?: StorageLike): NoteAuthor {
  const store = getBrowserStorage(storage);
  if (!store) return 'Jeni';
  try {
    const raw = store.getItem(AUTHOR_STORAGE_KEY);
    return raw === 'Rey' ? 'Rey' : 'Jeni';
  } catch {
    return 'Jeni';
  }
}

export function savePreferredAuthor(author: NoteAuthor, storage?: StorageLike): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  try {
    store.setItem(AUTHOR_STORAGE_KEY, author);
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi peramban
  }
}

export function loadDrafts(storage?: StorageLike): DraftsByPage {
  const store = getBrowserStorage(storage);
  if (!store) return {};
  try {
    const raw = store.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};

    const result: DraftsByPage = {};
    for (const [key, value] of Object.entries(parsed)) {
      const idx = Number(key);
      if (Number.isInteger(idx) && idx >= 1 && idx < TOTAL_BOOK_PAGES && typeof value === 'string') {
        result[idx] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveDrafts(drafts: DraftsByPage, storage?: StorageLike): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  try {
    store.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi peramban
  }
}

export function formatNoteTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';

  try {
    const formatted = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    }).format(date);
    return `${formatted} WIB`;
  } catch {
    return iso;
  }
}

export function formatPageNotesForShare(pageIndex: number, notes: PageNote[]): string {
  const meta = getNoteSheetMeta(pageIndex);
  if (notes.length === 0) {
    return `${meta.title} (${meta.subtitle})\nBelum ada catatan di lembar ini.`;
  }

  const lines = [
    `${meta.title} (${meta.subtitle})`,
    '',
    ...notes.map((note) => {
      const time = formatNoteTimestamp(note.updatedAt ?? note.createdAt);
      const editedTag = note.updatedAt ? ' [diedit]' : '';
      return `- ${note.author} (${time}${editedTag}):\n  ${note.text}`;
    }),
  ];

  return lines.join('\n');
}

export function formatAllNotesForExport(notesMap: NotesByPage): string {
  const sections: string[] = [];

  for (let i = 1; i < TOTAL_BOOK_PAGES; i += 1) {
    const notes = notesMap[i] ?? [];
    if (notes.length === 0) continue;
    sections.push(formatPageNotesForShare(i, notes));
  }

  if (sections.length === 0) {
    return 'Buku Catatan Rey & Jeni (Edisi Dua Tahun)\nBelum ada catatan yang tersimpan.';
  }

  return [
    'Buku Catatan Rey & Jeni (Edisi Dua Tahun)',
    '==========================================',
    '',
    sections.join('\n\n---\n\n'),
  ].join('\n');
}
