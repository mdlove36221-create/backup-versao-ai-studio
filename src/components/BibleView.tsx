import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  Bookmark, 
  Highlighter, 
  Share2, 
  ChevronLeft, 
  ChevronRight, 
  Sliders, 
  Type, 
  Star, 
  Calendar, 
  Check, 
  X, 
  Copy, 
  History, 
  ListFilter,
  CheckCircle2,
  FileEdit
} from 'lucide-react';
import { 
  BIBLE_BOOKS, 
  getVersesForChapter, 
  searchBibleByReference, 
  searchBibleByKeywords,
  INITIAL_READING_PLAN 
} from '../data/bibleData';
import { BibleBook, BibleVerse, ReadingPlanDay, VerseHighlight } from '../types/church';

export const BibleView: React.FC = () => {
  // Navigation State
  const [selectedBook, setSelectedBook] = useState<BibleBook>(
    BIBLE_BOOKS.find(b => b.id === 'JHN') || BIBLE_BOOKS[0] // Default to João
  );
  const [currentChapter, setCurrentChapter] = useState<number>(3); // Default to chapter 3
  const [activeTab, setActiveTab] = useState<'leitura' | 'destaques' | 'plano' | 'historico'>('leitura');

  // Reader Settings
  const [fontSize, setFontSize] = useState<number>(18); // px
  const [isSerif, setIsSerif] = useState<boolean>(true);
  const [isBookPickerOpen, setIsBookPickerOpen] = useState<boolean>(false);
  const [testamentFilter, setTestamentFilter] = useState<'TODOS' | 'AT' | 'NT'>('TODOS');

  // Interactive Verses & Highlights (Stored in LocalStorage)
  const [highlights, setHighlights] = useState<VerseHighlight[]>(() => {
    try {
      const saved = localStorage.getItem('mad_bible_highlights');
      return saved ? JSON.parse(saved) : [
        {
          id: 'hl_1',
          bookId: 'JHN',
          bookName: 'João',
          chapter: 3,
          verse: 16,
          text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.',
          color: 'yellow',
          note: 'O coração do evangelho: o imenso amor do Pai por nós.',
          createdAt: new Date().toISOString()
        }
      ];
    } catch {
      return [];
    }
  });

  const [readingHistory, setReadingHistory] = useState<Array<{ bookName: string; chapter: number; timestamp: string }>>(() => {
    try {
      const saved = localStorage.getItem('mad_reading_history');
      return saved ? JSON.parse(saved) : [
        { bookName: 'João', chapter: 3, timestamp: new Date().toISOString() },
        { bookName: 'Salmos', chapter: 23, timestamp: new Date().toISOString() }
      ];
    } catch {
      return [];
    }
  });

  const [readingPlan, setReadingPlan] = useState<ReadingPlanDay[]>(() => {
    try {
      const saved = localStorage.getItem('mad_reading_plan');
      return saved ? JSON.parse(saved) : INITIAL_READING_PLAN;
    } catch {
      return INITIAL_READING_PLAN;
    }
  });

  // Selected verse for context menu
  const [selectedVerseObj, setSelectedVerseObj] = useState<BibleVerse | null>(null);
  const [verseNoteText, setVerseNoteText] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Search Engine
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ book: BibleBook; chapter: number; verse: number; text: string }>>([]);
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('mad_bible_highlights', JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem('mad_reading_history', JSON.stringify(readingHistory));
  }, [readingHistory]);

  useEffect(() => {
    localStorage.setItem('mad_reading_plan', JSON.stringify(readingPlan));
  }, [readingPlan]);

  // Track history when opening chapter
  const handleSelectChapter = (book: BibleBook, chapter: number) => {
    setSelectedBook(book);
    setCurrentChapter(chapter);
    setIsBookPickerOpen(false);
    setIsSearchActive(false);
    setActiveTab('leitura');

    // Add to history
    setReadingHistory(prev => [
      { bookName: book.name, chapter, timestamp: new Date().toISOString() },
      ...prev.filter(h => !(h.bookName === book.name && h.chapter === chapter)).slice(0, 20)
    ]);
  };

  const nextChapter = () => {
    if (currentChapter < selectedBook.chaptersCount) {
      handleSelectChapter(selectedBook, currentChapter + 1);
    } else {
      const currentIdx = BIBLE_BOOKS.findIndex(b => b.id === selectedBook.id);
      if (currentIdx < BIBLE_BOOKS.length - 1) {
        handleSelectChapter(BIBLE_BOOKS[currentIdx + 1], 1);
      }
    }
  };

  const prevChapter = () => {
    if (currentChapter > 1) {
      handleSelectChapter(selectedBook, currentChapter - 1);
    } else {
      const currentIdx = BIBLE_BOOKS.findIndex(b => b.id === selectedBook.id);
      if (currentIdx > 0) {
        const prevBook = BIBLE_BOOKS[currentIdx - 1];
        handleSelectChapter(prevBook, prevBook.chaptersCount);
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Check if it's a reference search first
    const refMatch = searchBibleByReference(searchQuery);
    if (refMatch) {
      handleSelectChapter(refMatch.book, refMatch.chapter);
      setIsSearchActive(false);
      return;
    }

    // Otherwise keyword search
    const results = searchBibleByKeywords(searchQuery);
    setSearchResults(results);
    setIsSearchActive(true);
  };

  const handleHighlight = (color: 'yellow' | 'green' | 'blue' | 'orange' | 'pink') => {
    if (!selectedVerseObj) return;

    const existingIdx = highlights.findIndex(
      h => h.bookId === selectedVerseObj.bookId && h.chapter === selectedVerseObj.chapter && h.verse === selectedVerseObj.verse
    );

    if (existingIdx >= 0) {
      const updated = [...highlights];
      updated[existingIdx].color = color;
      setHighlights(updated);
    } else {
      const newHl: VerseHighlight = {
        id: `hl_${Date.now()}`,
        bookId: selectedVerseObj.bookId,
        bookName: selectedBook.name,
        chapter: selectedVerseObj.chapter,
        verse: selectedVerseObj.verse,
        text: selectedVerseObj.text,
        color,
        createdAt: new Date().toISOString()
      };
      setHighlights([newHl, ...highlights]);
    }
    setSelectedVerseObj(null);
  };

  const handleSaveVerseNote = () => {
    if (!selectedVerseObj) return;

    const existingIdx = highlights.findIndex(
      h => h.bookId === selectedVerseObj.bookId && h.chapter === selectedVerseObj.chapter && h.verse === selectedVerseObj.verse
    );

    if (existingIdx >= 0) {
      const updated = [...highlights];
      updated[existingIdx].note = verseNoteText;
      setHighlights(updated);
    } else {
      const newHl: VerseHighlight = {
        id: `hl_${Date.now()}`,
        bookId: selectedVerseObj.bookId,
        bookName: selectedBook.name,
        chapter: selectedVerseObj.chapter,
        verse: selectedVerseObj.verse,
        text: selectedVerseObj.text,
        color: 'yellow',
        note: verseNoteText,
        createdAt: new Date().toISOString()
      };
      setHighlights([newHl, ...highlights]);
    }
    setSelectedVerseObj(null);
    setVerseNoteText('');
  };

  const handleRemoveHighlight = (bookId: string, chapter: number, verse: number) => {
    setHighlights(highlights.filter(h => !(h.bookId === bookId && h.chapter === chapter && h.verse === verse)));
  };

  const handleCopyVerse = (text: string, reference: string) => {
    navigator.clipboard.writeText(`"${text}" - ${reference} (Bíblia Sagrada)`);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const toggleReadingPlanDay = (dayNum: number) => {
    const updated = readingPlan.map(d => {
      if (d.day !== dayNum) return d;
      return { ...d, completed: !d.completed };
    });
    setReadingPlan(updated);
  };

  // Verses of current chapter
  const verses = getVersesForChapter(selectedBook.id, currentChapter);

  const highlightColors: Record<string, { bg: string; text: string; label: string }> = {
    yellow: { bg: 'bg-yellow-500/30 dark:bg-yellow-500/25 border-b-2 border-yellow-400', text: 'text-yellow-200', label: 'Amarelo' },
    green: { bg: 'bg-emerald-500/30 dark:bg-emerald-500/25 border-b-2 border-emerald-400', text: 'text-emerald-200', label: 'Verde' },
    blue: { bg: 'bg-blue-500/30 dark:bg-blue-500/25 border-b-2 border-blue-400', text: 'text-blue-200', label: 'Azul' },
    orange: { bg: 'bg-orange-500/30 dark:bg-orange-500/25 border-b-2 border-orange-400', text: 'text-orange-200', label: 'Laranja' },
    pink: { bg: 'bg-pink-500/30 dark:bg-pink-500/25 border-b-2 border-pink-400', text: 'text-pink-200', label: 'Rosa' },
  };

  const completedPlanCount = readingPlan.filter(p => p.completed).length;
  const progressPercent = Math.round((completedPlanCount / readingPlan.length) * 100);

  const filteredBooks = BIBLE_BOOKS.filter(b => {
    if (testamentFilter === 'AT') return b.testament === 'AT';
    if (testamentFilter === 'NT') return b.testament === 'NT';
    return true;
  });

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner as shown in Screenshot 193622 */}
      <div className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>PALAVRA DE DEUS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand">
              3. Bíblia Sagrada Completa
            </h1>
            <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              66 Livros (39 do Antigo Testamento e 27 do Novo Testamento), pesquisa por palavras e referências, marcações coloridas, anotações, histórico e plano de leitura.
            </p>
          </div>

          {/* Quick reference search box */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex: João 3:16 ou palavra amor..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
            />
          </form>
        </div>

        {/* Bible Navigation Sub-Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800">
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1">
            <button
              onClick={() => { setActiveTab('leitura'); setIsSearchActive(false); }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                activeTab === 'leitura' && !isSearchActive
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Leitor ({selectedBook.name} {currentChapter})</span>
            </button>

            <button
              onClick={() => { setActiveTab('destaques'); setIsSearchActive(false); }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                activeTab === 'destaques'
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <Highlighter className="w-3.5 h-3.5" />
              <span>Marcações & Notas ({highlights.length})</span>
            </button>

            <button
              onClick={() => { setActiveTab('plano'); setIsSearchActive(false); }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                activeTab === 'plano'
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Plano Bíblico ({progressPercent}%)</span>
            </button>

            <button
              onClick={() => { setActiveTab('historico'); setIsSearchActive(false); }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                activeTab === 'historico'
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Histórico</span>
            </button>
          </div>

          {/* Reader typography & font size adjustments */}
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setIsSerif(!isSerif)}
              className="p-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-zinc-300"
              title={isSerif ? 'Mudar para fonte sem serifa' : 'Mudar para fonte serifada clássica'}
            >
              <Type className="w-4 h-4" />
            </button>
            <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 gap-2">
              <button
                onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                className="text-xs text-zinc-400 hover:text-white font-bold"
                title="Diminuir tamanho da letra"
              >
                A-
              </button>
              <span className="text-[11px] text-zinc-500">{fontSize}px</span>
              <button
                onClick={() => setFontSize(Math.min(26, fontSize + 2))}
                className="text-xs text-zinc-400 hover:text-white font-bold"
                title="Aumentar tamanho da letra"
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SEARCH RESULTS VIEW */}
      {/* ========================================================================= */}
      {isSearchActive && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div>
              <h3 className="text-base font-bold text-white">Resultados da Pesquisa Bíblica</h3>
              <p className="text-xs text-zinc-400">
                Termo buscado: <strong className="text-amber-400">"{searchQuery}"</strong> ({searchResults.length} versículos encontrados)
              </p>
            </div>
            <button
              onClick={() => setIsSearchActive(false)}
              className="text-xs text-zinc-400 hover:text-white p-1"
            >
              Voltar à Leitura
            </button>
          </div>

          <div className="space-y-3">
            {searchResults.map((res, idx) => (
              <div
                key={idx}
                onClick={() => handleSelectChapter(res.book, res.chapter)}
                className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-amber-500/50 cursor-pointer transition-colors space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-400">
                    {res.book.name} {res.chapter}:{res.verse}
                  </span>
                  <span className="text-zinc-500 text-[11px]">{res.book.group}</span>
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed font-sacred">
                  "{res.text}"
                </p>
              </div>
            ))}

            {searchResults.length === 0 && (
              <div className="text-center py-8 text-zinc-500 text-xs">
                Nenhum versículo encontrado com a palavra pesquisada. Tente palavras como "amor", "fé", "graça", "paz" ou referências diretas como "João 3:16".
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. MAIN BIBLE READER */}
      {/* ========================================================================= */}
      {!isSearchActive && activeTab === 'leitura' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 sm:p-8 shadow-2xl space-y-6">
          
          {/* Top Reader Header with Book Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
            <button
              onClick={() => setIsBookPickerOpen(true)}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-white font-bold text-sm sm:text-base flex items-center gap-2 group transition-all"
            >
              <BookOpen className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>{selectedBook.name} {currentChapter}</span>
              <span className="text-xs text-zinc-400 font-normal">({selectedBook.abbr})</span>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-amber-400" />
            </button>

            {/* Chapter Navigation Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={prevChapter}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs flex items-center gap-1 transition-colors"
                title="Capítulo Anterior"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Anterior</span>
              </button>

              <button
                onClick={nextChapter}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs flex items-center gap-1 transition-colors"
                title="Próximo Capítulo"
              >
                <span className="hidden sm:inline">Próximo</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Chapter Title */}
          <div className="text-center py-2">
            <span className="text-[11px] font-bold tracking-widest text-amber-500 uppercase">
              {selectedBook.testament === 'AT' ? 'Antigo Testamento' : 'Novo Testamento'} · {selectedBook.group}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand mt-0.5">
              {selectedBook.name} {currentChapter}
            </h2>
          </div>

          {/* Scripture Verses Body */}
          <div 
            className={`space-y-3 leading-relaxed transition-all ${
              isSerif ? 'font-sacred' : 'font-sans'
            }`}
            style={{ fontSize: `${fontSize}px` }}
          >
            {verses.map(v => {
              const highlight = highlights.find(
                h => h.bookId === v.bookId && h.chapter === v.chapter && h.verse === v.verse
              );
              const isSelected = selectedVerseObj?.verse === v.verse;

              return (
                <div
                  key={v.verse}
                  onClick={() => {
                    setSelectedVerseObj(v);
                    setVerseNoteText(highlight?.note || '');
                  }}
                  className={`p-2.5 rounded-xl transition-all cursor-pointer relative group ${
                    highlight ? highlightColors[highlight.color]?.bg : 'hover:bg-zinc-900/60'
                  } ${isSelected ? 'ring-2 ring-amber-500 bg-zinc-900' : ''}`}
                >
                  <p className="text-zinc-200">
                    <span className="font-mono text-xs font-bold text-amber-500 select-none mr-2">
                      {v.verse}
                    </span>
                    <span>{v.text}</span>
                  </p>

                  {/* If verse has an attached personal note */}
                  {highlight?.note && (
                    <div className="mt-1.5 p-2 bg-zinc-900/90 rounded-lg border border-amber-500/30 text-xs text-amber-200 font-sans flex items-start gap-1.5">
                      <FileEdit className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-400 block text-[11px]">Sua Anotação:</strong>
                        <span>{highlight.note}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Floating Context Toolbar when a verse is tapped */}
          {selectedVerseObj && (
            <div className="p-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl space-y-3 sticky bottom-16 z-30 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-400">
                  {selectedBook.name} {selectedVerseObj.chapter}:{selectedVerseObj.verse}
                </span>
                <button 
                  onClick={() => setSelectedVerseObj(null)}
                  className="text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Highlight colors */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  {(['yellow', 'green', 'blue', 'orange', 'pink'] as const).map(color => (
                    <button
                      key={color}
                      onClick={() => handleHighlight(color)}
                      className={`w-7 h-7 rounded-full border border-black/50 transition-transform active:scale-90 ${
                        color === 'yellow' ? 'bg-yellow-400' :
                        color === 'green' ? 'bg-emerald-400' :
                        color === 'blue' ? 'bg-blue-400' :
                        color === 'orange' ? 'bg-orange-400' :
                        'bg-pink-400'
                      }`}
                      title={`Destacar em ${color}`}
                    />
                  ))}
                  
                  <button
                    onClick={() => handleRemoveHighlight(selectedVerseObj.bookId, selectedVerseObj.chapter, selectedVerseObj.verse)}
                    className="text-[11px] text-zinc-400 hover:text-red-400 px-2 py-1"
                  >
                    Remover marcação
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyVerse(selectedVerseObj.text, `${selectedBook.name} ${selectedVerseObj.chapter}:${selectedVerseObj.verse}`)}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center gap-1"
                    title="Copiar versículo"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Copiar</span>
                  </button>

                  <button
                    onClick={() => setIsShareModalOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-bold text-xs flex items-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Compartilhar</span>
                  </button>
                </div>
              </div>

              {/* Personal verse note field */}
              <div className="pt-2 border-t border-zinc-800 flex gap-2">
                <input
                  type="text"
                  value={verseNoteText}
                  onChange={(e) => setVerseNoteText(e.target.value)}
                  placeholder="Escrever anotação pessoal neste versículo..."
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={handleSaveVerseNote}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold"
                >
                  Salvar Nota
                </button>
              </div>
            </div>
          )}

          {/* Bottom chapter navigation */}
          <div className="flex items-center justify-between pt-6 border-t border-zinc-800">
            <button
              onClick={prevChapter}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Capítulo Anterior</span>
            </button>

            <button
              onClick={() => setIsBookPickerOpen(true)}
              className="text-xs text-amber-400 font-semibold hover:underline"
            >
              Ver todos os 66 Livros
            </button>

            <button
              onClick={nextChapter}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center gap-1.5"
            >
              <span>Próximo Capítulo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: DESTAQUES & NOTAS */}
      {/* ========================================================================= */}
      {!isSearchActive && activeTab === 'destaques' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div>
              <h3 className="text-base font-bold text-white">Versículos Marcados & Anotações</h3>
              <p className="text-xs text-zinc-400">Total de {highlights.length} marcações salvas</p>
            </div>
          </div>

          <div className="space-y-3">
            {highlights.map(hl => (
              <div 
                key={hl.id} 
                className={`p-4 rounded-2xl border bg-zinc-900/60 ${highlightColors[hl.color]?.bg || 'border-zinc-800'} space-y-2`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-sm text-amber-400 font-brand">
                    {hl.bookName} {hl.chapter}:{hl.verse}
                  </span>

                  <button
                    onClick={() => handleRemoveHighlight(hl.bookId, hl.chapter, hl.verse)}
                    className="text-zinc-500 hover:text-red-400 text-xs p-1"
                    title="Excluir marcação"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-zinc-200 font-sacred leading-relaxed">
                  "{hl.text}"
                </p>

                {hl.note && (
                  <div className="p-2.5 bg-zinc-950/80 rounded-xl border border-zinc-800 text-xs text-amber-300">
                    <strong>Anotação pessoal:</strong> {hl.note}
                  </div>
                )}
              </div>
            ))}

            {highlights.length === 0 && (
              <div className="text-center py-10 text-zinc-500 text-xs">
                Você ainda não destacou nenhum versículo. Clique sobre qualquer versículo durante a leitura para escolher cores e salvar notas.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB: PLANO DE LEITURA BÍBLICA */}
      {/* ========================================================================= */}
      {!isSearchActive && activeTab === 'plano' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-5">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase">DISCIPLINA ESPIRITUAL</span>
            <h3 className="text-xl font-bold text-white font-brand">Plano Bíblico Amor de Deus</h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Leituras diárias orientadas para alimentar seu espírito e transformar sua vida
            </p>
          </div>

          {/* Progress Bar */}
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-zinc-300">Seu Progresso de Leitura</span>
              <span className="text-amber-400">{completedPlanCount} de {readingPlan.length} dias concluídos ({progressPercent}%)</span>
            </div>
            <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-amber-500 h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Plan Days List */}
          <div className="space-y-3">
            {readingPlan.map(day => (
              <div
                key={day.day}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                  day.completed 
                    ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400' 
                    : 'bg-zinc-900 border-zinc-700/80 text-white shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-500">Dia {day.day}</span>
                    <h4 className="text-sm font-bold text-white">{day.title}</h4>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    {day.readings.map((r, idx) => (
                      <span key={idx} className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => toggleReadingPlanDay(day.day)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0 ${
                    day.completed 
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                      : 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>{day.completed ? 'Lido' : 'Concluir'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB: HISTÓRICO DE LEITURA */}
      {/* ========================================================================= */}
      {!isSearchActive && activeTab === 'historico' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white">Histórico Recente de Leitura</h3>
          <div className="space-y-2">
            {readingHistory.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  const book = BIBLE_BOOKS.find(b => b.name === item.bookName);
                  if (book) handleSelectChapter(book, item.chapter);
                }}
                className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 cursor-pointer flex items-center justify-between text-xs"
              >
                <span className="font-bold text-amber-400">{item.bookName} {item.chapter}</span>
                <span className="text-zinc-500">{new Date(item.timestamp).toLocaleString('pt-BR')}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: SELETOR DOS 66 LIVROS DA BÍBLIA */}
      {/* ========================================================================= */}
      {isBookPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsBookPickerOpen(false)} />
          <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-2xl z-10 max-h-[90vh] flex flex-col">
            
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 shrink-0">
              <div>
                <h3 className="text-lg font-bold text-white font-brand">Os 66 Livros da Bíblia Sagrada</h3>
                <p className="text-xs text-zinc-400">39 do Antigo Testamento e 27 do Novo Testamento</p>
              </div>
              <button onClick={() => setIsBookPickerOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Testaments filter */}
            <div className="flex items-center gap-2 py-3 shrink-0">
              <button
                onClick={() => setTestamentFilter('TODOS')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  testamentFilter === 'TODOS' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400'
                }`}
              >
                Todos (66)
              </button>
              <button
                onClick={() => setTestamentFilter('AT')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  testamentFilter === 'AT' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400'
                }`}
              >
                Antigo Testamento (39)
              </button>
              <button
                onClick={() => setTestamentFilter('NT')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  testamentFilter === 'NT' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400'
                }`}
              >
                Novo Testamento (27)
              </button>
            </div>

            {/* Books Grid */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {filteredBooks.map(book => (
                  <div
                    key={book.id}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-colors ${
                      selectedBook.id === book.id 
                        ? 'bg-amber-500/15 border-amber-500 text-amber-400' 
                        : 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs truncate">{book.name}</span>
                      <span className="text-[10px] text-zinc-500">{book.chaptersCount} cap.</span>
                    </div>
                    
                    {/* Chapter quick selector */}
                    <div className="flex flex-wrap gap-1 mt-2 max-h-16 overflow-y-auto">
                      {Array.from({ length: book.chaptersCount }).map((_, cIdx) => {
                        const ch = cIdx + 1;
                        return (
                          <button
                            key={ch}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectChapter(book, ch);
                            }}
                            className={`w-5 h-5 rounded text-[10px] flex items-center justify-center font-mono ${
                              selectedBook.id === book.id && currentChapter === ch 
                                ? 'bg-amber-500 text-zinc-950 font-bold' 
                                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: COMPARTILHAR VERSÍCULO ESTILIZADO */}
      {/* ========================================================================= */}
      {isShareModalOpen && selectedVerseObj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setIsShareModalOpen(false)} />
          <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <h3 className="text-base font-bold text-white">Cartão de Versículo para Redes</h3>
              <button onClick={() => setIsShareModalOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Card Generator */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-amber-950/40 border border-amber-500/30 text-center space-y-4 relative overflow-hidden">
              <span className="text-[10px] tracking-widest text-amber-500 font-bold uppercase block">
                MINISTÉRIO AMOR DE DEUS
              </span>

              <p className="text-base sm:text-lg text-white font-sacred italic leading-relaxed">
                "{selectedVerseObj.text}"
              </p>

              <div className="pt-2">
                <span className="text-xs font-bold text-amber-400 tracking-wider">
                  {selectedBook.name} {selectedVerseObj.chapter}:{selectedVerseObj.verse}
                </span>
                <span className="text-[10px] text-zinc-500 block mt-0.5">
                  Aplicativo Oficial da Igreja
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  const shareText = `*${selectedBook.name} ${selectedVerseObj.chapter}:${selectedVerseObj.verse}*\n"${selectedVerseObj.text}"\n\nMinistério Amor de Deus - Aplicativo Oficial`;
                  navigator.clipboard.writeText(shareText);
                  setIsShareModalOpen(false);
                  setCopiedNotification(true);
                  setTimeout(() => setCopiedNotification(false), 2000);
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Copy className="w-4 h-4" />
                <span>Copiar para WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Copied toast notification */}
      {copiedNotification && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-zinc-950 px-4 py-2 rounded-full font-bold text-xs shadow-xl flex items-center gap-1.5 animate-in fade-in">
          <Check className="w-4 h-4" />
          <span>Versículo copiado com sucesso!</span>
        </div>
      )}

    </div>
  );
};
