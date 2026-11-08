import React from 'react';
import { 
  X, 
  Users, 
  Calendar, 
  BookOpen, 
  FileText, 
  Heart, 
  Tv, 
  Share2, 
  DollarSign, 
  Phone, 
  MapPin, 
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { CHURCH_CONFIG } from '../data/initialData';
import { UserProfile } from '../types/church';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  currentUser: UserProfile;
  onOpenAuth: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  currentUser,
  onOpenAuth,
}) => {
  if (!isOpen) return null;

  const handleNav = (tab: string) => {
    onSelectTab(tab);
    onClose();
  };

  const menuItems = [
    { id: 'ministerios', label: '1. Departamentos e Ministérios', icon: Users, desc: 'Louvor, Gestos, Infantil, Mulheres, Mídia' },
    { id: 'agenda', label: '2. Agenda e Calendário', icon: Calendar, desc: 'Cultos, Ensaios, Reuniões e Lembretes' },
    { id: 'anotacoes', label: 'Caderno de Anotações', icon: FileText, desc: 'Pregações, reuniões, planejamento e notas' },
    { id: 'biblia', label: '3. Bíblia Sagrada Completa', icon: BookOpen, desc: '66 Livros, pesquisa, destaques e plano' },
    { id: 'oracao', label: 'Mural de Pedidos de Oração', icon: Heart, desc: 'Intercessão comunitária e pedidos' },
    { id: 'culto-online', label: 'Transmissão do Culto Ao Vivo', icon: Tv, desc: 'Assista as celebrações em tempo real' },
    { id: 'dizimos', label: 'Dízimos e Ofertas (PIX)', icon: DollarSign, desc: 'Chave PIX e contribuições seguras' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-sm bg-zinc-950 text-zinc-100 h-full flex flex-col shadow-2xl border-r border-zinc-800 z-10 animate-in slide-in-from-left duration-200">
        
        {/* Top Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <div>
            <span className="font-extrabold text-base text-amber-400 font-brand block">
              {CHURCH_CONFIG.name}
            </span>
            <span className="text-xs text-zinc-400">
              {CHURCH_CONFIG.tagline}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 my-3 bg-zinc-900/80 rounded-xl border border-zinc-800 flex items-center justify-between">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-amber-400/90 font-semibold block">
              {currentUser.role === 'admin' ? 'Pastor / Administrador' : currentUser.role === 'lider' ? 'Líder Ministerial' : currentUser.role === 'membro' ? 'Membro da Igreja' : 'Visitante'}
            </span>
            <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenAuth();
            }}
            className="text-xs text-amber-400 hover:underline px-2 py-1 font-medium"
          >
            Trocar
          </button>
        </div>

        {/* Menu Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors ${
                  isActive 
                    ? 'bg-amber-500/15 text-amber-400 font-semibold border border-amber-500/30' 
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-amber-500 text-black' : 'bg-zinc-800/80 text-zinc-300'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm truncate">{item.label}</p>
                  <p className="text-xs text-zinc-400 truncate font-normal">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
              </button>
            );
          })}

          <div className="pt-4 pb-2 px-2">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Redes Sociais & Contato
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 px-1">
            <a
              href={CHURCH_CONFIG.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-950/40 text-emerald-300 border border-emerald-800/40 hover:bg-emerald-900/40 text-xs font-medium"
            >
              <span>WhatsApp Pastoral</span>
            </a>
            <a
              href={CHURCH_CONFIG.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-lg bg-pink-950/40 text-pink-300 border border-pink-800/40 hover:bg-pink-900/40 text-xs font-medium"
            >
              <span>Instagram Oficial</span>
            </a>
            <a
              href={CHURCH_CONFIG.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-lg bg-red-950/40 text-red-300 border border-red-800/40 hover:bg-red-900/40 text-xs font-medium"
            >
              <span>YouTube Cultos</span>
            </a>
            <a
              href={CHURCH_CONFIG.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-lg bg-blue-950/40 text-blue-300 border border-blue-800/40 hover:bg-blue-900/40 text-xs font-medium"
            >
              <span>Facebook</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-800 text-xs text-zinc-400 space-y-1 bg-zinc-900/40">
          <p className="flex items-center gap-1.5 text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">{CHURCH_CONFIG.address}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{CHURCH_CONFIG.phone}</span>
          </p>
        </div>

      </div>
    </div>
  );
};
