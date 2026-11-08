import React, { useState } from 'react';
import { 
  Heart, 
  Share2, 
  DollarSign, 
  Tv, 
  MapPin, 
  Phone, 
  Mail, 
  Check, 
  Copy, 
  Plus, 
  ExternalLink, 
  MessageCircle, 
  Radio, 
  Users,
  Clock,
  Sparkles,
  HeartHandshake
} from 'lucide-react';
import { CHURCH_CONFIG, INITIAL_PRAYERS } from '../data/initialData';
import { PrayerRequest, UserProfile } from '../types/church';

interface ChurchMoreViewProps {
  currentUser: UserProfile;
}

export const ChurchMoreView: React.FC<ChurchMoreViewProps> = ({ currentUser }) => {
  const [prayers, setPrayers] = useState<PrayerRequest[]>(() => {
    try {
      const saved = localStorage.getItem('mad_prayers');
      return saved ? JSON.parse(saved) : INITIAL_PRAYERS;
    } catch {
      return INITIAL_PRAYERS;
    }
  });

  const [copiedPix, setCopiedPix] = useState(false);
  const [isAddPrayerOpen, setIsAddPrayerOpen] = useState(false);
  const [prayerText, setPrayerText] = useState('');
  const [prayerAuthor, setPrayerAuthor] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [prayerCategory, setPrayerCategory] = useState<'saude' | 'familia' | 'espiritual' | 'financeiro' | 'agradecimento'>('saude');
  const [isLiveActive, setIsLiveActive] = useState(true);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(CHURCH_CONFIG.pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handlePrayForRequest = (id: string) => {
    const updated = prayers.map(p => {
      if (p.id !== id) return p;
      const willPray = !p.prayedByMe;
      return {
        ...p,
        prayedByMe: willPray,
        prayersCount: willPray ? p.prayersCount + 1 : p.prayersCount - 1
      };
    });
    setPrayers(updated);
    localStorage.setItem('mad_prayers', JSON.stringify(updated));
  };

  const handleAddPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerText.trim()) return;

    const newPrayer: PrayerRequest = {
      id: `pr_${Date.now()}`,
      authorName: isAnonymous ? 'Anônimo' : (prayerAuthor.trim() || currentUser.name),
      isAnonymous,
      request: prayerText.trim(),
      date: new Date().toISOString().split('T')[0],
      prayersCount: 1,
      prayedByMe: true,
      category: prayerCategory
    };

    const updated = [newPrayer, ...prayers];
    setPrayers(updated);
    localStorage.setItem('mad_prayers', JSON.stringify(updated));
    setIsAddPrayerOpen(false);
    setPrayerText('');
    setPrayerAuthor('');
    setIsAnonymous(false);
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Top Banner */}
      <div className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>COMUNHÃO & REINO</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-brand">
              Igreja, Mídias & Contribuições
            </h1>
            <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              Redes sociais oficiais, transmissão de cultos ao vivo, mural de orações interativo e dízimos e ofertas com chave PIX.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. TRANSMISSÃO AO VIVO DO CULTO */}
      {/* ========================================================================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-red-500 animate-pulse" />
            <h2 className="text-lg font-bold text-white font-brand">Transmissão do Culto Ao Vivo</h2>
          </div>
          <span className="text-xs bg-red-950 text-red-400 border border-red-800 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
            Ao Vivo
          </span>
        </div>

        {/* Video Player Mockup / Live Stream Frame */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-800 flex items-center justify-center group">
          <img
            src="/src/assets/images/media_ministry_1794094435128.jpg"
            alt="Transmissão ao vivo"
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
            <div className="w-16 h-16 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform cursor-pointer">
              <Tv className="w-8 h-8" />
            </div>
            <p className="text-white font-bold text-base sm:text-lg mt-3 drop-shadow">
              Culto da Família & Celebração
            </p>
            <p className="text-xs text-zinc-300 drop-shadow">
              Conecte-se para louvar e ouvir a Palavra de Deus em tempo real
            </p>
            <a
              href={CHURCH_CONFIG.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="mt-4 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-lg"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Abrir no YouTube ao Vivo</span>
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. DÍZIMOS E OFERTAS (PIX) */}
      {/* ========================================================================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase">CONTRIBUIÇÃO BÍBLICA</span>
            <h2 className="text-xl font-bold text-white font-brand">Dízimos e Ofertas</h2>
          </div>
          <span className="text-xs text-zinc-400">2 Coríntios 9:7</span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">
          "Cada um dê conforme determinou em seu coração, não com tristeza ou por obrigação, pois Deus ama a quem dá com alegria."
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* QR Code */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <div className="w-32 h-32 bg-white p-2 rounded-xl border border-zinc-700 flex items-center justify-center">
              <img
                src={CHURCH_CONFIG.pixQrCodeUrl}
                alt="QR Code PIX"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-[11px] text-zinc-400 mt-2 font-medium">
              Aponte a câmera do seu banco
            </span>
          </div>

          {/* Key Copy Information */}
          <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between space-y-3">
            <div>
              <span className="text-[11px] text-amber-400 uppercase font-semibold">Chave PIX Oficial (E-mail)</span>
              <div className="mt-1 flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-3">
                <span className="font-mono text-xs sm:text-sm text-white select-all break-all">
                  {CHURCH_CONFIG.pixKey}
                </span>
                <button
                  onClick={handleCopyPix}
                  className="ml-2 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedPix ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPix ? 'Copiado!' : 'Copiar Chave'}</span>
                </button>
              </div>
            </div>

            <div className="text-xs text-zinc-400 space-y-0.5 border-t border-zinc-800/80 pt-3">
              <p>Favorecido: <strong className="text-zinc-200">{CHURCH_CONFIG.pixRecipient}</strong></p>
              <p>Instituição: <strong className="text-zinc-200">Banco do Brasil S.A.</strong></p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. REDES SOCIAIS OFICIAIS */}
      {/* ========================================================================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-white font-brand">Redes Sociais Oficiais da Igreja</h2>
        <p className="text-xs text-zinc-400">Acompanhe nossos conteúdos, avisos diários, fotos e mensagens inspiradoras:</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <a
            href={CHURCH_CONFIG.socials.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 hover:bg-emerald-900/40 text-emerald-300 transition-all flex flex-col items-center text-center space-y-1.5 group"
          >
            <MessageCircle className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white">WhatsApp</span>
            <span className="text-[10px] text-zinc-400">Falar com a Secretaria</span>
          </a>

          <a
            href={CHURCH_CONFIG.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-2xl bg-pink-950/40 border border-pink-800/60 hover:bg-pink-900/40 text-pink-300 transition-all flex flex-col items-center text-center space-y-1.5 group"
          >
            <Share2 className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white">Instagram</span>
            <span className="text-[10px] text-zinc-400">@ministerioamordedeus</span>
          </a>

          <a
            href={CHURCH_CONFIG.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-2xl bg-red-950/40 border border-red-800/60 hover:bg-red-900/40 text-red-300 transition-all flex flex-col items-center text-center space-y-1.5 group"
          >
            <Tv className="w-6 h-6 text-red-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white">YouTube</span>
            <span className="text-[10px] text-zinc-400">Cultos e Mensagens</span>
          </a>

          <a
            href={CHURCH_CONFIG.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/60 hover:bg-purple-900/40 text-purple-300 transition-all flex flex-col items-center text-center space-y-1.5 group"
          >
            <Sparkles className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-white">TikTok</span>
            <span className="text-[10px] text-zinc-400">Vídeos curtos e cortes</span>
          </a>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. MURAL DE PEDIDOS DE ORAÇÃO */}
      {/* ========================================================================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white font-brand flex items-center gap-2">
              <Heart className="w-5 h-5 text-amber-500" />
              <span>Mural de Pedidos de Oração</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">Clamando uns pelos outros em amor fraterno</p>
          </div>

          <button
            onClick={() => setIsAddPrayerOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Pedir Oração</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {prayers.map(p => (
            <div key={p.id} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{p.authorName}</span>
                  <span className="text-zinc-500 text-[11px]">{new Date(p.date + 'T12:00:00').toLocaleDateString('pt-BR')}</span>
                </div>
                <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                  "{p.request}"
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">
                  {p.prayersCount} irmãos orando
                </span>

                <button
                  onClick={() => handlePrayForRequest(p.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    p.prayedByMe 
                      ? 'bg-amber-500 text-zinc-950 font-bold' 
                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${p.prayedByMe ? 'fill-zinc-950' : ''}`} />
                  <span>{p.prayedByMe ? 'Você está orando' : 'Orar por isto'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. LOCALIZAÇÃO E HORÁRIOS */}
      {/* ========================================================================= */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-white font-brand">Onde Estamos e Horários de Culto</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2 p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
            <span className="font-bold text-amber-400 block text-sm">Endereço do Templo</span>
            <p className="text-zinc-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>{CHURCH_CONFIG.address}</span>
            </p>
            <p className="text-zinc-400 flex items-center gap-2 pt-1">
              <Phone className="w-4 h-4 text-zinc-500" />
              <span>{CHURCH_CONFIG.phone}</span>
            </p>
            <p className="text-zinc-400 flex items-center gap-2">
              <Mail className="w-4 h-4 text-zinc-500" />
              <span>{CHURCH_CONFIG.email}</span>
            </p>
          </div>

          <div className="space-y-2 p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
            <span className="font-bold text-amber-400 block text-sm">Grade Semanal de Cultos</span>
            <ul className="space-y-1 text-zinc-300">
              {CHURCH_CONFIG.scheduleSummary.map((item, idx) => (
                <li key={idx} className="flex justify-between border-b border-zinc-800/60 pb-1">
                  <span className="font-medium text-amber-300/90">{item.day}</span>
                  <span className="text-right text-zinc-400">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: ADICIONAR PEDIDO DE ORAÇÃO */}
      {/* ========================================================================= */}
      {isAddPrayerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsAddPrayerOpen(false)} />
          <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-10 space-y-4">
            <h3 className="text-base font-bold text-white">Enviar Pedido de Oração</h3>
            
            <form onSubmit={handleAddPrayer} className="space-y-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Seu Nome (opcional)</label>
                <input
                  type="text"
                  disabled={isAnonymous}
                  value={isAnonymous ? 'Anônimo' : prayerAuthor}
                  onChange={(e) => setPrayerAuthor(e.target.value)}
                  placeholder={currentUser.name}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white disabled:opacity-50"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-500 accent-amber-500"
                  />
                  <span>Manter pedido em sigilo anônimo</span>
                </label>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Categoria do Pedido</label>
                <select
                  value={prayerCategory}
                  onChange={(e) => setPrayerCategory(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="saude">Saúde & Cura</option>
                  <option value="familia">Família & Casamento</option>
                  <option value="espiritual">Vida Espiritual</option>
                  <option value="financeiro">Trabalho & Finanças</option>
                  <option value="agradecimento">Ação de Graças / Testemunho</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Escreva seu pedido</label>
                <textarea
                  required
                  rows={4}
                  value={prayerText}
                  onChange={(e) => setPrayerText(e.target.value)}
                  placeholder="Conte o motivo de oração para a igreja interceder com você..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddPrayerOpen(false)}
                  className="px-3 py-1.5 text-xs text-zinc-400"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs"
                >
                  Publicar Pedido
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
