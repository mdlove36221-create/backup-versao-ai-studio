import React from 'react';
import { Menu, Sun, Moon, User, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types/church';

interface HeaderProps {
  onOpenDrawer: () => void;
  onOpenAuth: () => void;
  currentUser: UserProfile;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenDrawer,
  onOpenAuth,
  currentUser,
  darkMode,
  onToggleDarkMode,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#0c0d10]/95 dark:bg-[#090a0d]/95 backdrop-blur-md border-b border-zinc-800/80 text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        
        {/* Left: Hamburger Menu and Brand info */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onOpenDrawer}
            className="w-11 h-11 rounded-full bg-zinc-800/90 hover:bg-zinc-700/90 active:scale-95 flex items-center justify-center text-zinc-200 transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            aria-label="Abrir menu principal"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-amber-400 font-brand truncate">
                MINISTÉRIO AMOR DE DEUS
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-zinc-400 tracking-wide truncate">
              Aplicativo oficial da igreja
            </p>
          </div>
        </div>

        {/* Center: Brand identity color swatches from screenshot */}
        <div className="hidden lg:flex flex-col items-center justify-center shrink-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-6 h-3 rounded-sm bg-[#DC2626]" title="Vermelho" />
            <span className="w-6 h-3 rounded-sm bg-black border border-zinc-700" title="Preto" />
            <span className="w-6 h-3 rounded-sm bg-[#F59E0B]" title="Amarelo" />
            <span className="w-6 h-3 rounded-sm bg-[#EA580C]" title="Laranja" />
          </div>
          <span className="text-[10px] text-zinc-400 font-medium tracking-wider uppercase">
            Vermelho • Preto • Amarelo • Laranja
          </span>
        </div>

        {/* Right: Theme Toggle + "Entrar" Action Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onToggleDarkMode}
            className="w-10 h-10 rounded-full bg-zinc-800/80 hover:bg-zinc-700 active:scale-95 flex items-center justify-center text-zinc-300 transition-colors"
            title={darkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
            aria-label="Alternar tema"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-300" />}
          </button>

          <button
            onClick={onOpenAuth}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-900 bg-white hover:bg-amber-100 rounded-full shadow-sm active:scale-95 transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            {currentUser.role === 'admin' ? (
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            ) : (
              <User className="w-3.5 h-3.5 text-zinc-700" />
            )}
            <span>{currentUser.role === 'visitante' ? 'Entrar' : currentUser.name.split(' ')[0]}</span>
          </button>
        </div>

      </div>

      {/* Mobile color identity stripe */}
      <div className="lg:hidden flex items-center justify-center py-1 bg-zinc-950/80 border-t border-zinc-800/40 text-[10px] text-zinc-400 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2 rounded-xs bg-[#DC2626]" />
          <span className="w-3 h-2 rounded-xs bg-black border border-zinc-700" />
          <span className="w-3 h-2 rounded-xs bg-[#F59E0B]" />
          <span className="w-3 h-2 rounded-xs bg-[#EA580C]" />
        </div>
        <span className="tracking-wide">Vermelho • Preto • Amarelo • Laranja</span>
      </div>
    </header>
  );
};
