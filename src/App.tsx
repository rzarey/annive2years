import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { POLAROIDS } from './data/anniversaryData';
import { BabakNumber } from './types/anniversary';
import { soundtrack } from './utils/audio';
import {
  babakForPage,
  couponsPageIndex,
  pageForBabak,
  totalBookPages,
} from './utils/pageFit';
import {
  addPageNote,
  deletePageNote,
  DraftsByPage,
  getNotesForPage,
  loadAllNotes,
  loadDrafts,
  loadPreferredAuthor,
  NoteAuthor,
  NotesByPage,
  saveAllNotes,
  saveDrafts,
  savePreferredAuthor,
  updatePageNote,
} from './utils/notesStorage';
import { useMediaQuery } from './utils/useMediaQuery';
import { Header } from './components/Header';
import { FooterNav } from './components/FooterNav';
import { DeskScene } from './components/DeskScene';
import { DeskCompactTray, DeskObjects3D } from './components/DeskObjects3D';
import { PaperBook } from './components/PaperBook';
import { NoteSheet } from './components/NoteSheet';
import { Babak1Gate } from './components/Babak1Gate';
import { Babak2Memories } from './components/Babak2Memories';
import { Babak3Secrets } from './components/Babak3Secrets';
import { Babak4QuizCoupons } from './components/Babak4QuizCoupons';
import { Babak5Letter } from './components/Babak5Letter';

const STORAGE_KEY = 'rey-jeni-2nd-anniv-v3';
const SNAPSHOT_COUNT = POLAROIDS.length;
const PAGE_COUNT = totalBookPages(SNAPSHOT_COUNT);

interface SavedKeepsakeState {
  hugCount: number;
  claimedCoupons: string[];
  quizAnswers: Record<number, 'A' | 'B'>;
  wishText: string;
}

function loadSavedState(): SavedKeepsakeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        hugCount: 0,
        claimedCoupons: [],
        quizAnswers: {},
        wishText: '',
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedKeepsakeState>;
    return {
      hugCount: typeof parsed.hugCount === 'number' ? parsed.hugCount : 0,
      claimedCoupons: Array.isArray(parsed.claimedCoupons) ? parsed.claimedCoupons : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      wishText: typeof parsed.wishText === 'string' ? parsed.wishText : '',
    };
  } catch {
    return {
      hugCount: 0,
      claimedCoupons: [],
      quizAnswers: {},
      wishText: '',
    };
  }
}

