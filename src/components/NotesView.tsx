import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Lock, 
  Share2, 
  Printer, 
  Trash2, 
  Edit3, 
  Check, 
  Calendar, 
  User, 
  BookOpen, 
  Tag, 
  X,
  Copy,
  Save,
  CheckCircle2
} from 'lucide-react';
import { Note, NoteCategory, UserProfile } from '../types/church';

interface NotesViewProps {
  notes: Note[];
  onUpdateNotes: (notes: Note[]) => void;
  currentUser: UserProfile;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes,
  onUpdateNotes,
  currentUser,
}) => {
  const [selectedNote, setSelectedNote] = useState<Note | null>(notes[0] || null);
  const [activeCategory, setActiveCategory] = useState<NoteCategory | 'todas'>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Edit / Form state
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<NoteCategory>('pregacao');
  const [editDate, setEditDate] = useState('');
  const [editPreacher, setEditPreacher] = useState('');
  const [editScripture, setEditScripture] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editIsPrivate, setEditIsPrivate] = useState(false);
  const [editTags, setEditTags] = useState('');
  const [autoSaveStatus, setAutoSaveStatus] = useState<string>('Salvo');
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // Load selected note into editor
  useEffect(() => {
    if (selectedNote) {
      setEditTitle(selectedNote.title);
      setEditCategory(selectedNote.category);
      setEditDate(selectedNote.date);
      setEditPreacher(selectedNote.preacherOrSpeaker || '');
      setEditScripture(selectedNote.scriptureRef || '');
      setEditContent(selectedNote.content);
      setEditIsPrivate(!!selectedNote.isPrivate);
      setEditTags(selectedNote.tags?.join(', ') || '');
    }
  }, [selectedNote]);

  // Autosave effect when editing existing note
  useEffect(() => {
    if (!isEditing || isCreatingNew || !selectedNote) return;

    setAutoSaveStatus('Salvando...');
    const timer = setTimeout(() => {
      const updatedNote: Note = {
        ...selectedNote,
        title: editTitle || 'Sem título',
        category: editCategory,
        date: editDate,
        preacherOrSpeaker: editPreacher || undefined,
        scriptureRef: editScripture || undefined,
        content: editContent,
        isPrivate: editIsPrivate,
        tags: editTags.split(',').map(t => t.trim()).filter(Boolean),
        updatedAt: new Date().toISOString()
      };

      const updatedList = notes.map(n => n.id === selectedNote.id ? updatedNote : n);
      onUpdateNotes(updatedList);
      setSelectedNote(updatedNote);
      setAutoSaveStatus('Salvo automaticamente');
    }, 1200);

    return () => clearTimeout(timer);
  }, [editTitle, editCategory, editDate, editPreacher, editScripture, editContent, editIsPrivate, editTags]);

  const handleStartNewNote = () => {
    setIsCreatingNew(true);
    setIsEditing(true);
    setEditTitle('');
    setEditCategory('pregacao');
    setEditDate(new Date().toISOString().split('T')[0]);
    setEditPreacher('');
    setEditScripture('');
    setEditContent('');
    setEditIsPrivate(false);
    setEditTags('Pregação, Fé');
    setSelectedNote(null);
  };

  const handleSaveNewNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    const newNote: Note = {
      id: `note_${Date.now()}`,
      title: editTitle.trim(),
      category: editCategory,
      date: editDate || new Date().toISOString().split('T')[0],
      preacherOrSpeaker: editPreacher.trim() || undefined,
      scriptureRef: editScripture.trim() || undefined,
      content: editContent.trim(),
      isPrivate: editIsPrivate,
      tags: editTags.split(',').map(t => t.trim()).filter(Boolean),
      updatedAt: new Date().toISOString()
    };

    const updated = [newNote, ...notes];
    onUpdateNotes(updated);
    setSelectedNote(newNote);
    setIsCreatingNew(false);
    setIsEditing(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm('Deseja excluir esta anotação permanentemente?')) {
      const updated = notes.filter(n => n.id !== id);
      onUpdateNotes(updated);
      setSelectedNote(updated[0] || null);
      setIsEditing(false);
    }
  };

  const handleCopyNote = () => {
    if (!selectedNote) return;
    const text = `*${selectedNote.title}* - Ministério Amor de Deus\nData: ${selectedNote.date}\n${selectedNote.preacherOrSpeaker ? `Pregador: ${selectedNote.preacherOrSpeaker}\n` : ''}${selectedNote.scriptureRef ? `Texto Bíblico: ${selectedNote.scriptureRef}\n` : ''}\n${selectedNote.content}`;
    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const filteredNotes = notes.filter(n => {
    if (activeCategory !== 'todas' && n.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = n.title.toLowerCase().includes(q);
      const matchContent = n.content.toLowerCase().includes(q);
      const matchSpeaker = n.preacherOrSpeaker?.toLowerCase().includes(q);
      const matchTags = n.tags?.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchContent && !matchSpeaker && !matchTags) return false;
    }
    return true;
  });

  const categoryNames: Record<NoteCategory, string> = {
    pregacao: 'Pregações',
    reuniao: 'Reuniões',
    planejamento: 'Planejamento',
    particular: 'Particulares',
    geral: 'Geral',
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner as shown in Screenshot 193615 */}
      <div className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>CADERNO DIGITAL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand">
              Caderno de Anotações
            </h1>
            <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              Criar anotações sobre pregações, reuniões, planejamento e particulares com salvamento automático, pesquisa e exportação em PDF.
            </p>
          </div>

          <button
            onClick={handleStartNewNote}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/10 transition-all self-start md:self-center whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nova Anotação</span>
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4 border-t border-zinc-800">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1">
            <button
              onClick={() => setActiveCategory('todas')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === 'todas'
                  ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold'
                  : 'border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              Todas ({notes.length})
            </button>
            {(['pregacao', 'reuniao', 'planejamento', 'particular'] as NoteCategory[]).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold'
                    : 'border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {cat === 'particular' && <Lock className="w-3 h-3" />}
                <span>{categoryNames[cat]}</span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar anotações..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Main Split Layout: Notes List on Left + Editor/Viewer on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Note Cards List */}
        <div className="lg:col-span-4 space-y-3">
          {filteredNotes.map(note => {
            const isSelected = selectedNote?.id === note.id && !isCreatingNew;
            return (
              <div
                key={note.id}
                onClick={() => {
                  setSelectedNote(note);
                  setIsCreatingNew(false);
                  setIsEditing(false);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-zinc-900 border-amber-500 shadow-md ring-1 ring-amber-500/20' 
                    : 'bg-zinc-950/80 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase ${
                    note.category === 'pregacao' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    note.category === 'planejamento' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                    note.category === 'reuniao' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                    'bg-zinc-800 text-zinc-300'
                  }`}>
                    {categoryNames[note.category]}
                  </span>

                  {note.isPrivate && (
                    <span className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                      <Lock className="w-3 h-3" />
                      <span>Particular</span>
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white mt-2 line-clamp-1">
                  {note.title}
                </h3>

                <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                  {note.content}
                </p>

                <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-800/60 pt-2">
                  <span>{new Date(note.date + 'T12:00:00').toLocaleDateString('pt-BR')}</span>
                  {note.preacherOrSpeaker && (
                    <span className="truncate max-w-[120px] text-zinc-400">{note.preacherOrSpeaker}</span>
                  )}
                </div>
              </div>
            );
          })}

          {filteredNotes.length === 0 && (
            <div className="text-center py-10 bg-zinc-950/60 rounded-2xl border border-zinc-800 text-zinc-500 text-xs">
              Nenhuma anotação nesta categoria.
            </div>
          )}
        </div>

        {/* Right Column: Note Reader & Live Autosave Editor */}
        <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl">
          
          {/* If creating new note or in full editing mode */}
          {(isCreatingNew || isEditing) ? (
            <form onSubmit={isCreatingNew ? handleSaveNewNote : (e) => { e.preventDefault(); setIsEditing(false); }} className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div className="flex items-center gap-2 text-xs text-amber-400">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  <span>{isCreatingNew ? 'Nova Anotação' : autoSaveStatus}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setIsCreatingNew(false);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white"
                  >
                    Fechar
                  </button>
                  {isCreatingNew && (
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-bold text-xs"
                    >
                      Salvar
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1">Título da Anotação</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Ex: O Fruto do Espírito, Planejamento do Bazar..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-base font-bold text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Categoria</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="pregacao">Pregação de Culto</option>
                    <option value="reuniao">Reunião Ministerial</option>
                    <option value="planejamento">Planejamento</option>
                    <option value="particular">Particular / Devocional</option>
                    <option value="geral">Geral</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Data</label>
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Pregador / Preletor</label>
                  <input
                    type="text"
                    value={editPreacher}
                    onChange={(e) => setEditPreacher(e.target.value)}
                    placeholder="Pr. Marcos, Pra. Raquel..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Texto Bíblico / Referência</label>
                  <input
                    type="text"
                    value={editScripture}
                    onChange={(e) => setEditScripture(e.target.value)}
                    placeholder="Ex: João 3:16, Salmos 23..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Tags (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    placeholder="Oração, Fé, Família"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1">Conteúdo das Anotações</label>
                <textarea
                  required
                  rows={12}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Escreva aqui seus apontamentos, revelações, orações e decisões..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 leading-relaxed font-sans"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editIsPrivate}
                    onChange={(e) => setEditIsPrivate(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-500 accent-amber-500"
                  />
                  <span className="flex items-center gap-1 font-medium">
                    <Lock className="w-3.5 h-3.5 text-amber-500" />
                    <span>Anotação Particular (Privada)</span>
                  </span>
                </label>
              </div>
            </form>
          ) : selectedNote ? (
            /* Note Reader View */
            <div className="space-y-6">
              
              {/* Header and Action toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    selectedNote.category === 'pregacao' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    selectedNote.category === 'planejamento' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                    selectedNote.category === 'reuniao' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                    'bg-zinc-800 text-zinc-300'
                  }`}>
                    {categoryNames[selectedNote.category]}
                  </span>
                  {selectedNote.isPrivate && (
                    <span className="flex items-center gap-1 text-[11px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-medium">
                      <Lock className="w-3 h-3" />
                      <span>Privada</span>
                    </span>
                  )}
                </div>

                {/* Actions: Edit, Copy, Print / PDF, Delete */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                    title="Editar anotação"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleCopyNote}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs"
                    title="Copiar texto formatado"
                  >
                    {copiedSuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={handlePrintPDF}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
                    title="Exportar em PDF / Imprimir"
                  >
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Exportar PDF</span>
                  </button>

                  <button
                    onClick={() => handleDeleteNote(selectedNote.id)}
                    className="p-2 rounded-xl bg-zinc-900 hover:bg-red-950/40 text-red-400 transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title & Metadata */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-brand tracking-tight">
                  {selectedNote.title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{new Date(selectedNote.date + 'T12:00:00').toLocaleDateString('pt-BR', { dateStyle: 'long' })}</span>
                  </span>
                  
                  {selectedNote.preacherOrSpeaker && (
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <User className="w-3.5 h-3.5 text-amber-500" />
                      <span>Pregador: <strong>{selectedNote.preacherOrSpeaker}</strong></span>
                    </span>
                  )}

                  {selectedNote.scriptureRef && (
                    <span className="flex items-center gap-1.5 text-amber-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{selectedNote.scriptureRef}</span>
                    </span>
                  )}
                </div>

                {selectedNote.tags && selectedNote.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400">
                    <Tag className="w-3 h-3 text-zinc-500" />
                    {selectedNote.tags.map((tag, idx) => (
                      <span key={idx} className="bg-zinc-900 px-2 py-0.5 rounded text-zinc-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Note Content */}
              <div className="pt-4 border-t border-zinc-800/80 text-sm sm:text-base text-zinc-200 leading-relaxed whitespace-pre-wrap font-sans">
                {selectedNote.content}
              </div>

            </div>
          ) : (
            <div className="text-center py-16 text-zinc-500 text-sm">
              Selecione uma anotação ao lado ou crie uma nova para começar.
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
