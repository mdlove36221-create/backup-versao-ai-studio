import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Calendar, 
  Music, 
  Sparkles, 
  Baby, 
  Heart, 
  Video, 
  Clock, 
  UserCheck, 
  Phone, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  ChevronRight, 
  X, 
  Search,
  ExternalLink,
  ShieldAlert,
  AlertCircle
} from 'lucide-react';
import { Ministry, MinistryMember, MinistryScale, RepertoireSong, UserProfile } from '../types/church';

interface MinistriesViewProps {
  ministries: Ministry[];
  onUpdateMinistries: (updated: Ministry[]) => void;
  currentUser: UserProfile;
}

export const MinistriesView: React.FC<MinistriesViewProps> = ({
  ministries,
  onUpdateMinistries,
  currentUser,
}) => {
  const [selectedMinistry, setSelectedMinistry] = useState<Ministry | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'escalas' | 'integrantes' | 'especifico' | 'ensaios'>('escalas');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals
  const [isAddMinistryOpen, setIsAddMinistryOpen] = useState(false);
  const [isEditMinistryOpen, setIsEditMinistryOpen] = useState(false);
  const [isAddScaleOpen, setIsAddScaleOpen] = useState(false);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [isAddSongOpen, setIsAddSongOpen] = useState(false);
  
  // New ministry form
  const [newMinName, setNewMinName] = useState('');
  const [newMinCategory, setNewMinCategory] = useState<any>('outro');
  const [newMinDesc, setNewMinDesc] = useState('');
  const [newMinDetails, setNewMinDetails] = useState('');
  const [newMinLeader, setNewMinLeader] = useState('');
  const [newMinPhone, setNewMinPhone] = useState('');
  const [newMinRehearsals, setNewMinRehearsals] = useState('');

  // New Scale form
  const [scaleTitle, setScaleTitle] = useState('');
  const [scaleDate, setScaleDate] = useState(new Date().toISOString().split('T')[0]);
  const [scaleTime, setScaleTime] = useState('19:00');
  const [scaleMembers, setScaleMembers] = useState('');
  const [scaleNotes, setScaleNotes] = useState('');

  // New Member form
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberPhone, setMemberPhone] = useState('');

  // New Repertoire Song form
  const [songTitle, setSongTitle] = useState('');
  const [songArtist, setSongArtist] = useState('');
  const [songTone, setSongTone] = useState('G');
  const [songBpm, setSongBpm] = useState('70');
  const [songLyrics, setSongLyrics] = useState('');

  const canEdit = currentUser.role === 'admin' || currentUser.role === 'lider';

  const filteredMinistries = ministries.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.leaderName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateMinistry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMinName.trim()) return;

    const newMin: Ministry = {
      id: `min_${Date.now()}`,
      name: newMinName.trim(),
      category: newMinCategory,
      description: newMinDesc.trim() || 'Escalas, liderança, integrantes e programações.',
      details: newMinDetails.trim() || 'Área exclusiva para organização e serviço no Reino de Deus.',
      imageUrl: '/src/assets/images/worship_ministry_1794094433292.jpg',
      leaderName: newMinLeader.trim() || 'Líder Designado',
      leaderPhone: newMinPhone.trim() || '(11) 90000-0000',
      leaderRole: 'Líder Ministerial',
      rehearsals: newMinRehearsals.trim() || 'A definir com a liderança',
      members: [
        { id: `m_${Date.now()}`, name: newMinLeader.trim() || 'Líder', role: 'Líder Ministerial', phone: newMinPhone.trim() || '', status: 'ativo' }
      ],
      scales: []
    };

    const updated = [...ministries, newMin];
    onUpdateMinistries(updated);
    setIsAddMinistryOpen(false);
    // Reset form
    setNewMinName('');
    setNewMinDesc('');
    setNewMinDetails('');
    setNewMinLeader('');
    setNewMinPhone('');
    setNewMinRehearsals('');
  };

  const handleDeleteMinistry = (id: string) => {
    if (confirm('Deseja realmente excluir este ministério? Esta ação não pode ser desfeita.')) {
      const updated = ministries.filter(m => m.id !== id);
      onUpdateMinistries(updated);
      setSelectedMinistry(null);
    }
  };

  const handleAddScale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMinistry || !scaleTitle.trim()) return;

    const newScale: MinistryScale = {
      id: `sc_${Date.now()}`,
      date: scaleDate,
      time: scaleTime,
      title: scaleTitle.trim(),
      generalMembers: scaleMembers.split(',').map(s => s.trim()).filter(Boolean),
      notes: scaleNotes.trim()
    };

    const updatedMinistry: Ministry = {
      ...selectedMinistry,
      scales: [newScale, ...selectedMinistry.scales]
    };

    const updatedMinistries = ministries.map(m => m.id === selectedMinistry.id ? updatedMinistry : m);
    onUpdateMinistries(updatedMinistries);
    setSelectedMinistry(updatedMinistry);
    setIsAddScaleOpen(false);
    setScaleTitle('');
    setScaleMembers('');
    setScaleNotes('');
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMinistry || !memberName.trim()) return;

    const newMember: MinistryMember = {
      id: `mem_${Date.now()}`,
      name: memberName.trim(),
      role: memberRole.trim() || 'Voluntário',
      phone: memberPhone.trim() || '(11) 90000-0000',
      status: 'ativo'
    };

    const updatedMinistry: Ministry = {
      ...selectedMinistry,
      members: [...selectedMinistry.members, newMember]
    };

    const updatedMinistries = ministries.map(m => m.id === selectedMinistry.id ? updatedMinistry : m);
    onUpdateMinistries(updatedMinistries);
    setSelectedMinistry(updatedMinistry);
    setIsAddMemberOpen(false);
    setMemberName('');
    setMemberRole('');
    setMemberPhone('');
  };

  const handleToggleKidCheckIn = (classId: string, kidId: string) => {
    if (!selectedMinistry || !selectedMinistry.kidsClasses) return;

    const updatedClasses = selectedMinistry.kidsClasses.map(cls => {
      if (cls.id !== classId) return cls;
      return {
        ...cls,
        children: cls.children.map(kid => {
          if (kid.id !== kidId) return kid;
          return { ...kid, checkedIn: !kid.checkedIn };
        })
      };
    });

    const updatedMinistry = {
      ...selectedMinistry,
      kidsClasses: updatedClasses
    };

    const updatedMinistries = ministries.map(m => m.id === selectedMinistry.id ? updatedMinistry : m);
    onUpdateMinistries(updatedMinistries);
    setSelectedMinistry(updatedMinistry);
  };

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMinistry || !songTitle.trim()) return;

    const newSong: RepertoireSong = {
      id: `rep_${Date.now()}`,
      title: songTitle.trim(),
      artist: songArtist.trim() || 'Comunidade',
      tone: songTone.trim() || 'G',
      bpm: parseInt(songBpm, 10) || 70,
      fullLyrics: songLyrics.trim() || songTitle.trim()
    };

    const updatedMinistry = {
      ...selectedMinistry,
      repertoire: [...(selectedMinistry.repertoire || []), newSong]
    };

    const updatedMinistries = ministries.map(m => m.id === selectedMinistry.id ? updatedMinistry : m);
    onUpdateMinistries(updatedMinistries);
    setSelectedMinistry(updatedMinistry);
    setIsAddSongOpen(false);
    setSongTitle('');
    setSongArtist('');
    setSongLyrics('');
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner & Title as seen in Screenshot 193556 */}
      <div className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>GESTÃO MINISTERIAL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand">
              1. Departamentos e Ministérios
            </h1>
            <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              Criar uma área exclusiva para cada ministério, com cadastro, liderança, integrantes, agenda e relatórios.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsAddMinistryOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/10 transition-all whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Adicionar Ministério</span>
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-5 relative max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar ministério, líder ou atividade..."
            className="w-full bg-zinc-950/80 border border-zinc-700/80 rounded-xl pl-10 pr-4 py-2 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Ministries List as shown in Screenshot 193556 & 193601 */}
      <div className="space-y-4">
        {filteredMinistries.map((ministry) => {
          return (
            <div
              key={ministry.id}
              onClick={() => {
                setSelectedMinistry(ministry);
                setActiveSubTab('escalas');
              }}
              className="group bg-zinc-950/90 dark:bg-zinc-950/90 border border-zinc-800 hover:border-zinc-700/80 rounded-2xl p-4 sm:p-5 transition-all hover:shadow-xl hover:shadow-black/40 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
            >
              {/* Photo Thumbnail faithfully matched to screenshot */}
              <div className="relative w-full sm:w-28 sm:h-28 h-44 rounded-2xl overflow-hidden shrink-0 bg-zinc-800 border border-zinc-700/50">
                <img
                  src={ministry.imageUrl}
                  alt={ministry.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:hidden" />
                <span className="sm:hidden absolute bottom-2 left-2 text-xs font-semibold text-white bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {ministry.members.length} integrantes
                </span>
              </div>

              {/* Information Column */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors font-brand">
                    {ministry.name}
                  </h3>
                  <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>

                <p className="text-sm text-zinc-300 mt-1 line-clamp-2 leading-relaxed">
                  {ministry.description}
                </p>

                {/* Subtitle details & Leader */}
                <div className="mt-3 flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <UserCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Líder: <strong className="text-zinc-200">{ministry.leaderName}</strong></span>
                  </span>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Clock className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span className="truncate max-w-xs">{ministry.rehearsals}</span>
                  </span>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <span className="text-amber-400/90 font-medium">
                    {ministry.scales.length} {ministry.scales.length === 1 ? 'escala ativa' : 'escalas ativas'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {filteredMinistries.length === 0 && (
          <div className="text-center py-12 bg-zinc-900/40 rounded-2xl border border-zinc-800">
            <Users className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
            <p className="text-base text-zinc-300 font-semibold">Nenhum ministério encontrado</p>
            <p className="text-xs text-zinc-500 mt-1">Experimente buscar por outro nome ou cadastre um novo ministério.</p>
          </div>
        )}
      </div>

      {/* Note about ministry administrative rights from Screenshot 193610 */}
      <div className="p-4 bg-zinc-900/40 rounded-2xl border border-zinc-800/80 text-xs text-zinc-400 flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-zinc-300">Gestão autônoma:</strong> Todos os ministérios têm a opção de adicionar outros ministérios, editar dados, excluir, cadastrar líderes e integrantes e organizar suas próprias programações e escalas semanais.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* EXCLUSIVE MINISTRY HUB MODAL (Full View of scales, team, songs/kids/etc.) */}
      {/* ========================================================================= */}
      {selectedMinistry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm" 
            onClick={() => setSelectedMinistry(null)}
          />

          <div className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[92vh]">
            
            {/* Header with image cover */}
            <div className="relative h-44 sm:h-52 bg-zinc-900 shrink-0">
              <img
                src={selectedMinistry.imageUrl}
                alt={selectedMinistry.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-black/30" />
              
              <button
                onClick={() => setSelectedMinistry(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center z-10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                  Área Exclusiva Ministerial
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-brand">
                  {selectedMinistry.name}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-1 mt-0.5">
                  {selectedMinistry.details}
                </p>
              </div>
            </div>

            {/* Quick action bar */}
            <div className="px-5 py-3 border-b border-zinc-800 bg-zinc-900/50 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3 text-zinc-300">
                <span>Liderança: <strong className="text-white">{selectedMinistry.leaderName}</strong></span>
                <span className="hidden sm:inline">|</span>
                <a 
                  href={`tel:${selectedMinistry.leaderPhone}`}
                  className="flex items-center gap-1 text-amber-400 hover:underline"
                >
                  <Phone className="w-3 h-3" />
                  <span>{selectedMinistry.leaderPhone}</span>
                </a>
              </div>

              {canEdit && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDeleteMinistry(selectedMinistry.id)}
                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40 transition-colors"
                    title="Excluir Ministério"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Navigation Tabs inside Ministry Hub */}
            <div className="flex items-center border-b border-zinc-800 px-5 gap-4 overflow-x-auto text-xs font-semibold shrink-0 bg-zinc-950">
              <button
                onClick={() => setActiveSubTab('escalas')}
                className={`py-3.5 border-b-2 transition-colors whitespace-nowrap ${
                  activeSubTab === 'escalas' 
                    ? 'border-amber-500 text-amber-400' 
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Escalas & Cultos ({selectedMinistry.scales.length})
              </button>
              
              <button
                onClick={() => setActiveSubTab('integrantes')}
                className={`py-3.5 border-b-2 transition-colors whitespace-nowrap ${
                  activeSubTab === 'integrantes' 
                    ? 'border-amber-500 text-amber-400' 
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Integrantes ({selectedMinistry.members.length})
              </button>

              {/* Specific custom feature tabs according to ministry */}
              {selectedMinistry.category === 'louvor' && (
                <button
                  onClick={() => setActiveSubTab('especifico')}
                  className={`py-3.5 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    activeSubTab === 'especifico' 
                      ? 'border-amber-500 text-amber-400' 
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span>Repertório & Cifras</span>
                </button>
              )}

              {selectedMinistry.category === 'infantil' && (
                <button
                  onClick={() => setActiveSubTab('especifico')}
                  className={`py-3.5 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    activeSubTab === 'especifico' 
                      ? 'border-amber-500 text-amber-400' 
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Baby className="w-3.5 h-3.5" />
                  <span>Turmas & Check-in Seguro</span>
                </button>
              )}

              {selectedMinistry.category === 'midia' && (
                <button
                  onClick={() => setActiveSubTab('especifico')}
                  className={`py-3.5 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    activeSubTab === 'especifico' 
                      ? 'border-amber-500 text-amber-400' 
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Equipe Técnica & Telão</span>
                </button>
              )}

              <button
                onClick={() => setActiveSubTab('ensaios')}
                className={`py-3.5 border-b-2 transition-colors whitespace-nowrap ${
                  activeSubTab === 'ensaios' 
                    ? 'border-amber-500 text-amber-400' 
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Ensaios & Avisos
              </button>
            </div>

            {/* Content Body of Modal */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              
              {/* SUBTAB 1: ESCALAS */}
              {activeSubTab === 'escalas' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Escalas Programadas</h4>
                      <p className="text-xs text-zinc-400">Escalas dos próximos cultos e eventos solenes</p>
                    </div>
                    {canEdit && (
                      <button
                        onClick={() => setIsAddScaleOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Nova Escala</span>
                      </button>
                    )}
                  </div>

                  {selectedMinistry.scales.length > 0 ? (
                    <div className="space-y-3">
                      {selectedMinistry.scales.map((scale) => (
                        <div key={scale.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-sm font-bold text-amber-400">{scale.title}</h5>
                              <p className="text-xs text-zinc-400 flex items-center gap-2 mt-0.5">
                                <Calendar className="w-3 h-3 text-zinc-400" />
                                <span>{new Date(scale.date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })} às {scale.time}</span>
                              </p>
                            </div>
                          </div>

                          {/* Specific scales assignments */}
                          {scale.worshipLeader && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-amber-500">Dirigente de Louvor:</strong> {scale.worshipLeader}
                            </p>
                          )}
                          {scale.singers && scale.singers.length > 0 && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-zinc-400">Vocais:</strong> {scale.singers.join(', ')}
                            </p>
                          )}
                          {scale.musicians && scale.musicians.length > 0 && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-zinc-400">Músicos:</strong> {scale.musicians.join(', ')}
                            </p>
                          )}
                          {scale.dancers && scale.dancers.length > 0 && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-zinc-400">Coreografia:</strong> {scale.dancers.join(', ')}
                            </p>
                          )}
                          {scale.teachers && scale.teachers.length > 0 && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-zinc-400">Professores:</strong> {scale.teachers.join(', ')}
                            </p>
                          )}
                          {scale.mediaTeam && scale.mediaTeam.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1 text-xs text-zinc-300">
                              {scale.mediaTeam.map((m, idx) => (
                                <span key={idx} className="bg-zinc-800/60 px-2 py-1 rounded">
                                  {m.role}: <strong>{m.person}</strong>
                                </span>
                              ))}
                            </div>
                          )}
                          {scale.generalMembers && scale.generalMembers.length > 0 && (
                            <p className="text-xs text-zinc-300">
                              <strong className="text-zinc-400">Escalados:</strong> {scale.generalMembers.join(', ')}
                            </p>
                          )}
                          {scale.notes && (
                            <div className="text-xs bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 text-zinc-300 mt-2">
                              <strong>Observações:</strong> {scale.notes}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-zinc-900/40 rounded-xl text-zinc-500 text-xs">
                      Nenhuma escala cadastrada no momento.
                    </div>
                  )}
                </div>
              )}

              {/* SUBTAB 2: INTEGRANTES */}
              {activeSubTab === 'integrantes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Membros do Ministério</h4>
                      <p className="text-xs text-zinc-400">Total de {selectedMinistry.members.length} integrantes cadastrados</p>
                    </div>
                    {canEdit && (
                      <button
                        onClick={() => setIsAddMemberOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Cadastrar Membro</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedMinistry.members.map((member) => (
                      <div key={member.id} className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">{member.name}</p>
                          <p className="text-xs text-amber-400 truncate">{member.role}</p>
                          <p className="text-xs text-zinc-500 mt-0.5">{member.phone}</p>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                          member.status === 'ativo' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-yellow-950 text-yellow-400 border border-yellow-800'
                        }`}>
                          {member.status === 'ativo' ? 'Ativo' : 'Treinamento'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SUBTAB 3: ESPECÍFICO (Repertório Louvor, Turmas Infantil, etc.) */}
              {activeSubTab === 'especifico' && (
                <div className="space-y-4">
                  {selectedMinistry.category === 'louvor' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white">Repertório Oficial de Louvor</h4>
                          <p className="text-xs text-zinc-400">Cifras, tons, andamentos e letras das músicas</p>
                        </div>
                        {canEdit && (
                          <button
                            onClick={() => setIsAddSongOpen(true)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Nova Música</span>
                          </button>
                        )}
                      </div>

                      <div className="space-y-3">
                        {selectedMinistry.repertoire?.map((song) => (
                          <div key={song.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <h5 className="text-base font-bold text-amber-400">{song.title}</h5>
                                <p className="text-xs text-zinc-400">{song.artist}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-mono">
                                  Tom: {song.tone}
                                </span>
                                {song.bpm && (
                                  <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded font-mono">
                                    {song.bpm} BPM
                                  </span>
                                )}
                              </div>
                            </div>

                            {song.chordsSnippet && (
                              <div className="mt-2 p-3 bg-zinc-950 rounded-lg border border-zinc-800/80 font-mono text-xs text-zinc-300 whitespace-pre-wrap">
                                {song.chordsSnippet}
                              </div>
                            )}

                            {song.fullLyrics && (
                              <details className="text-xs text-zinc-400 cursor-pointer pt-1">
                                <summary className="hover:text-amber-400">Ver letra completa</summary>
                                <div className="mt-2 p-3 bg-zinc-950/60 rounded-lg text-zinc-300 whitespace-pre-line leading-relaxed font-sans">
                                  {song.fullLyrics}
                                </div>
                              </details>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedMinistry.category === 'infantil' && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-bold text-white">Turmas & Controle Seguro de Responsáveis</h4>
                        <p className="text-xs text-zinc-400">Check-in digital infantil com identificação por crachá e número do responsável</p>
                      </div>

                      <div className="space-y-4">
                        {selectedMinistry.kidsClasses?.map((cls) => (
                          <div key={cls.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <h5 className="text-sm font-bold text-amber-400">{cls.name}</h5>
                                <p className="text-xs text-zinc-400">
                                  Faixa: <strong>{cls.ageRange}</strong> | Sala: {cls.room} | Responsável: {cls.teacher}
                                </p>
                              </div>
                              <span className="text-xs bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-full">
                                {cls.children.filter(c => c.checkedIn).length} / {cls.children.length} presentes
                              </span>
                            </div>

                            <div className="space-y-2 pt-1">
                              {cls.children.map((child) => (
                                <div 
                                  key={child.id}
                                  className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-3 text-xs"
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <strong className="text-white text-sm">{child.name}</strong>
                                      <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono">
                                        Crachá: {child.badgeCode}
                                      </span>
                                    </div>
                                    <p className="text-zinc-400 mt-0.5">
                                      Responsável: {child.guardianName} ({child.guardianPhone})
                                    </p>
                                    {child.allergies && (
                                      <p className="text-amber-400 text-[11px] mt-0.5">
                                        Obs: {child.allergies}
                                      </p>
                                    )}
                                  </div>

                                  <button
                                    onClick={() => handleToggleKidCheckIn(cls.id, child.id)}
                                    className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors shrink-0 ${
                                      child.checkedIn 
                                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                                        : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400'
                                    }`}
                                  >
                                    {child.checkedIn ? 'Presente' : 'Check-in'}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedMinistry.category === 'midia' && (
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-bold text-white">Postos Técnicos da Mídia e Transmissão</h4>
                        <p className="text-xs text-zinc-400">Distribuição dos operadores durante o culto ao vivo</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800">
                          <p className="font-bold text-amber-400">🎥 Câmera 1 (Principal)</p>
                          <p className="text-zinc-300 mt-1">Plano geral do altar e preletor.</p>
                        </div>
                        <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800">
                          <p className="font-bold text-amber-400">🎬 Mesa de Corte (OBS/Switcher)</p>
                          <p className="text-zinc-300 mt-1">Transmissão para YouTube e Facebook.</p>
                        </div>
                        <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800">
                          <p className="font-bold text-amber-400">🔊 Mesa de Áudio Broadcast</p>
                          <p className="text-zinc-300 mt-1">Mixagem balanceada para a live.</p>
                        </div>
                        <div className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800">
                          <p className="font-bold text-amber-400">📺 Telão & Projeção (Holyrics)</p>
                          <p className="text-zinc-300 mt-1">Letras dos louvores e versículos bíblicos.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SUBTAB 4: ENSAIOS & AVISOS */}
              {activeSubTab === 'ensaios' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-500" />
                      <span>Horários Regulares de Ensaio</span>
                    </h4>
                    <p className="text-sm text-zinc-200">
                      {selectedMinistry.rehearsals}
                    </p>
                  </div>

                  {selectedMinistry.recentNotice && (
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed space-y-1">
                      <strong className="block text-amber-400 text-sm">Último Comunicado da Liderança:</strong>
                      <p>{selectedMinistry.recentNotice}</p>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR NOVO MINISTÉRIO */}
      {/* ========================================================================= */}
      {isAddMinistryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddMinistryOpen(false)} />
          <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-lg font-bold text-white font-brand">Cadastrar Novo Ministério</h3>
              <button onClick={() => setIsAddMinistryOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMinistry} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Nome do Ministério *</label>
                <input
                  type="text"
                  required
                  value={newMinName}
                  onChange={(e) => setNewMinName(e.target.value)}
                  placeholder="Ex: Ministério de Jovens, Homens de Honra..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Categoria</label>
                <select
                  value={newMinCategory}
                  onChange={(e) => setNewMinCategory(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="louvor">Louvor e Música</option>
                  <option value="gestos">Gestos e Dança</option>
                  <option value="infantil">Infantil (Crianças)</option>
                  <option value="mulheres">Mulheres</option>
                  <option value="midia">Mídia e Transmissão</option>
                  <option value="jovens">Jovens / Adolescentes</option>
                  <option value="homens">Homens</option>
                  <option value="diaconia">Diaconia e Recepção</option>
                  <option value="outro">Outro Departamento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Breve Resumo *</label>
                <input
                  type="text"
                  required
                  value={newMinDesc}
                  onChange={(e) => setNewMinDesc(e.target.value)}
                  placeholder="Ex: Escalas, orações, congressos e discipulado."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Nome do Líder *</label>
                  <input
                    type="text"
                    required
                    value={newMinLeader}
                    onChange={(e) => setNewMinLeader(e.target.value)}
                    placeholder="Ex: Pr. Carlos Silva"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Telefone / WhatsApp</label>
                  <input
                    type="text"
                    value={newMinPhone}
                    onChange={(e) => setNewMinPhone(e.target.value)}
                    placeholder="(11) 98888-7777"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Dias e Horários de Ensaio / Reunião</label>
                <input
                  type="text"
                  value={newMinRehearsals}
                  onChange={(e) => setNewMinRehearsals(e.target.value)}
                  placeholder="Ex: Sábados às 18h e Quintas às 20h"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsAddMinistryOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
                >
                  Salvar Ministério
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR ESCALA */}
      {/* ========================================================================= */}
      {isAddScaleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddScaleOpen(false)} />
          <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10">
            <h3 className="text-base font-bold text-white mb-4">Adicionar Escala ao Ministério</h3>
            <form onSubmit={handleAddScale} className="space-y-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Título do Culto / Evento</label>
                <input
                  type="text"
                  required
                  value={scaleTitle}
                  onChange={(e) => setScaleTitle(e.target.value)}
                  placeholder="Ex: Culto da Família, Santa Ceia..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Data</label>
                  <input
                    type="date"
                    required
                    value={scaleDate}
                    onChange={(e) => setScaleDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Horário</label>
                  <input
                    type="time"
                    required
                    value={scaleTime}
                    onChange={(e) => setScaleTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Voluntários escalados (separados por vírgula)</label>
                <input
                  type="text"
                  value={scaleMembers}
                  onChange={(e) => setScaleMembers(e.target.value)}
                  placeholder="Ex: João, Marcos, Sarah, Camila"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Observações / Instruções</label>
                <textarea
                  value={scaleNotes}
                  onChange={(e) => setScaleNotes(e.target.value)}
                  placeholder="Ex: Chegar com 30min de antecedência para oração."
                  rows={2}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddScaleOpen(false)}
                  className="px-3 py-1.5 text-xs text-zinc-400"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                >
                  Salvar Escala
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR INTEGRANTE */}
      {/* ========================================================================= */}
      {isAddMemberOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddMemberOpen(false)} />
          <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10">
            <h3 className="text-base font-bold text-white mb-4">Cadastrar Integrante no Ministério</h3>
            <form onSubmit={handleAddMember} className="space-y-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  placeholder="Ex: Débora Silva"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Função / Instrumento / Papel</label>
                <input
                  type="text"
                  required
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                  placeholder="Ex: Vocal Soprano, Dançarina, Câmera 1..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">WhatsApp / Telefone</label>
                <input
                  type="text"
                  value={memberPhone}
                  onChange={(e) => setMemberPhone(e.target.value)}
                  placeholder="(11) 97777-6666"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddMemberOpen(false)}
                  className="px-3 py-1.5 text-xs text-zinc-400"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                >
                  Cadastrar Membro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR MÚSICA AO REPERTÓRIO */}
      {/* ========================================================================= */}
      {isAddSongOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddSongOpen(false)} />
          <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10">
            <h3 className="text-base font-bold text-white mb-4">Adicionar Música ao Repertório</h3>
            <form onSubmit={handleAddSong} className="space-y-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Título da Música</label>
                <input
                  type="text"
                  required
                  value={songTitle}
                  onChange={(e) => setSongTitle(e.target.value)}
                  placeholder="Ex: Graça Infinita"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Artista / Ministro</label>
                <input
                  type="text"
                  value={songArtist}
                  onChange={(e) => setSongArtist(e.target.value)}
                  placeholder="Ex: Gabriela Rocha"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Tom Musical</label>
                  <input
                    type="text"
                    value={songTone}
                    onChange={(e) => setSongTone(e.target.value)}
                    placeholder="Ex: G, D, Em"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">BPM</label>
                  <input
                    type="number"
                    value={songBpm}
                    onChange={(e) => setSongBpm(e.target.value)}
                    placeholder="70"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Letra / Cifra rápida</label>
                <textarea
                  value={songLyrics}
                  onChange={(e) => setSongLyrics(e.target.value)}
                  placeholder="Cole aqui a letra e cifras principais..."
                  rows={3}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-mono"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddSongOpen(false)}
                  className="px-3 py-1.5 text-xs text-zinc-400"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                >
                  Salvar Música
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
