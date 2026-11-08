import React, { useState } from 'react';
import { X, ShieldCheck, User, Users, Check, Lock, LogIn } from 'lucide-react';
import { UserProfile } from '../types/church';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
}) => {
  if (!isOpen) return null;

  const roles = [
    {
      id: 'admin',
      name: 'Pastor Marcos & Pra. Raquel',
      role: 'admin' as const,
      roleTitle: 'Pastor / Administrador Geral',
      email: 'pastor@ministerioamordedeus.com.br',
      phone: '(11) 98765-4321',
      desc: 'Acesso total: gerenciar todos os ministérios, cadastrar e excluir escalas, eventos e membros.'
    },
    {
      id: 'lider_louvor',
      name: 'Pr. Rafael Santos (Louvor)',
      role: 'lider' as const,
      roleTitle: 'Líder Ministerial',
      email: 'louvor@ministerioamordedeus.com.br',
      phone: '(11) 99123-4567',
      desc: 'Pode cadastrar novas escalas, adicionar integrantes ao ministério e gerenciar repertório.'
    },
    {
      id: 'membro_1',
      name: 'Lucas Mendes (Músico)',
      role: 'membro' as const,
      roleTitle: 'Membro Ativo',
      email: 'lucas.mendes@email.com',
      phone: '(11) 98111-2233',
      desc: 'Visualiza suas escalas, recebe lembretes, estuda a Bíblia e cria anotações pessoais.'
    },
    {
      id: 'visitante_1',
      name: 'Irmão Visitante',
      role: 'visitante' as const,
      roleTitle: 'Visitante / Novo Convertido',
      email: 'visitante@email.com',
      phone: '(11) 99999-0000',
      desc: 'Acesso livre para consulta de cultos, leitura bíblica e pedidos de oração.'
    }
  ];

  const handleSelectRole = (profile: typeof roles[0]) => {
    onUpdateUser({
      id: profile.id,
      name: profile.name,
      role: profile.role,
      email: profile.email,
      phone: profile.phone
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <LogIn className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-white font-brand">Acesso ao Aplicativo</h3>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Selecione um perfil de acesso para experimentar o aplicativo com as permissões correspondentes:
          </p>
        </div>

        <div className="space-y-2.5">
          {roles.map(r => {
            const isCurrent = currentUser.role === r.role && currentUser.name === r.name;
            return (
              <div
                key={r.id}
                onClick={() => handleSelectRole(r)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isCurrent 
                    ? 'bg-amber-500/10 border-amber-500 shadow-md ring-1 ring-amber-500/30' 
                    : 'bg-zinc-900/70 border-zinc-800 hover:bg-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm font-bold text-white">{r.name}</strong>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-amber-400 font-semibold">
                      {r.roleTitle}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{r.desc}</p>
                </div>

                <div className="pt-1">
                  {isCurrent && (
                    <div className="w-5 h-5 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 text-center text-xs text-zinc-500 border-t border-zinc-800">
          Igreja Ministério Amor de Deus · Gestão Ministerial Segura
        </div>
      </div>
    </div>
  );
};