export default function App() {
  const initial = loadSavedState();

  const [pageIndex, setPageIndex] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const userPausedRef = useRef(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [hugCount, setHugCount] = useState(initial.hugCount);
  const [claimedCoupons, setClaimedCoupons] = useState<string[]>(initial.claimedCoupons);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, 'A' | 'B'>>(initial.quizAnswers);
  const [wishText, setWishText] = useState(initial.wishText);
  const [notesMap, setNotesMap] = useState<NotesByPage>(() => loadAllNotes());
  const [noteAuthor, setNoteAuthor] = useState<NoteAuthor>(() => loadPreferredAuthor());
  const [noteDrafts, setNoteDrafts] = useState<DraftsByPage>(() => loadDrafts());

  useEffect(() => {
    try {
      const payload: SavedKeepsakeState = {
        hugCount,
        claimedCoupons,
        quizAnswers,
        wishText,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi peramban
    }
  }, [hugCount, claimedCoupons, quizAnswers, wishText]);

  useEffect(() => {
    saveAllNotes(notesMap);
  }, [notesMap]);

  useEffect(() => {
    savePreferredAuthor(noteAuthor);
  }, [noteAuthor]);

  useEffect(() => {
    saveDrafts(noteDrafts);
  }, [noteDrafts]);

  useEffect(() => {
    try {
      const legacyKeys = [
        'rey-jeni-2nd-anniv-v1',
        'rey-jeni-2nd-anniv-v2',
        'rey-jeni-page-notes-v1',
        'rey-jeni-page-notes-v2',
        'rey-jeni-note-author-v1',
        'rey-jeni-note-author-v2',
        'rey-jeni-note-drafts-v1',
        'rey-jeni-note-drafts-v2',
      ];
      for (const key of legacyKeys) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi peramban
    }
    document.documentElement.classList.remove('desk-light');

    const interactionEvents = ['pointerdown', 'touchstart', 'keydown', 'click'] as const;
    const listenerOptions: AddEventListenerOptions = { capture: true, passive: true };
    let listenersAttached = false;

    const detachInteractionListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      for (const eventName of interactionEvents) {
        window.removeEventListener(eventName, handleFirstInteraction, listenerOptions);
      }
    };

    const handleFirstInteraction = () => {
      if (userPausedRef.current || soundtrack.isPlaying()) {
        detachInteractionListeners();
        return;
      }
      void soundtrack.start().then((started) => {
        if (started || userPausedRef.current) {
          detachInteractionListeners();
        }
      });
    };

    const attachInteractionListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      for (const eventName of interactionEvents) {
        window.addEventListener(eventName, handleFirstInteraction, listenerOptions);
      }
    };

    const unsubscribe = soundtrack.subscribe((playing) => {
      setIsAudioPlaying(playing);
      if (playing || userPausedRef.current) {
        detachInteractionListeners();
      }
    });

    setIsAudioPlaying(soundtrack.isPlaying());
    attachInteractionListeners();
    void soundtrack.start().then((started) => {
      if (started || userPausedRef.current) {
        detachInteractionListeners();
      }
    });

    return () => {
      detachInteractionListeners();
      unsubscribe();
      soundtrack.stop();
    };
  }, []);

  const isDesktop = useMediaQuery('(min-width: 960px)');
  const currentBabak = babakForPage(pageIndex, SNAPSHOT_COUNT);

  useEffect(() => {
    setIsTurning(false);
  }, [isDesktop]);

  const goToPage = useCallback(
    (target: number) => {
      if (isTurning || target === pageIndex || target < 0 || target >= PAGE_COUNT) return;
      if (isDesktop) {
        setIsTurning(true);
      }
      setPageIndex(target);
    },
    [isTurning, pageIndex, isDesktop]
  );

  const navigateToBabak = useCallback(
    (target: BabakNumber) => {
      goToPage(pageForBabak(target, SNAPSHOT_COUNT));
    },
    [goToPage]
  );

  const handlePrev = useCallback(() => {
    goToPage(pageIndex - 1);
  }, [goToPage, pageIndex]);

  const handleNext = useCallback(() => {
    goToPage(pageIndex + 1);
  }, [goToPage, pageIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const handleToggleAudio = () => {
    if (isAudioPlaying) {
      userPausedRef.current = true;
      soundtrack.stop();
    } else {
      userPausedRef.current = false;
      void soundtrack.start();
    }
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    if (!userPausedRef.current && !soundtrack.isPlaying()) {
      void soundtrack.start();
    }
  };

  const handleAnswerQuiz = (questionId: number, option: 'A' | 'B') => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleClaimCoupon = (code: string) => {
    setClaimedCoupons((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  const handleChangeDraft = useCallback((targetPage: number, value: string) => {
    setNoteDrafts((prev) => ({ ...prev, [targetPage]: value }));
  }, []);

  const handleAddNote = useCallback(
    (targetPage: number, text: string) => {
      setNotesMap((prev) =>
        addPageNote(prev, { pageIndex: targetPage, author: noteAuthor, text })
      );
      setNoteDrafts((prev) => {
        const next = { ...prev };
        delete next[targetPage];
        return next;
      });
    },
    [noteAuthor]
  );

  const handleUpdateNote = useCallback(
    (targetPage: number, noteId: string, text: string) => {
      setNotesMap((prev) => updatePageNote(prev, targetPage, noteId, text));
    },
    []
  );

  const handleDeleteNote = useCallback((targetPage: number, noteId: string) => {
    setNotesMap((prev) => deletePageNote(prev, targetPage, noteId));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh overflow-hidden flex flex-col bg-[var(--s-desk-bg)] text-[var(--s-desk-text)] transition-colors duration-200">
        <DeskScene isBookOpen={pageIndex > 0} />

        <a
          href="#isi-buku"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-sm focus:bg-[var(--s-accent)] focus:text-[var(--s-accent-text)] focus:text-sm focus:font-semibold"
        >
          Lewati ke isi halaman buku
        </a>

        <Header
          currentBabak={currentBabak}
          onSelectBabak={navigateToBabak}
        />

        <DeskObjects3D
          isBookOpen={pageIndex > 0}
          hugCount={hugCount}
          onSendHug={() => setHugCount((prev) => prev + 1)}
        />

        <main id="isi-buku" className="relative z-10 flex-1 min-h-0 w-full flex flex-col">
          <div className="relative flex-1 min-h-0 w-full p-2 sm:p-4">
            <PaperBook
              index={pageIndex}
              pageCount={PAGE_COUNT}
              isDesktop={isDesktop}
              onSettled={() => setIsTurning(false)}
              onNext={handleNext}
              onPrev={handlePrev}
              noteCountForPage={(targetPage) => getNotesForPage(notesMap, targetPage).length}
              renderNotes={(targetPage) => (
                <NoteSheet
                  pageIndex={targetPage}
                  notes={getNotesForPage(notesMap, targetPage)}
                  author={noteAuthor}
                  draftText={noteDrafts[targetPage] ?? ''}
                  onChangeAuthor={setNoteAuthor}
                  onChangeDraft={handleChangeDraft}
                  onAddNote={handleAddNote}
                  onUpdateNote={handleUpdateNote}
                  onDeleteNote={handleDeleteNote}
                />
              )}
              renderPage={(leaf) => {
                if (leaf <= 1) {
                  return (
                    <Babak1Gate
                      face={leaf === 0 ? 'left' : 'right'}
                      envelopeOpened={envelopeOpened}
                      onOpenEnvelope={handleOpenEnvelope}
                      onContinueToMemories={() => navigateToBabak(2)}
                    />
                  );
                }
                if (leaf === 2) {
                  return (
                    <Babak2Memories
                      mode="timeline"
                      isAudioPlaying={isAudioPlaying}
                      onToggleAudio={handleToggleAudio}
                    />
                  );
                }
                if (leaf >= 3 && leaf < 3 + SNAPSHOT_COUNT) {
                  return (
                    <Babak2Memories
                      mode="snapshot"
                      snapshotIndex={leaf - 3}
                      isAudioPlaying={isAudioPlaying}
                      onToggleAudio={handleToggleAudio}
                    />
                  );
                }
                if (leaf < 5 + SNAPSHOT_COUNT) {
                  return <Babak3Secrets face={leaf === 3 + SNAPSHOT_COUNT ? 'left' : 'right'} />;
                }
                if (leaf < 7 + SNAPSHOT_COUNT) {
                  return (
                    <Babak4QuizCoupons
                      face={leaf === 5 + SNAPSHOT_COUNT ? 'left' : 'right'}
                      quizAnswers={quizAnswers}
                      onAnswerQuiz={handleAnswerQuiz}
                      claimedCoupons={claimedCoupons}
                      onClaimCoupon={handleClaimCoupon}
                    />
                  );
                }
                return (
                  <Babak5Letter
                    face={leaf === 7 + SNAPSHOT_COUNT ? 'left' : 'right'}
                    claimedCoupons={claimedCoupons}
                    hugCount={hugCount}
                    wishText={wishText}
                    onChangeWishText={setWishText}
                    onGoToCoupons={() => goToPage(couponsPageIndex(SNAPSHOT_COUNT))}
                  />
                );
              }}
            />
          </div>

          <DeskCompactTray
            isBookOpen={pageIndex > 0}
            hugCount={hugCount}
            onSendHug={() => setHugCount((prev) => prev + 1)}
          />
        </main>

        <FooterNav
          currentBabak={currentBabak}
          isDesktop={isDesktop}
          displayIndex={pageIndex}
          displayCount={PAGE_COUNT}
          busy={isTurning}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectBabak={navigateToBabak}
        />
      </div>
    </MotionConfig>
  );
}
