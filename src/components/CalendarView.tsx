import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  MapPin, 
  User, 
  Bell, 
  Repeat, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Filter, 
  X,
  Sparkles,
  CalendarDays
} from 'lucide-react';
import { CalendarEvent, EventType, UserProfile } from '../types/church';

interface CalendarViewProps {
  events: CalendarEvent[];
  onUpdateEvents: (events: CalendarEvent[]) => void;
  currentUser: UserProfile;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onUpdateEvents,
  currentUser,
}) => {
  const [viewMode, setViewMode] = useState<'mensal' | 'semanal' | 'diaria'>('mensal');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 10, 8)); // Current reference Nov 2026
  const [typeFilter, setTypeFilter] = useState<EventType | 'todos'>('todos');
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);

  // New Event Form
  const [eventTitle, setEventTitle] = useState('');
  const [eventType, setEventType] = useState<EventType>('culto');
  const [eventDate, setEventDate] = useState('2026-11-08');
  const [eventTime, setEventTime] = useState('19:00');
  const [eventEndTime, setEventEndTime] = useState('21:00');
  const [eventLocation, setEventLocation] = useState('Templo Principal');
  const [eventDesc, setEventDesc] = useState('');
  const [eventSpeaker, setEventSpeaker] = useState('');
  const [eventRecurring, setEventRecurring] = useState<'nenhuma' | 'semanal' | 'mensal'>('semanal');
  const [eventReminder, setEventReminder] = useState(true);

  // Handlers for month navigation
  const prevMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1));
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;

    const newEv: CalendarEvent = {
      id: `ev_${Date.now()}`,
      title: eventTitle.trim(),
      type: eventType,
      date: eventDate,
      time: eventTime,
      endTime: eventEndTime,
      location: eventLocation.trim() || 'Templo Principal',
      description: eventDesc.trim() || 'Programação oficial da igreja.',
      recurring: eventRecurring,
      reminder: eventReminder,
      speaker: eventSpeaker.trim() || undefined
    };

    onUpdateEvents([newEv, ...events]);
    setIsAddEventOpen(false);

    // Reset Form
    setEventTitle('');
    setEventDesc('');
    setEventSpeaker('');
  };

  const toggleReminder = (id: string) => {
    const updated = events.map(ev => {
      if (ev.id !== id) return ev;
      return { ...ev, reminder: !ev.reminder };
    });
    onUpdateEvents(updated);
  };

  const filteredEvents = events.filter(ev => {
    if (typeFilter !== 'todos' && ev.type !== typeFilter) return false;
    return true;
  });

  // Calculate calendar grid for current selected month
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = selectedDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return filteredEvents.filter(ev => ev.date === dateStr);
  };

  const typeLabels: Record<EventType, { label: string; color: string; border: string }> = {
    culto: { label: 'Culto', color: 'bg-amber-500/20 text-amber-300', border: 'border-amber-500/40' },
    ensaio: { label: 'Ensaio', color: 'bg-blue-500/20 text-blue-300', border: 'border-blue-500/40' },
    reuniao: { label: 'Reunião', color: 'bg-purple-500/20 text-purple-300', border: 'border-purple-500/40' },
    evento_especial: { label: 'Especial', color: 'bg-red-500/20 text-red-300', border: 'border-red-500/40' },
    data_comemorativa: { label: 'Comemorativa', color: 'bg-emerald-500/20 text-emerald-300', border: 'border-emerald-500/40' },
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner */}
      <div className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>CALENDÁRIO & ESCALAS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand">
              2. Agenda da Igreja
            </h1>
            <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              Cultos, ensaios, reuniões ministeriais, eventos especiais, lembretes automáticos e repetição de compromissos.
            </p>
          </div>

          <button
            onClick={() => setIsAddEventOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/10 transition-all self-start md:self-center whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Novo Compromisso</span>
          </button>
        </div>

        {/* View Mode Switcher: Mensal, Semanal, Diária */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80">
          <div className="flex items-center gap-1 p-1 bg-zinc-950 rounded-xl border border-zinc-800">
            <button
              onClick={() => setViewMode('mensal')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                viewMode === 'mensal' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Visualização Mensal
            </button>
            <button
              onClick={() => setViewMode('semanal')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                viewMode === 'semanal' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Semanal
            </button>
            <button
              onClick={() => setViewMode('diaria')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                viewMode === 'diaria' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Diária
            </button>
          </div>

          {/* Type filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1">
            <button
              onClick={() => setTypeFilter('todos')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                typeFilter === 'todos' 
                  ? 'bg-zinc-800 border-zinc-600 text-white' 
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setTypeFilter('culto')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                typeFilter === 'culto' 
                  ? 'bg-amber-950/60 border-amber-500 text-amber-300' 
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Cultos
            </button>
            <button
              onClick={() => setTypeFilter('ensaio')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                typeFilter === 'ensaio' 
                  ? 'bg-blue-950/60 border-blue-500 text-blue-300' 
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Ensaios
            </button>
            <button
              onClick={() => setTypeFilter('reuniao')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                typeFilter === 'reuniao' 
                  ? 'bg-purple-950/60 border-purple-500 text-purple-300' 
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Reuniões
            </button>
            <button
              onClick={() => setTypeFilter('evento_especial')}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                typeFilter === 'evento_especial' 
                  ? 'bg-red-950/60 border-red-500 text-red-300' 
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Eventos Especiais
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. MENSAL VIEW */}
      {/* ========================================================================= */}
      {viewMode === 'mensal' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-xl">
          {/* Month selector */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white capitalize font-brand flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-400" />
              <span>{monthName}</span>
            </h2>
            <div className="flex items-center gap-1">
              <button
                onClick={prevMonth}
                className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 flex items-center justify-center text-zinc-300"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextMonth}
                className="w-8 h-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 flex items-center justify-center text-zinc-300"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-zinc-400 mb-2">
            <div>DOM</div>
            <div>SEG</div>
            <div>TER</div>
            <div>QUA</div>
            <div>QUI</div>
            <div>SEX</div>
            <div>SÁB</div>
          </div>

          {/* Month Calendar Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {/* Blank offset days */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={`blank_${i}`} className="min-h-[70px] sm:min-h-[100px] rounded-xl bg-zinc-900/20 opacity-30" />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayEvents = getEventsForDay(day);
              const isSelected = selectedDate.getDate() === day;
              const isToday = day === 8; // Ref date Nov 8

              return (
                <div
                  key={`day_${day}`}
                  onClick={() => setSelectedDate(new Date(year, month, day))}
                  className={`min-h-[70px] sm:min-h-[100px] p-1.5 sm:p-2 rounded-xl border flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-zinc-900 border-amber-500 shadow-md ring-1 ring-amber-500/30' 
                      : 'bg-zinc-900/50 border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                      isToday ? 'bg-amber-500 text-zinc-950' : 'text-zinc-300'
                    }`}>
                      {day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="hidden sm:inline-block w-1.5 h-1.5 bg-amber-400 rounded-full" />
                    )}
                  </div>

                  <div className="space-y-1 mt-1">
                    {dayEvents.slice(0, 2).map(ev => (
                      <div
                        key={ev.id}
                        className={`text-[9px] sm:text-[10px] truncate px-1 py-0.5 rounded font-medium ${typeLabels[ev.type]?.color || 'bg-zinc-800 text-zinc-300'}`}
                      >
                        {ev.time} {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[9px] text-zinc-400">+{dayEvents.length - 2} mais</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Day Agenda details below grid */}
          <div className="mt-8 pt-6 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-amber-400" />
                <span>
                  Compromissos para {selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
                </span>
              </h3>
            </div>

            {getEventsForDay(selectedDate.getDate()).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getEventsForDay(selectedDate.getDate()).map(ev => (
                  <div key={ev.id} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold uppercase ${typeLabels[ev.type]?.color} ${typeLabels[ev.type]?.border}`}>
                          {typeLabels[ev.type]?.label}
                        </span>
                        <h4 className="text-base font-bold text-white mt-1.5">{ev.title}</h4>
                      </div>

                      <button
                        onClick={() => toggleReminder(ev.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          ev.reminder 
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' 
                            : 'border-zinc-800 text-zinc-600 hover:text-zinc-400'
                        }`}
                        title={ev.reminder ? 'Lembrete ativado' : 'Ativar lembrete'}
                      >
                        <Bell className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {ev.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-zinc-400 border-t border-zinc-800/60">
                      <span className="flex items-center gap-1.5 text-amber-400 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{ev.time} {ev.endTime ? `às ${ev.endTime}` : ''}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{ev.location}</span>
                      </span>
                      {ev.speaker && (
                        <span className="flex items-center gap-1.5 text-zinc-300">
                          <User className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Preletor: {ev.speaker}</span>
                        </span>
                      )}
                      {ev.recurring !== 'nenhuma' && (
                        <span className="flex items-center gap-1 text-[11px] text-zinc-400">
                          <Repeat className="w-3 h-3 text-amber-500" />
                          <span>Repete {ev.recurring}</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800 text-zinc-500 text-xs">
                Nenhum compromisso marcado para este dia selecionado.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SEMANAL VIEW */}
      {/* ========================================================================= */}
      {viewMode === 'semanal' && (
        <div className="space-y-4">
          <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-amber-400" />
              <span>Visão Semanal de Cultos e Atividades</span>
            </h3>

            <div className="space-y-3">
              {['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'].map((dayOfWeek, idx) => {
                const dayEvents = filteredEvents.filter(ev => {
                  const evDate = new Date(ev.date + 'T12:00:00');
                  return evDate.getDay() === idx;
                });

                return (
                  <div key={dayOfWeek} className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="sm:w-36 shrink-0">
                      <span className="text-sm font-bold text-amber-400">{dayOfWeek}</span>
                      <p className="text-[11px] text-zinc-500">{dayEvents.length} atividades</p>
                    </div>

                    <div className="flex-1 space-y-1.5">
                      {dayEvents.length > 0 ? (
                        dayEvents.map(ev => (
                          <div key={ev.id} className="p-2 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-mono text-amber-400 font-bold shrink-0">{ev.time}</span>
                              <span className="font-semibold text-white truncate">{ev.title}</span>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded ${typeLabels[ev.type]?.color} hidden sm:inline-block`}>
                                {typeLabels[ev.type]?.label}
                              </span>
                            </div>
                            <span className="text-zinc-400 text-[11px] truncate">{ev.location}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-zinc-600 italic">Livre para oração pessoal e famílias</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. DIÁRIA VIEW */}
      {/* ========================================================================= */}
      {viewMode === 'diaria' && (
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-3xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Cronograma Diário de Cultos</h3>
            <span className="text-xs text-zinc-400">Total de {filteredEvents.length} eventos registrados</span>
          </div>

          <div className="space-y-3">
            {filteredEvents.map(ev => (
              <div key={ev.id} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-400 text-sm">{ev.time}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${typeLabels[ev.type]?.color} ${typeLabels[ev.type]?.border}`}>
                      {typeLabels[ev.type]?.label}
                    </span>
                    <span className="text-xs text-zinc-400">({new Date(ev.date + 'T12:00:00').toLocaleDateString('pt-BR')})</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{ev.title}</h4>
                  <p className="text-xs text-zinc-300">{ev.description}</p>
                  <p className="text-xs text-zinc-400 flex items-center gap-2 pt-1">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    <span>{ev.location}</span>
                    {ev.speaker && <span>· Preletor: <strong className="text-zinc-200">{ev.speaker}</strong></span>}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleReminder(ev.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      ev.reminder 
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-400' 
                        : 'border-zinc-800 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>{ev.reminder ? 'Lembrete Ativo' : 'Lembrar-me'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR NOVO COMPROMISSO */}
      {/* ========================================================================= */}
      {isAddEventOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddEventOpen(false)} />
          <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-lg font-bold text-white font-brand">Cadastrar Compromisso na Agenda</h3>
              <button onClick={() => setIsAddEventOpen(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Título do Evento / Culto *</label>
                <input
                  type="text"
                  required
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Ex: Culto de Santa Ceia, Ensaio Geral, Vigília..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Tipo de Evento</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as EventType)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="culto">Culto Congregacional</option>
                    <option value="ensaio">Ensaio Ministerial</option>
                    <option value="reuniao">Reunião de Liderança</option>
                    <option value="evento_especial">Evento Especial / Congresso</option>
                    <option value="data_comemorativa">Data Comemorativa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Data *</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Horário Início *</label>
                  <input
                    type="time"
                    required
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Horário Término</label>
                  <input
                    type="time"
                    value={eventEndTime}
                    onChange={(e) => setEventEndTime(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Local</label>
                  <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Templo Principal, Salão Nobre..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Preletor / Dirigente</label>
                  <input
                    type="text"
                    value={eventSpeaker}
                    onChange={(e) => setEventSpeaker(e.target.value)}
                    placeholder="Ex: Pr. Marcos Bueno"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Descrição do Evento</label>
                <textarea
                  value={eventDesc}
                  onChange={(e) => setEventDesc(e.target.value)}
                  placeholder="Informações adicionais para a igreja..."
                  rows={2}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-800">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Repetição de Compromissos</label>
                  <select
                    value={eventRecurring}
                    onChange={(e) => setEventRecurring(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white"
                  >
                    <option value="nenhuma">Não se repete</option>
                    <option value="semanal">Toda semana</option>
                    <option value="mensal">Todo mês</option>
                  </select>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-zinc-300">
                    <input
                      type="checkbox"
                      checked={eventReminder}
                      onChange={(e) => setEventReminder(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 accent-amber-500"
                    />
                    <span>Ativar Lembrete Automático</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsAddEventOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
                >
                  Salvar Evento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
