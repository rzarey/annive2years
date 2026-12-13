import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pencil, PenLine, Trash2 } from 'lucide-react';
import {
  formatNoteTimestamp,
  getNoteSheetMeta,
  NoteAuthor,
  PageNote,
} from '../utils/notesStorage';
import {
  BurgundyTapeStrip,
  PressedFlowerSprig,
  WashiTapeStrip,
} from './ScrapbookArt';

interface NoteSheetProps {
  pageIndex: number;
  notes: PageNote[];
  author: NoteAuthor;
  draftText: string;
  onChangeAuthor: (author: NoteAuthor) => void;
  onChangeDraft: (pageIndex: number, value: string) => void;
  onAddNote: (pageIndex: number, text: string) => void;
  onUpdateNote: (pageIndex: number, noteId: string, text: string) => void;
  onDeleteNote: (pageIndex: number, noteId: string) => void;
}

const AUTHORS: readonly NoteAuthor[] = ['Jeni', 'Rey'];

export function NoteSheet({
  pageIndex,
  notes,
  author,
  draftText,
  onChangeAuthor,
  onChangeDraft,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: NoteSheetProps) {
  const meta = getNoteSheetMeta(pageIndex);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    setEditingId(null);
    setEditingText('');
  }, [pageIndex]);

  const handleSubmit = (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!draftText.trim()) return;
    onAddNote(pageIndex, draftText);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleSubmit();
    }
  };

  const startEditing = (note: PageNote) => {
    setEditingId(note.id);
    setEditingText(note.text);
  };

  const saveEdit = (noteId: string) => {
    if (!editingText.trim()) return;
    onUpdateNote(pageIndex, noteId, editingText);
    setEditingId(null);
    setEditingText('');
  };

  return (
    <section
      aria-label={`Lembar catatan untuk halaman ${pageIndex + 1}`}
      className="relative min-h-full flex flex-col justify-between grid-paper-bg overflow-x-clip text-[var(--s-paper-text)] px-5 py-5 sm:px-8 sm:py-7"
    >
      <PressedFlowerSprig className="absolute bottom-2 right-2 w-16 sm:w-20 opacity-25 -rotate-6 z-0" />
      {pageIndex % 2 === 0 ? (
        <WashiTapeStrip className="relative z-10 mx-auto -mt-2 mb-2 w-24 sm:w-28 h-auto opacity-80 -rotate-1" />
      ) : (
        <BurgundyTapeStrip className="relative z-10 mx-auto -mt-2 mb-2 w-24 sm:w-28 h-auto opacity-85 rotate-1" />
      )}
      <div className="relative z-10 border-l-2 border-[var(--s-accent)]/25 pl-4 sm:pl-5 flex-1 flex flex-col">
        {/* Header Lembar Catatan */}
        <header className="pb-3 border-b border-[var(--s-paper-border)] flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--s-accent)]">
                Lembar {meta.sheetNumber}
              </span>
              <span className="text-[11px] text-[var(--s-paper-muted)]">·</span>
              <span className="text-[11px] font-medium text-[var(--s-paper-muted)]">
                {notes.length > 0 ? `${notes.length} catatan tersimpan` : 'Lembar kosong'}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight text-[var(--s-paper-text)] mt-1">
              {meta.title}
            </h2>
            <p className="text-xs text-[var(--s-paper-muted)] mt-0.5 truncate">
              {meta.subtitle}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--s-paper-border)] bg-[var(--s-paper-tinted)] text-[var(--s-accent)]"
          >
            <PenLine className="w-4 h-4" />
          </span>
        </header>

        {/* Form Tulis Catatan */}
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
            <span className="text-xs font-semibold text-[var(--s-paper-muted)]">
              Ditulis oleh:
            </span>
            <div
              role="group"
              aria-label="Pilih penulis catatan"
              className="inline-flex rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-tinted)] p-0.5"
            >
              {AUTHORS.map((name) => {
                const active = author === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => onChangeAuthor(name)}
                    aria-pressed={active}
                    className={`relative px-3 py-1 text-xs font-semibold rounded-xs transition-colors duration-150 ${
                      active
                        ? 'text-[var(--s-accent-text)]'
                        : 'text-[var(--s-paper-muted)] hover:text-[var(--s-paper-text)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`author-pill-${pageIndex}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-xs bg-[var(--s-accent)] shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-sm border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-elevated)] overflow-hidden shadow-xs">
            <textarea
              value={draftText}
              onChange={(e) => onChangeDraft(pageIndex, e.target.value)}
              onKeyDown={handleKeyDown}
              rows={4}
              placeholder="Tulis catatan, kesan, atau balasan kecil di balik halaman ini..."
              aria-label={`Tulis catatan untuk ${meta.title}`}
              className="w-full resize-none bg-transparent lined-stationery px-3.5 py-2 text-sm text-[var(--s-paper-text)] placeholder:text-[var(--s-paper-muted)]/65 focus:outline-none"
            />
            <div className="px-3 py-2 bg-[var(--s-paper-tinted)]/75 border-t border-[var(--s-paper-border)] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[var(--s-paper-muted)]">
                Ctrl/Cmd + Enter untuk simpan
              </span>
              <button
                type="submit"
                disabled={!draftText.trim()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[var(--s-accent)] text-[var(--s-accent-text)] text-xs font-semibold transition-all duration-150 hover:bg-[var(--s-accent-hover)] active:scale-[0.96] disabled:opacity-40"
              >
                Simpan catatan
              </button>
            </div>
          </div>
        </form>

        {/* Daftar Catatan Tersimpan */}
        <div className="mt-5 flex-1">
          {notes.length === 0 ? (
            <div className="lined-stationery rounded-sm border border-dashed border-[var(--s-paper-border)] px-4 py-5 text-center">
              <p className="font-display text-base italic text-[var(--s-paper-muted)]">
                Belum ada tulisan di lembar ini. Tinggalkan jejak kecil buat dibaca lagi nanti.
              </p>
            </div>
          ) : (
            <ul className="space-y-3" aria-label="Daftar catatan tersimpan">
              <AnimatePresence initial={false}>
                {notes.map((note) => {
                  const isEditing = editingId === note.id;
                  const isJeni = note.author === 'Jeni';
                  return (
                    <motion.li
                      key={note.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="rounded-sm border border-[var(--s-paper-border)] bg-[var(--s-paper-elevated)] px-3.5 py-3 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2 min-w-0 flex-wrap">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-xs text-[11px] font-semibold ${
                              isJeni
                                ? 'bg-[var(--s-ticket-bg)] text-[var(--s-ticket-text)] border border-[var(--s-paper-border)]'
                                : 'bg-[var(--s-accent)] text-[var(--s-accent-text)]'
                            }`}
                          >
                            {note.author}
                          </span>
                          <span className="text-[11px] text-[var(--s-paper-muted)]">
                            {formatNoteTimestamp(note.updatedAt ?? note.createdAt)}
                            {note.updatedAt ? ' · diedit' : ''}
                          </span>
                        </div>

                        {!isEditing && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEditing(note)}
                              aria-label={`Edit catatan dari ${note.author}`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-xs text-[11px] font-medium text-[var(--s-paper-muted)] hover:text-[var(--s-paper-text)] hover:bg-[var(--s-paper-tinted)] transition-all active:scale-[0.96]"
                            >
                              <Pencil className="w-3 h-3" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteNote(pageIndex, note.id)}
                              aria-label={`Hapus catatan dari ${note.author}`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-xs text-[11px] font-medium text-[var(--s-accent)] hover:bg-[var(--s-ticket-bg)] transition-all active:scale-[0.96]"
                            >
                              <Trash2 className="w-3 h-3" aria-hidden="true" />
                              <span>Hapus</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="mt-1.5 space-y-2">
                          <textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            rows={3}
                            aria-label="Edit isi catatan"
                            className="w-full resize-none rounded-xs border border-[var(--s-paper-border-strong)] bg-[var(--s-paper-bg)] lined-stationery px-2.5 py-1.5 text-sm text-[var(--s-paper-text)] focus:outline-none"
                          />
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(null);
                                setEditingText('');
                              }}
                              className="px-2.5 py-1 rounded-xs border border-[var(--s-paper-border)] text-xs font-medium text-[var(--s-paper-muted)] hover:text-[var(--s-paper-text)] transition-transform active:scale-[0.96]"
                            >
                              Batal
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEdit(note.id)}
                              disabled={!editingText.trim()}
                              className="px-3 py-1 rounded-xs bg-[var(--s-accent)] text-[var(--s-accent-text)] text-xs font-semibold transition-transform active:scale-[0.96] disabled:opacity-40"
                            >
                              Simpan
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed text-[var(--s-paper-text)] whitespace-pre-wrap break-words">
                          {note.text}
                        </p>
                      )}
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
