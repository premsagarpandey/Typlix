import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTypingGame, type GameMode } from '../hooks/useTypingGame';
import GameStats from '../components/game/GameStats';
import TypingArea from '../components/game/TypingArea';
import ResultsModal from '../components/game/ResultsModal';
import VirtualKeyboard from '../components/game/VirtualKeyboard';
import CustomTextModal from '../components/game/CustomTextModal';
import { getLevelConfig } from '../data/levels';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { QUOTES } from '../data/quotes';
import type { QuoteCategory, Difficulty } from '../data/quotes';
import { CODE_SNIPPETS } from '../data/codeSnippets';
import type { CodeLanguage } from '../data/codeSnippets';
import type { DictionaryType } from '../data/words';
import GameSidebar from '../components/game/GameSidebar';
import { secureStorage } from '../utils/secureStorage';
import { useIsMobile } from '../hooks/useIsMobile';
import { PanelLeftOpen, Keyboard as KeyboardIcon, SlidersHorizontal, X } from 'lucide-react';

export default function Game() {
  const [searchParams] = useSearchParams();
  const isMobile = useIsMobile();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [mode, setMode] = useLocalStorage<GameMode>('typlix_game_mode', 'lesson');
  const [maxUnlockedLevel] = useLocalStorage<number>('typingGameLevel', 1);
  const [currentLevel, setCurrentLevel] = useLocalStorage<number>('typlix_active_level', 1);
  const [timedDuration, setTimedDuration] = useLocalStorage<number>('typlix_timed_duration', 30);
  const [hasCapitals, setHasCapitals] = useLocalStorage<boolean>('typlix_capitals', false);
  const [hasPunctuation, setHasPunctuation] = useLocalStorage<boolean>('typlix_punctuation', false);
  const [hasNumbers, setHasNumbers] = useLocalStorage<boolean>('typlix_numbers', false);
  const [dictionary, setDictionary] = useLocalStorage<DictionaryType>('typlix_dictionary', 'english-1k');

  const [customText, setCustomText] = useLocalStorage<string>(
    'typlix_custom_text',
    'The quick brown fox jumps over the lazy dog while sleek keyboards rhythmically click under nimble typing fingers.'
  );
  const [customTimeLimit, setCustomTimeLimit] = useLocalStorage<number>(
    'typlix_custom_time_limit',
    60
  );
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  // Quotes mode state
  const [quoteCategory, setQuoteCategory] = useLocalStorage<QuoteCategory | null>(
    'typlix_quote_category',
    null
  );
  const [quoteDifficulty, setQuoteDifficulty] = useLocalStorage<Difficulty | null>(
    'typlix_quote_difficulty',
    null
  );

  // Code mode state
  const [codeLanguage, setCodeLanguage] = useLocalStorage<CodeLanguage | null>(
    'typlix_code_language',
    null
  );
  const [codeDifficulty, setCodeDifficulty] = useLocalStorage<Difficulty | null>(
    'typlix_code_difficulty',
    null
  );

  // Strictly clamp active level so user cannot exceed the highest unlocked level
  const effectiveLevel = Math.min(Math.max(1, currentLevel), Math.max(1, maxUnlockedLevel));

  useEffect(() => {
    if (currentLevel > maxUnlockedLevel) {
      setCurrentLevel(maxUnlockedLevel);
    }
  }, [currentLevel, maxUnlockedLevel, setCurrentLevel]);

  const levelConfig = useMemo(() => getLevelConfig(effectiveLevel), [effectiveLevel]);

  // Sidebar & Virtual Keyboard visibility states (persisted)
  const [isSidebarOpenPref, setIsSidebarOpen] = useLocalStorage<boolean>('typlix_sidebar_visible', true);
  const [showVirtualKeyboardPref, setShowVirtualKeyboard] = useLocalStorage<boolean>('typlix_keyboard_visible', true);

  // On mobile: always hide sidebar and virtual keyboard (they're for physical keyboards)
  const isSidebarOpen = isMobile ? false : isSidebarOpenPref;
  const showVirtualKeyboard = isMobile ? false : showVirtualKeyboardPref;

  const activeInitialTime = useMemo(() => {
    if (mode === 'lesson') return levelConfig.timeLimit;
    if (mode === 'timed') return timedDuration;
    if (mode === 'quotes') return 120; // generous time for quotes
    if (mode === 'code') return 120;   // generous time for code
    return customTimeLimit;
  }, [mode, levelConfig.timeLimit, timedDuration, customTimeLimit]);

  const modeLabel = useMemo(() => {
    if (mode === 'lesson') return `Level ${effectiveLevel}`;
    if (mode === 'timed') return `Timed (${timedDuration}s)`;
    if (mode === 'quotes') return `Quote${quoteCategory ? ` · ${quoteCategory}` : ''}`;
    if (mode === 'code') return `Code${codeLanguage ? ` · ${codeLanguage}` : ''}`;
    return 'Custom Text';
  }, [mode, effectiveLevel, timedDuration, quoteCategory, codeLanguage]);

  const {
    status,
    timeRemaining,
    targetText,
    typedText,
    wpm,
    rawWpm,
    accuracy,
    combo,
    maxCombo,
    consistency,
    history,
    shakeTrigger,
    mistakeKey,
    mistakeTrigger,
    handleInput,
    resetGame,
  } = useTypingGame(activeInitialTime, levelConfig, {
    mode,
    customText,
    modeLabel,
    quoteCategory,
    quoteDifficulty,
    codeLanguage,
    codeDifficulty,
    capitals: hasCapitals,
    punctuation: hasPunctuation,
    numbers: hasNumbers,
    dictionary,
  });

  // Derived quote info from target text (matches exact or normalized text)
  const currentQuoteInfo = useMemo(() => {
    if (mode === 'quotes' && targetText) {
      const cleanTarget = targetText.toLowerCase().replace(/[^a-z0-9]/g, '');
      const match = QUOTES.find((q) => {
        const cleanQuote = q.text.toLowerCase().replace(/[^a-z0-9]/g, '');
        return cleanQuote === cleanTarget || q.text === targetText;
      });
      if (match) return { author: match.author, source: match.source };
    }
    return { author: '', source: '' };
  }, [mode, targetText]);

  // Derived code snippet info from target text
  const currentSnippetInfo = useMemo(() => {
    if (mode === 'code' && targetText) {
      const match = CODE_SNIPPETS.find((s) => s.code === targetText);
      if (match) {
        return {
          title: match.title,
          language: match.language,
          description: match.description,
        };
      }
    }
    return { title: '', language: '', description: '' };
  }, [mode, targetText]);

  // Synchronize mode from URL search param if present (e.g. /game?mode=quotes)
  useEffect(() => {
    const urlMode = searchParams.get('mode') as GameMode | null;
    if (urlMode && ['lesson', 'timed', 'quotes', 'code', 'custom'].includes(urlMode)) {
      if (urlMode !== mode) {
        setMode(urlMode);
      }
    } else if (isMobile && mode === 'lesson') {
      setMode('quotes');
    }
  }, [searchParams, mode, setMode, isMobile]);

  // When active mode changes, reset game with appropriate text
  const prevModeRef = useRef(mode);
  useEffect(() => {
    if (prevModeRef.current !== mode) {
      prevModeRef.current = mode;
      resetGame();
    }
  }, [mode, resetGame]);

  // Switch timed duration
  const handleSelectTimedDuration = useCallback(
    (dur: number) => {
      setTimedDuration(dur);
      resetGame(undefined, undefined, dur);
    },
    [setTimedDuration, resetGame]
  );

  // Select lesson level
  const handleSelectLevel = useCallback(
    (lvl: number) => {
      const latestUnlocked = secureStorage.getItem<number>('typingGameLevel', maxUnlockedLevel);
      const target = Math.min(Math.max(1, lvl), latestUnlocked);
      const cfg = getLevelConfig(target);
      setCurrentLevel(target);
      resetGame(cfg, undefined, cfg.timeLimit);
    },
    [maxUnlockedLevel, setCurrentLevel, resetGame]
  );

  const handleNextLevel = useCallback(() => {
    if (mode === 'lesson') {
      const latestUnlocked = secureStorage.getItem<number>('typingGameLevel', maxUnlockedLevel);
      if (effectiveLevel < latestUnlocked) {
        handleSelectLevel(effectiveLevel + 1);
      }
    } else {
      resetGame();
    }
  }, [mode, effectiveLevel, maxUnlockedLevel, handleSelectLevel, resetGame]);

  const handlePrevLevel = useCallback(() => {
    if (effectiveLevel > 1) {
      handleSelectLevel(effectiveLevel - 1);
    }
  }, [effectiveLevel, handleSelectLevel]);

  const handleRetry = useCallback(() => {
    resetGame();
  }, [resetGame]);

  const handleApplyCustomText = useCallback(
    (text: string, timeLimit: number) => {
      setCustomText(text);
      setCustomTimeLimit(timeLimit);
      resetGame(undefined, text, timeLimit);
    },
    [setCustomText, setCustomTimeLimit, resetGame]
  );

  // Quotes filter handlers
  const handleQuoteCategoryChange = useCallback(
    (cat: QuoteCategory | null) => {
      setQuoteCategory(cat);
      resetGame();
    },
    [setQuoteCategory, resetGame]
  );

  const handleQuoteDifficultyChange = useCallback(
    (diff: Difficulty | null) => {
      setQuoteDifficulty(diff);
      resetGame();
    },
    [setQuoteDifficulty, resetGame]
  );

  // Code filter handlers
  const handleCodeLanguageChange = useCallback(
    (lang: CodeLanguage | null) => {
      setCodeLanguage(lang);
      resetGame();
    },
    [setCodeLanguage, resetGame]
  );

  const handleCodeDifficultyChange = useCallback(
    (diff: Difficulty | null) => {
      setCodeDifficulty(diff);
      resetGame();
    },
    [setCodeDifficulty, resetGame]
  );

  const handleDictionaryChange = useCallback(
    (dict: DictionaryType) => {
      setDictionary(dict);
      resetGame();
    },
    [setDictionary, resetGame]
  );

  const handleOpenCustomModal = useCallback(() => {
    setIsCustomModalOpen(true);
  }, []);

  const handleRestoreDefaults = useCallback(() => {
    if (mode === 'timed') {
      setHasCapitals(false);
      setHasPunctuation(false);
      setHasNumbers(false);
      setDictionary('english-1k');
      setTimedDuration(30);
      resetGame();
    } else if (mode === 'quotes') {
      setHasCapitals(false);
      setHasPunctuation(false);
      setQuoteCategory(null);
      setQuoteDifficulty(null);
      resetGame();
    } else if (mode === 'lesson') {
      resetGame();
    }
  }, [
    mode,
    setHasCapitals,
    setHasPunctuation,
    setHasNumbers,
    setDictionary,
    setTimedDuration,
    setQuoteCategory,
    setQuoteDifficulty,
    resetGame,
  ]);

  const isDefaultSettings = useMemo(() => {
    if (mode === 'timed') {
      return (
        !hasCapitals &&
        !hasPunctuation &&
        !hasNumbers &&
        dictionary === 'english-1k' &&
        timedDuration === 30
      );
    }
    if (mode === 'quotes') {
      return (
        !hasCapitals &&
        !hasPunctuation &&
        quoteCategory === null &&
        quoteDifficulty === null
      );
    }
    return true;
  }, [
    mode,
    hasCapitals,
    hasPunctuation,
    hasNumbers,
    dictionary,
    timedDuration,
    quoteCategory,
    quoteDifficulty,
  ]);

  // Keyboard shortcut handlers for Enter and R when finished
  useEffect(() => {
    if (status !== 'passed' && status !== 'failed' && status !== 'finished') {
      return;
    }

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        if (mode === 'lesson') {
          if (status === 'passed') {
            handleNextLevel();
          } else {
            handleRetry();
          }
        } else {
          handleNextLevel();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        e.stopPropagation();
        handleRetry();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown, true);
    };
  }, [status, mode, handleNextLevel, handleRetry]);

  // Next expected char for VirtualKeyboard highlighting
  const nextChar = useMemo(() => {
    return targetText[typedText.length] || '';
  }, [targetText, typedText]);

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-2 sm:gap-3 items-stretch overflow-hidden">
      <h1 className="sr-only">
        Typlix Typing Practice Arena — 50 Touch Typing Lessons, Timed Speed Test &amp; Code Mode
      </h1>
      {/* ═══════════════════ LEFT SIDEBAR ═══════════════════ */}
      {isSidebarOpen && (
        <GameSidebar
          mode={mode}
          setIsSidebarOpen={setIsSidebarOpen}
          currentLevel={effectiveLevel}
          maxUnlockedLevel={maxUnlockedLevel}
          levelConfig={levelConfig}
          handleSelectLevel={handleSelectLevel}
          handlePrevLevel={handlePrevLevel}
          handleNextLevel={handleNextLevel}
          handleRetry={handleRetry}
          showVirtualKeyboard={showVirtualKeyboard}
          setShowVirtualKeyboard={setShowVirtualKeyboard}
          timedDuration={timedDuration}
          handleSelectTimedDuration={handleSelectTimedDuration}
          dictionary={dictionary}
          handleDictionaryChange={handleDictionaryChange}
          hasCapitals={hasCapitals}
          onToggleCapitals={() => {
            const next = !hasCapitals;
            setHasCapitals(next);
            resetGame();
          }}
          hasPunctuation={hasPunctuation}
          onTogglePunctuation={() => {
            const next = !hasPunctuation;
            setHasPunctuation(next);
            resetGame();
          }}
          hasNumbers={hasNumbers}
          onToggleNumbers={() => {
            const next = !hasNumbers;
            setHasNumbers(next);
            resetGame();
          }}
          quoteCategory={quoteCategory}
          handleQuoteCategoryChange={handleQuoteCategoryChange}
          quoteDifficulty={quoteDifficulty}
          handleQuoteDifficultyChange={handleQuoteDifficultyChange}
          codeLanguage={codeLanguage}
          handleCodeLanguageChange={handleCodeLanguageChange}
          codeDifficulty={codeDifficulty}
          handleCodeDifficultyChange={handleCodeDifficultyChange}
          currentSnippetInfo={currentSnippetInfo}
          customText={customText}
          customTimeLimit={customTimeLimit}
          setIsCustomModalOpen={setIsCustomModalOpen}
          onRestoreDefaults={handleRestoreDefaults}
          isDefaultSettings={isDefaultSettings}
        />
      )}

      {/* ═══════════════════ RIGHT MAIN AREA ═══════════════════ */}
      <section className="flex-1 min-w-0 flex flex-col justify-between gap-1.5 sm:gap-2 h-full overflow-hidden">
        {/* Live Stats Bar + Sidebar Toggle */}
        <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
          {!isMobile && !isSidebarOpen && (
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label={`Show ${mode === 'lesson' ? 'lesson' : 'controls'} sidebar`}
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xs hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white cursor-pointer transition-all animate-fade-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white"
              title="Show lesson / practice sidebar"
            >
              <PanelLeftOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show {mode === 'lesson' ? 'Lesson' : 'Controls'}</span>
            </button>
          )}

          {/* Mobile Practice Controls Toggle Button */}
          {isMobile && (
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Open controls drawer"
              className="shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xs hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white"
              title="Show controls and options"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[11px] font-semibold">Controls</span>
            </button>
          )}

          <div className="flex-1 min-w-0 bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 rounded-xl px-2.5 sm:px-4 py-1 shadow-2xs">
            <GameStats
              timeRemaining={timeRemaining}
              wpm={wpm}
              accuracy={accuracy}
              combo={combo}
              mode={mode}
              level={effectiveLevel}
              levelTitle={mode === 'lesson' ? levelConfig.title : undefined}
              targetWpm={mode === 'lesson' ? levelConfig.targetWpm : undefined}
              targetAccuracy={mode === 'lesson' ? levelConfig.targetAccuracy : undefined}
              initialTime={activeInitialTime}
              onPrevLevel={mode === 'lesson' ? handlePrevLevel : undefined}
              onNextLevel={mode === 'lesson' ? handleNextLevel : undefined}
              hasPrevLevel={effectiveLevel > 1}
              hasNextLevel={effectiveLevel < maxUnlockedLevel}
              selectedDuration={timedDuration}
              onSelectDuration={handleSelectTimedDuration}
              onOpenCustomModal={handleOpenCustomModal}
              capitals={hasCapitals}
              onToggleCapitals={() => {
                const next = !hasCapitals;
                setHasCapitals(next);
                resetGame();
              }}
              punctuation={hasPunctuation}
              onTogglePunctuation={() => {
                const next = !hasPunctuation;
                setHasPunctuation(next);
                resetGame();
              }}
              numbers={hasNumbers}
              onToggleNumbers={() => {
                const next = !hasNumbers;
                setHasNumbers(next);
                resetGame();
              }}
              dictionary={dictionary}
              onSelectDictionary={handleDictionaryChange}
              onRestoreDefaults={handleRestoreDefaults}
              isDefaultSettings={isDefaultSettings}
              isMobile={isMobile}
            />
          </div>
        </div>

        {/* Large Typing Area Container */}
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto no-scrollbar py-0.5">
          <div className="my-auto w-full">
            <TypingArea
              targetText={targetText}
              typedText={typedText}
              status={status}
              shakeTrigger={shakeTrigger}
              onInput={handleInput}
              onQuickRestart={handleRetry}
            />

            {/* Quote attribution */}
            {mode === 'quotes' && currentQuoteInfo.author && (
              <div className="w-full text-center mt-1.5 animate-fade-in">
                <p className="text-xs text-neutral-600 dark:text-neutral-400 italic">
                  — {currentQuoteInfo.author}
                  {currentQuoteInfo.source && (
                    <span className="text-neutral-600 dark:text-neutral-400">
                      , {currentQuoteInfo.source}
                    </span>
                  )}
                </p>
              </div>
            )}

            {/* Code snippet info */}
            {mode === 'code' && currentSnippetInfo.language && (
              <div className="w-full flex items-center justify-center gap-2 mt-1.5 animate-fade-in">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700 font-mono">
                  {currentSnippetInfo.language}
                </span>
                <span className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                  {currentSnippetInfo.title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Virtual Keyboard (Strictly desktop/laptop only; hidden on mobile) */}
        {!isMobile && (
          <div className="hidden sm:block w-full shrink-0 pb-2 sm:pb-3 md:pb-4">
            {showVirtualKeyboard ? (
              <div className="shrink-0 animate-fade-in w-full">
                <VirtualKeyboard
                  nextChar={nextChar}
                  mistakeKey={mistakeKey}
                  mistakeTrigger={mistakeTrigger}
                />
              </div>
            ) : (
              <div className="shrink-0 flex items-center justify-center py-2">
                <button
                  type="button"
                  onClick={() => setShowVirtualKeyboard(true)}
                  aria-label="Show on-screen virtual keyboard"
                  className="text-xs text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 flex items-center gap-1.5 px-3 py-1 rounded-full border border-dashed border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white"
                >
                  <KeyboardIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Show Virtual Keyboard</span>
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ═══════════════════ MOBILE SLIDE-OVER DRAWER ═══════════════════ */}
      {isMobile && isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Practice options menu">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer Content */}
          <div className="relative z-10 w-[86vw] max-w-xs sm:max-w-sm h-full bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 p-3 sm:p-4 shadow-2xl flex flex-col overflow-y-auto animate-slide-in-left">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Practice Options</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(false)}
                aria-label="Close options menu"
                className="p-1 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0">
              <GameSidebar
                mode={mode}
                setIsSidebarOpen={(open) => setIsMobileDrawerOpen(open)}
                currentLevel={effectiveLevel}
                maxUnlockedLevel={maxUnlockedLevel}
                levelConfig={levelConfig}
                handleSelectLevel={(lvl) => {
                  handleSelectLevel(lvl);
                  setIsMobileDrawerOpen(false);
                }}
                handlePrevLevel={handlePrevLevel}
                handleNextLevel={handleNextLevel}
                handleRetry={handleRetry}
                showVirtualKeyboard={false}
                setShowVirtualKeyboard={setShowVirtualKeyboard}
                timedDuration={timedDuration}
                handleSelectTimedDuration={(dur) => {
                  handleSelectTimedDuration(dur);
                }}
                dictionary={dictionary}
                handleDictionaryChange={(dict) => {
                  handleDictionaryChange(dict);
                }}
                hasCapitals={hasCapitals}
                onToggleCapitals={() => {
                  const next = !hasCapitals;
                  setHasCapitals(next);
                  resetGame();
                }}
                hasPunctuation={hasPunctuation}
                onTogglePunctuation={() => {
                  const next = !hasPunctuation;
                  setHasPunctuation(next);
                  resetGame();
                }}
                hasNumbers={hasNumbers}
                onToggleNumbers={() => {
                  const next = !hasNumbers;
                  setHasNumbers(next);
                  resetGame();
                }}
                quoteCategory={quoteCategory}
                handleQuoteCategoryChange={(cat) => {
                  handleQuoteCategoryChange(cat);
                  setIsMobileDrawerOpen(false);
                }}
                quoteDifficulty={quoteDifficulty}
                handleQuoteDifficultyChange={(diff) => {
                  handleQuoteDifficultyChange(diff);
                  setIsMobileDrawerOpen(false);
                }}
                codeLanguage={codeLanguage}
                handleCodeLanguageChange={(lang) => {
                  handleCodeLanguageChange(lang);
                  setIsMobileDrawerOpen(false);
                }}
                codeDifficulty={codeDifficulty}
                handleCodeDifficultyChange={(diff) => {
                  handleCodeDifficultyChange(diff);
                  setIsMobileDrawerOpen(false);
                }}
                currentSnippetInfo={currentSnippetInfo}
                customText={customText}
                customTimeLimit={customTimeLimit}
                setIsCustomModalOpen={(open) => {
                  setIsCustomModalOpen(open);
                  setIsMobileDrawerOpen(false);
                }}
                onRestoreDefaults={() => {
                  handleRestoreDefaults();
                  setIsMobileDrawerOpen(false);
                }}
                isDefaultSettings={isDefaultSettings}
              />
            </div>
          </div>
        </div>
      )}

      {/* Results Modal */}
      {(status === 'passed' || status === 'failed' || status === 'finished') && (
        <ResultsModal
          wpm={wpm}
          rawWpm={rawWpm}
          accuracy={accuracy}
          maxCombo={maxCombo}
          consistency={consistency}
          history={history}
          status={status}
          mode={mode}
          levelConfig={levelConfig}
          modeLabel={modeLabel}
          onNextLevel={handleNextLevel}
          onRetry={handleRetry}
          onOpenCustomModal={handleOpenCustomModal}
        />
      )}

      {/* Custom Text Modal */}
      <CustomTextModal
        isOpen={isCustomModalOpen}
        initialText={customText}
        initialTimeLimit={customTimeLimit}
        onClose={() => setIsCustomModalOpen(false)}
        onApply={handleApplyCustomText}
      />
    </div>
  );
}
