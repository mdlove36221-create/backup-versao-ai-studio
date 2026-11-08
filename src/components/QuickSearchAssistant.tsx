import React, { useState } from 'react';
import { Sparkles, Send, Mic, X, MessageSquare, BookOpen, Clock, Heart, DollarSign } from 'lucide-react';
import { CHURCH_CONFIG } from '../data/initialData';

interface QuickSearchAssistantProps {
  onNavigateTab: (tab: string) => void;
}

export const QuickSearchAssistant: React.FC<QuickSearchAssistantProps> = ({ onNavigateTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [conversation, setConversation] = useState<Array<{ sender: 'user' | 'assistant'; text: string; actionTab?: string }>>([
    {
      sender: 'assistant',
      text: 'Olá! Sou o Assistente Oficial do Ministério Amor de Deus. Pergunte-me sobre os horários dos cultos, líderes dos ministérios, versículos bíblicos ou como contribuir com dízimos e ofertas.'
    }
  ]);

  const handleAsk = (queryText?: string) => {
    const q = (queryText || inputMessage).trim();
    if (!q) return;

    const lower = q.toLowerCase();
    let reply = 'Estou aqui para ajudar com qualquer informação sobre a nossa igreja ou estudos da Palavra de Deus.';
    let actionTab: string | undefined = undefined;

    if (lower.includes('culto') || lower.includes('horário') || lower.includes('agenda') || lower.includes('quando')) {
      reply = `Nossos cultos acontecem:\n• Domingos: EBD às 09h00 e Culto da Família às 19h00\n• Terças: Culto de Ensino às 19h30\n• Quintas: Clamor e Milagres às 19h30.\nConsulte a aba de Agenda para ver ensaios e reuniões!`;
      actionTab = 'agenda';
    } else if (lower.includes('louvor') || lower.includes('música') || lower.includes('ensaio do louvor')) {
      reply = `O Ministério de Louvor é liderado pelo Pr. Rafael Santos e Débora Lins. Os ensaios acontecem aos sábados às 16h30 e terças às 18h30. Você pode ver as escalas e repertório na aba Ministérios.`;
      actionTab = 'ministerios';
    } else if (lower.includes('infantil') || lower.includes('criança') || lower.includes('check-in')) {
      reply = `O Ministério Infantil atende crianças de 2 a 12 anos divididas nas turmas Cordeirinhos, Soldadinhos e Vencedores, com controle seguro de crachás e professoras capacitadas.`;
      actionTab = 'ministerios';
    } else if (lower.includes('gestos') || lower.includes('dança') || lower.includes('coreografia')) {
      reply = `O Ministério de Gestos é liderado por Camila Fernandes, com ensaios aos sábados às 14h30 e domingos às 17h00.`;
      actionTab = 'ministerios';
    } else if (lower.includes('pix') || lower.includes('dízimo') || lower.includes('oferta') || lower.includes('contribuir')) {
      reply = `Nossa chave PIX oficial é: ${CHURCH_CONFIG.pixKey} (em nome do Ministério Amor de Deus). Que o Senhor prospere grandemente sua semente!`;
      actionTab = 'igreja';
    } else if (lower.includes('bíblia') || lower.includes('versículo') || lower.includes('joão 3:16') || lower.includes('salmo')) {
      reply = `Você pode ler os 66 livros da Bíblia Sagrada completa com marcadores coloridos, pesquisa por referências e plano diário de leitura na aba Bíblia.`;
      actionTab = 'biblia';
    } else if (lower.includes('oração') || lower.includes('oracao') || lower.includes('pedido')) {
      reply = `Temos um Mural de Oração ativo onde os irmãos intercedem uns pelos outros diariamente. Você pode registrar seu pedido com sigilo anônimo se preferir.`;
      actionTab = 'igreja';
    } else if (lower.includes('endereço') || lower.includes('onde fica') || lower.includes('local')) {
      reply = `Nosso templo fica na ${CHURCH_CONFIG.address}. Será uma imensa alegria receber você e sua família!`;
      actionTab = 'igreja';
    }

    setConversation(prev => [
      ...prev,
      { sender: 'user', text: q },
      { sender: 'assistant', text: reply, actionTab }
    ]);

    setInputMessage('');
    if (!isOpen) setIsOpen(true);
  };

  return (
    <>
      {/* Bottom Sticky Prompt Bar matching Screenshot 193556 & 193601 */}
      <div className="fixed bottom-16 left-0 right-0 z-30 px-3 sm:px-4 pointer-events-none">
        <div className="max-w-2xl mx-auto pointer-events-auto">
          <div className="bg-[#121318]/95 dark:bg-[#0e0f14]/95 border border-zinc-700/80 rounded-full px-4 py-2 flex items-center gap-2 shadow-2xl backdrop-blur-md">
            <button
              onClick={() => setIsOpen(true)}
              className="text-zinc-400 hover:text-white p-1"
              title="Abrir Assistente"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
            </button>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAsk();
              }}
              placeholder="Pergunte ao Ministério Amor de Deus..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
            />

            <button
              onClick={() => handleAsk("Qual o horário dos cultos de domingo?")}
              className="hidden sm:inline-flex text-[11px] text-zinc-400 hover:text-amber-400 px-2 py-0.5 rounded-full bg-zinc-800/60"
            >
              Cultos
            </button>

            <button
              onClick={() => handleAsk()}
              className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 flex items-center justify-center transition-transform active:scale-90"
              title="Enviar"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* Assistant Modal / Chat Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-5 shadow-2xl z-10 flex flex-col h-[600px] max-h-[90vh]">
            
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-brand">Assistente Amor de Deus</h3>
                  <span className="text-[10px] text-zinc-400">Guia de cultos, ministérios e Bíblia</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-2 space-y-3">
              {conversation.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-zinc-950 font-medium rounded-tr-xs'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-xs'
                    }`}
                  >
                    {msg.text}

                    {msg.actionTab && (
                      <button
                        onClick={() => {
                          onNavigateTab(msg.actionTab!);
                          setIsOpen(false);
                        }}
                        className="mt-2.5 block px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[11px] font-bold"
                      >
                        Abrir esta área no aplicativo →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggested prompts */}
            <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] border-t border-zinc-800">
              <button
                onClick={() => handleAsk("Quais os horários dos cultos?")}
                className="px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
              >
                Horários dos cultos
              </button>
              <button
                onClick={() => handleAsk("Como funciona o Ministério Infantil?")}
                className="px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
              >
                Ministério Infantil
              </button>
              <button
                onClick={() => handleAsk("Qual a chave PIX da igreja?")}
                className="px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
              >
                Chave PIX
              </button>
              <button
                onClick={() => handleAsk("Onde fica João 3:16?")}
                className="px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
              >
                João 3:16
              </button>
            </div>

            {/* Input inside Modal */}
            <div className="pt-3 flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAsk();
                }}
                placeholder="Digite sua dúvida..."
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={() => handleAsk()}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs"
              >
                Enviar
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
