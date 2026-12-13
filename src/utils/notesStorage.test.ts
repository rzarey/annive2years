import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addPageNote,
  deletePageNote,
  formatAllNotesForExport,
  formatNoteTimestamp,
  formatPageNotesForShare,
  getNoteSheetMeta,
  getNotesForPage,
  loadAllNotes,
  loadDrafts,
  loadPreferredAuthor,
  NotesByPage,
  saveAllNotes,
  saveDrafts,
  savePreferredAuthor,
  StorageLike,
  TOTAL_BOOK_PAGES,
  updatePageNote,
} from './notesStorage';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem(key) {
      return map.get(key) ?? null;
    },
    setItem(key, value) {
      map.set(key, value);
    },
  };
}

test('getNoteSheetMeta labels turned note sheets 01..16 and clamps index 0 safely', () => {
  assert.equal(TOTAL_BOOK_PAGES, 17);

  const coverClamped = getNoteSheetMeta(0);
  assert.equal(coverClamped.sheetNumber, '01');
  assert.equal(coverClamped.title, 'Catatan di Balik Halaman 1');

  const second = getNoteSheetMeta(1);
  assert.equal(second.sheetNumber, '01');
  assert.equal(second.title, 'Catatan di Balik Halaman 1');
  assert.match(second.subtitle, /Sampul Edisi Dua Tahun/);

  const snapshotFirst = getNoteSheetMeta(4);
  assert.equal(snapshotFirst.sheetNumber, '04');
  assert.match(snapshotFirst.subtitle, /Love Snapshot 1\/8/);

  const last = getNoteSheetMeta(16);
  assert.equal(last.sheetNumber, '16');
  assert.equal(last.title, 'Catatan di Balik Halaman 16');
  assert.match(last.subtitle, /Surat Dua Tahun/);
});

test('addPageNote, updatePageNote, and deletePageNote manage notes immutably', () => {
  const createdAt = new Date('2026-12-03T10:00:00.000Z');
  const updatedAt = new Date('2026-12-03T10:05:00.000Z');

  let notes: NotesByPage = {};
  notes = addPageNote(notes, {
    pageIndex: 2,
    author: 'Jeni',
    text: '   Lagu Komang selalu bikin inget malam itu.   ',
    now: createdAt,
    id: 'n-1',
  });

  assert.equal(getNotesForPage(notes, 2).length, 1);
  assert.equal(getNotesForPage(notes, 2)[0].text, 'Lagu Komang selalu bikin inget malam itu.');
  assert.equal(getNotesForPage(notes, 2)[0].author, 'Jeni');

  // Empty/whitespace text should be ignored
  const unchanged = addPageNote(notes, {
    pageIndex: 2,
    author: 'Rey',
    text: '   ',
    now: createdAt,
  });
  assert.equal(unchanged, notes);

  // Update note
  notes = updatePageNote(notes, 2, 'n-1', 'Lagu Komang tetap jadi favorit kita.', updatedAt);
  assert.equal(getNotesForPage(notes, 2)[0].text, 'Lagu Komang tetap jadi favorit kita.');
  assert.equal(getNotesForPage(notes, 2)[0].updatedAt, updatedAt.toISOString());

  // Delete note
  notes = deletePageNote(notes, 2, 'n-1');
  assert.equal(getNotesForPage(notes, 2).length, 0);
  assert.equal(notes[2], undefined);
});

test('notes, author preference, and drafts round-trip through StorageLike', () => {
  const storage = createMemoryStorage();
  const now = new Date('2026-12-03T12:30:00.000Z');

  let notes: NotesByPage = {};
  notes = addPageNote(notes, {
    pageIndex: 0,
    author: 'Rey',
    text: 'Catatan lama di sampul.',
    now,
    id: 'n-cover-ignored',
  });
  notes = addPageNote(notes, {
    pageIndex: 1,
    author: 'Rey',
    text: 'Selamat dua tahun, Jeni.',
    now,
    id: 'n-page1',
  });
  saveAllNotes(notes, storage);
  savePreferredAuthor('Rey', storage);
  saveDrafts({ 0: 'Draft sampul diabaikan', 1: 'Draft halaman 2...' }, storage);

  const loadedNotes = loadAllNotes(storage);
  assert.equal(loadedNotes[0], undefined);
  assert.equal(loadedNotes[1]?.length, 1);
  assert.equal(loadedNotes[1]?.[0].text, 'Selamat dua tahun, Jeni.');
  assert.equal(loadPreferredAuthor(storage), 'Rey');
  const loadedDrafts = loadDrafts(storage);
  assert.equal(loadedDrafts[0], undefined);
  assert.equal(loadedDrafts[1], 'Draft halaman 2...');
});

test('formatPageNotesForShare and formatAllNotesForExport produce clean readable text', () => {
  const now = new Date('2026-12-03T11:00:00.000Z');
  let notes: NotesByPage = {};
  notes = addPageNote(notes, {
    pageIndex: 3,
    author: 'Jeni',
    text: 'Foto kopi pertama kita paling lucu!',
    now,
    id: 'n-p4',
  });

  const time = formatNoteTimestamp(now.toISOString());
  assert.match(time, /WIB$/);

  const singleShare = formatPageNotesForShare(3, getNotesForPage(notes, 3));
  assert.match(singleShare, /Catatan di Balik Halaman 3/);
  assert.match(singleShare, /Jeni/);
  assert.match(singleShare, /Foto kopi pertama kita paling lucu!/);

  const allExport = formatAllNotesForExport(notes);
  assert.match(allExport, /Buku Catatan Rey & Jeni/);
  assert.match(allExport, /Foto kopi pertama kita paling lucu!/);

  const emptyExport = formatAllNotesForExport({});
  assert.match(emptyExport, /Belum ada catatan yang tersimpan/);
});
