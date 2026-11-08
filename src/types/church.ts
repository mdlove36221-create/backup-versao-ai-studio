export type MinistryCategory = 
  | 'louvor'
  | 'gestos'
  | 'infantil'
  | 'mulheres'
  | 'midia'
  | 'jovens'
  | 'homens'
  | 'diaconia'
  | 'outro';

export interface MinistryMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email?: string;
  status: 'ativo' | 'em_treinamento' | 'licenca';
  joinedDate?: string;
}

export interface MinistryScale {
  id: string;
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  worshipLeader?: string;
  musicians?: string[];
  singers?: string[];
  dancers?: string[];
  teachers?: string[];
  mediaTeam?: { role: string; person: string }[];
  generalMembers?: string[];
  notes?: string;
}

export interface RepertoireSong {
  id: string;
  title: string;
  artist: string;
  tone: string;
  bpm?: number;
  lyricsPreview?: string;
  fullLyrics?: string;
  chordsSnippet?: string;
  link?: string;
}

export interface KidsClass {
  id: string;
  name: string;
  ageRange: string;
  teacher: string;
  room: string;
  studentsCount: number;
  children: {
    id: string;
    name: string;
    age: number;
    guardianName: string;
    guardianPhone: string;
    checkedIn: boolean;
    allergies?: string;
    badgeCode: string;
  }[];
}

export interface Ministry {
  id: string;
  name: string;
  category: MinistryCategory;
  description: string;
  details: string;
  imageUrl: string;
  leaderName: string;
  leaderPhone: string;
  leaderRole: string;
  rehearsals: string;
  members: MinistryMember[];
  scales: MinistryScale[];
  repertoire?: RepertoireSong[];
  kidsClasses?: KidsClass[];
  recentNotice?: string;
}

export type EventType = 
  | 'culto'
  | 'ensaio'
  | 'reuniao'
  | 'evento_especial'
  | 'data_comemorativa';

export interface CalendarEvent {
  id: string;
  title: string;
  type: EventType;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  endTime?: string;
  location: string;
  description: string;
  ministryId?: string;
  recurring: 'nenhuma' | 'semanal' | 'mensal';
  reminder: boolean;
  speaker?: string;
}

export type NoteCategory = 
  | 'pregacao'
  | 'reuniao'
  | 'planejamento'
  | 'particular'
  | 'geral';

export interface Note {
  id: string;
  title: string;
  category: NoteCategory;
  date: string;
  content: string;
  preacherOrSpeaker?: string;
  scriptureRef?: string;
  isPrivate?: boolean;
  tags: string[];
  updatedAt: string;
}

export interface BibleBook {
  id: string;
  name: string;
  abbr: string;
  testament: 'AT' | 'NT';
  chaptersCount: number;
  group: 
    | 'Pentateuco'
    | 'Livros Históricos'
    | 'Livros Poéticos'
    | 'Profetas Maiores'
    | 'Profetas Menores'
    | 'Evangelhos'
    | 'Histórico NT'
    | 'Cartas Paulinas'
    | 'Cartas Gerais'
    | 'Profecia';
}

export interface BibleVerse {
  bookId: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface VerseHighlight {
  id: string;
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  color: 'yellow' | 'green' | 'blue' | 'orange' | 'pink';
  note?: string;
  createdAt: string;
}

export interface ReadingPlanDay {
  day: number;
  title: string;
  readings: string[]; // e.g. ["Gênesis 1", "Salmos 1", "Mateus 1"]
  completed: boolean;
}

export interface PrayerRequest {
  id: string;
  authorName: string;
  isAnonymous: boolean;
  request: string;
  date: string;
  prayersCount: number;
  prayedByMe: boolean;
  category: 'saude' | 'familia' | 'espiritual' | 'financeiro' | 'agradecimento';
}

export interface UserProfile {
  id: string;
  name: string;
  role: 'admin' | 'lider' | 'membro' | 'visitante';
  email: string;
  phone: string;
  ministryId?: string;
}
