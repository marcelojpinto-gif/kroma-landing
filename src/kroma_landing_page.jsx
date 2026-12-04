import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Sparkles,
  Tv,
  Smartphone,
  Crown,
  ShoppingBag,
  Search,
  Layers,
  ArrowRight,
  Check,
  Copy,
  Users,
  DollarSign,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Volume2,
  CheckCircle2,
  Zap,
  Globe,
  Film,
  Image as ImageIcon,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

// --- DADOS DOS CAPÍTULOS DA DEMO INTERATIVA ---
const DEMO_CHAPTERS = [
  { time: '00:00', sec: 0, label: 'Introdução & Conceito Visual' },
  { time: '04:15', sec: 255, label: 'Mesa Minimalista & Monitor OLED' },
  { time: '09:30', sec: 570, label: 'Iluminação Cinematográfica Oculta' },
  { time: '14:20', sec: 860, label: 'Teste Cego de Áudio (Do Clip)' }
];

// --- PERGUNTAS FREQUENTES (FAQ) ---
const FAQ_ITEMS = [
  {
    q: 'O Kroma vai substituir o YouTube ou o Instagram?',
    a: 'O Kroma nasce para acabar com a necessidade de dividir sua audiência entre dois aplicativos. Você publica fotos, carrosséis e cortes rápidos (Clips) no mesmo lugar onde hospeda seus vídeos longos em 4K, playlists e clube de membros — tudo conectado nativamente.'
  },
  {
    q: 'Como funciona a transição do Clip curto para o vídeo longo?',
    a: 'Ao publicar um vídeo completo no Kroma, você pode gerar ou vincular cortes verticais diretamente no seu feed. O espectador vê uma pílula nativa "▶ Assistir completo" com o minuto exato do corte. Com um toque, o app escurece para o Modo Cinema e continua o vídeo sem interrupções.'
  },
  {
    q: 'Quais são as formas de monetização desde o dia 1?',
    a: 'Os criadores contam com receita unificada em três frentes: divisão de receita por visualizações nos vídeos longos (AdSense nativo), assinaturas recorrentes no Clube Kroma (com selos e bastidores exclusivos) e vitrine de produtos integrada dentro do player.'
  },
  {
    q: 'Quando o aplicativo será liberado para o público?',
    a: 'Estamos liberando o acesso em ondas semanais para os primeiros criadores e espectadores inscritos na Lista de Espera VIP. Criadores fundadores selecionados nesta fase recebem 100% da receita do Clube e da Loja nos primeiros 6 meses.'
  }
];

export default function App() {
  // Estado da Demonstração Interativa ("Clip" vs "Modo Cinema Completo")
  const [demoMode, setDemoMode] = useState('clip'); // 'clip' | 'cinema'
  const [isDemoPlaying, setIsDemoPlaying] = useState(true);
  const [demoTimestamp, setDemoTimestamp] = useState(860); // 14:20 por padrão ao transicionar

  // Estado da Calculadora de Ganhos Estimados para Criadores
  const [monthlyViews, setMonthlyViews] = useState(150000); // 150k views/mês
  const [clubMembers, setClubMembers] = useState(320); // 320 membros pagantes
  const [monthlySales, setMonthlySales] = useState(45); // 45 vendas na loja/afiliados

  // Estado do Formulário de Lista de Espera (Waitlist)
  const [userRole, setUserRole] = useState('creator'); // 'creator' | 'viewer'
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [queuePosition, setQueuePosition] = useState(418);
  const [copiedLink, setCopiedLink] = useState(false);
  const [formError, setFormError] = useState('');

  // Estado do FAQ Accordion
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Simula progresso de tempo no player da demo
  useEffect(() => {
    if (!isDemoPlaying) return;
    const timer = setInterval(() => {
      setDemoTimestamp((prev) => (prev + 1 >= 1125 ? 860 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isDemoPlaying]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Cálculo estimado de receita mensal unificada (em R$)
  // RPM médio vídeo longo: R$ 14 por 1.000 views | Clube: R$ 19,90/mês (90% criador) | Loja: ticket médio R$ 65 (comissão média R$ 25)
  const estimatedAdRevenue = Math.round((monthlyViews / 1000) * 14);
  const estimatedClubRevenue = Math.round(clubMembers * 19.9 * 0.9);
  const estimatedShopRevenue = Math.round(monthlySales * 28);
  const totalEstimatedRevenue =
    estimatedAdRevenue + estimatedClubRevenue + estimatedShopRevenue;

  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setFormError('Por favor, insira um e-mail válido para garantir sua vaga.');
      return;
    }
    setFormError('');
    // Gera uma posição realista na fila VIP
    const randomPos = userRole === 'creator' ? Math.floor(120 + Math.random() * 180) : Math.floor(420 + Math.random() * 350);
    setQueuePosition(randomPos);
    setIsSubmitted(true);
  };

  const handleCopyReferral = () => {
    const cleanHandle = handle.replace('@', '').trim() || 'fundador';
    const referralUrl = `https://kroma.social/convite/${cleanHandle}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(referralUrl);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans selection:bg-indigo-600 selection:text-white">
      {/* ===================================================================== */}
      {/* NAVBAR FIXA                                                           */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/85 backdrop-blur-md border-b border-neutral-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo Kroma */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-indigo-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-rose-500 to-indigo-600 bg-clip-text text-transparent">
              Kroma
            </span>
          </a>

          {/* Links de Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-600">
            <button
              onClick={() => scrollToSection('demo-interativa')}
              className="hover:text-neutral-950 transition"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('diferenciais')}
              className="hover:text-neutral-950 transition"
            >
              Por que o Kroma?
            </button>
            <button
              onClick={() => scrollToSection('calculadora')}
              className="hover:text-neutral-950 transition"
            >
              Calculadora de Ganhos
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="hover:text-neutral-950 transition"
            >
              Dúvidas
            </button>
          </nav>

          {/* CTA Header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('waitlist')}
              className="px-4 sm:px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold shadow-sm transition active:scale-95 flex items-center gap-1.5"
            >
              <span>Entrar na Lista VIP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* HERO SECTION + DEMONSTRAÇÃO INTERATIVA AO VIVO ("O GANCHO")           */}
      {/* ===================================================================== */}
      <section id="demo-interativa" className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28">
        {/* Glows decorativos de fundo */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-gradient-to-r from-rose-500/15 via-fuchsia-500/10 to-indigo-600/15 blur-3xl rounded-full" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Coluna Esquerda: Proposta de Valor */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 shadow-xs text-xs font-bold text-neutral-700">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>Acesso Antecipado • Turma de Criadores Fundadores</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-neutral-950 leading-[1.08]">
                Do momento rápido à{' '}
                <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 bg-clip-text text-transparent">
                  história completa.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A primeira rede social que une a estética e o alcance instantâneo do{' '}
                <strong className="text-neutral-900">feed fotográfico</strong> com a profundidade,
                busca eterna e monetização dos{' '}
                <strong className="text-neutral-900">vídeos longos em 4K</strong>. Chega de
                pedir <em>“link na bio”</em>.
              </p>

              {/* Botões de Ação */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => scrollToSection('waitlist')}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-600 hover:to-indigo-700 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/20 transition active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Garantir Acesso Antecipado</span>
                </button>

                <button
                  onClick={() =>
                    setDemoMode((prev) => (prev === 'clip' ? 'cinema' : 'clip'))
                  }
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-200 font-bold text-sm transition flex items-center justify-center gap-2"
                >
                  {demoMode === 'clip' ? (
                    <>
                      <Tv className="w-4 h-4 text-indigo-600" />
                      <span>Testar Modo Cinema</span>
                    </>
                  ) : (
                    <>
                      <Smartphone className="w-4 h-4 text-rose-500" />
                      <span>Voltar ao Feed Social</span>
                    </>
                  )}
                </button>
              </div>

              {/* Prova Social Rápida */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-neutral-500 font-medium">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80"
                      alt=""
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
                      alt=""
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80"
                      alt=""
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                    />
                  </div>
                  <span>
                    <strong className="text-neutral-900">+1.420 criadores</strong> na fila VIP
                  </span>
                </div>
                <span className="hidden sm:inline text-neutral-300">•</span>
                <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> 0% taxa nos 6 primeiros meses
                </span>
              </div>
            </div>

            {/* Coluna Direita: SIMULADOR INTERATIVO AO VIVO */}
            <div className="lg:col-span-6 flex flex-col items-center">
              {/* Barra indicadora do estado atual da demo */}
              <div className="mb-3 flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200 shadow-xs">
                <span className="text-[11px] font-bold text-neutral-500">Demo Interativa:</span>
                <button
                  onClick={() => setDemoMode('clip')}
                  className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full transition ${
                    demoMode === 'clip'
                      ? 'bg-rose-500 text-white'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  1. Feed Social (Clip)
                </button>
                <ArrowRight className="w-3 h-3 text-neutral-400" />
                <button
                  onClick={() => setDemoMode('cinema')}
                  className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full transition ${
                    demoMode === 'cinema'
                      ? 'bg-indigo-600 text-white'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  2. Modo Cinema 4K
                </button>
              </div>

              {/* Card do Dispositivo que alterna entre Modo Claro (Feed) e Modo Escuro (Cinema) */}
              <div
                className={`w-full max-w-[440px] rounded-[32px] border-[5px] shadow-2xl overflow-hidden transition-all duration-500 ${
                  demoMode === 'cinema'
                    ? 'bg-[#0D0D0F] text-white border-neutral-800'
                    : 'bg-white text-neutral-900 border-neutral-900'
                }`}
              >
                {/* ESTADO 1: MODO FEED (CLIP VERTICAL COM GANCHO NATIVO) */}
                {demoMode === 'clip' && (
                  <div className="p-4 space-y-3">
                    {/* Cabeçalho do Post */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                          alt="Lucas Rocha"
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-extrabold">Lucas Rocha</span>
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                          </div>
                          <span className="text-[11px] text-neutral-500">
                            Estúdio São Paulo • há 20 min
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                        Clip • 0:42
                      </span>
                    </div>

                    {/* Mídia Vertical com o Botão "Assistir Completo" */}
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/4.3] bg-neutral-900 group">
                      <img
                        src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=85"
                        alt="Setup Minimalista"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white p-2 rounded-full">
                        <Volume2 className="w-4 h-4" />
                      </div>

                      <div className="absolute top-3 left-3 bg-white/90 text-neutral-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow">
                        👆 Clique na pílula abaixo para testar
                      </div>

                      {/* PÍLULA DO GANCHO NATIVO */}
                      <div className="absolute bottom-3.5 inset-x-3.5">
                        <button
                          onClick={() => {
                            setDemoTimestamp(860);
                            setIsDemoPlaying(true);
                            setDemoMode('cinema');
                          }}
                          className="w-full bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-600 hover:to-indigo-700 text-white py-3 px-4 rounded-2xl shadow-xl flex items-center justify-between transition-all active:scale-95 border border-white/25 animate-pulse hover:animate-none"
                        >
                          <div className="flex items-center gap-2.5 text-left min-w-0">
                            <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                            </span>
                            <div className="truncate">
                              <p className="text-xs font-extrabold">
                                ▶ Assistir completo (14:20)
                              </p>
                              <p className="text-[10px] text-white/85 truncate">
                                O Setup Minimalista Definitivo (2026)
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-700 leading-relaxed">
                      <strong className="text-neutral-900 mr-1.5">Lucas Rocha</strong>
                      O teste cego de microfones que surpreendeu todo mundo no estúdio! Toque
                      acima para continuar exatamente nesse segundo em 4K. 🎙️✨
                    </p>
                  </div>
                )}

                {/* ESTADO 2: MODO CINEMA (PLAYER 16:9 DARK AUTOMÁTICO) */}
                {demoMode === 'cinema' && (
                  <div className="flex flex-col">
                    {/* Top Bar Modo Cinema */}
                    <div className="px-4 py-2.5 bg-black/60 border-b border-white/10 flex items-center justify-between">
                      <button
                        onClick={() => setDemoMode('clip')}
                        className="text-[11px] font-bold text-neutral-300 hover:text-white flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full transition"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Voltar ao Clip
                      </button>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Modo Cinema Ativo
                      </span>
                    </div>

                    {/* Player 16:9 */}
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=85"
                        alt="Player 4K"
                        className="w-full h-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

                      <span className="absolute top-3 left-3 bg-black/75 border border-white/15 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded">
                        4K HDR • 60fps
                      </span>

                      <button
                        onClick={() => setIsDemoPlaying(!isDemoPlaying)}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/30 transition"
                      >
                        {isDemoPlaying ? (
                          <Pause className="w-5 h-5 text-white fill-white" />
                        ) : (
                          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                        )}
                      </button>

                      {/* Barra de Progresso */}
                      <div className="absolute bottom-2.5 inset-x-3">
                        <div className="flex justify-between text-[10px] font-mono text-neutral-300 mb-1">
                          <span className="text-rose-400 font-bold">
                            Continuando em {formatTime(demoTimestamp)}
                          </span>
                          <span>18:45</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${(demoTimestamp / 1125) * 100}%` }}
                            className="h-full bg-gradient-to-r from-rose-500 to-indigo-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Capítulos Clicáveis */}
                    <div className="p-3.5 space-y-3">
                      <div>
                        <h3 className="text-sm font-extrabold text-white leading-snug">
                          O Setup Minimalista Definitivo para Criadores (2026)
                        </h3>
                        <p className="text-[11px] text-neutral-400 mt-0.5">
                          Lucas Rocha • 148 mil visualizações • Loja & Clube integrados
                        </p>
                      </div>

                      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                        {DEMO_CHAPTERS.map((chap) => (
                          <button
                            key={chap.time}
                            onClick={() => setDemoTimestamp(chap.sec)}
                            className={`px-2.5 py-1.5 rounded-lg text-[10px] font-semibold shrink-0 border transition ${
                              demoTimestamp >= chap.sec && demoTimestamp < chap.sec + 260
                                ? 'bg-indigo-600/30 border-indigo-500 text-white'
                                : 'bg-white/5 border-white/10 text-neutral-400'
                            }`}
                          >
                            <span className="font-mono text-indigo-400 font-bold mr-1">
                              {chap.time}
                            </span>
                            {chap.label}
                          </button>
                        ))}
                      </div>

                      {/* Mini Card de Produto Integrado */}
                      <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img
                            src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=120&q=80"
                            alt="Microfone"
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-[11px] font-bold text-white">
                              Microfone Dinâmico Podcast Pro
                            </p>
                            <p className="text-[10px] text-emerald-400 font-bold">
                              R$ 1.290 • Destaque no 14:20
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold bg-white text-black px-2.5 py-1.5 rounded-lg">
                          Loja
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 2: DIFERENCIAIS (POR QUE O KROMA?)                              */}
      {/* ===================================================================== */}
      <section id="diferenciais" className="py-20 bg-white border-y border-neutral-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
              O Melhor dos Dois Mundos
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Por que dividir sua audiência se você pode unificar tudo?
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Redes tradicionais punem links externos e enterram seu conteúdo em 24 horas. O
              Kroma foi desenhado para construir comunidade e receita duradoura.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-neutral-200/80 hover:border-rose-300 transition space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-neutral-900">
                Funil Nativo Clip → 4K
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Cada corte curto no feed carrega um botão nativo que leva o espectador ao segundo
                exato do episódio completo, sem sair do app.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-neutral-200/80 hover:border-indigo-300 transition space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-neutral-900">
                Busca Inteligente & SEO
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Seus tutoriais, carrosséis e vídeos longos são indexados por tema e continuam
                gerando visualizações meses após a publicação.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-neutral-200/80 hover:border-amber-300 transition space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-neutral-900">
                Perfil Dual (Vitrine + Canal)
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Uma aba com a estética visual 3x3 para fotos e bastidores, ao lado de uma aba
                organizada por séries, temporadas e playlists.
              </p>
            </div>

            {/* Card 4 */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-neutral-200/80 hover:border-emerald-300 transition space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Crown className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-neutral-900">
                Monetização Tripla
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Ganhe simultaneamente com anúncios nos vídeos longos, assinaturas recorrentes no
                seu Clube e produtos marcados na tela.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 3: CALCULADORA INTERATIVA DE GANHOS PARA CRIADORES              */}
      {/* ===================================================================== */}
      <section id="calculadora" className="py-20 bg-[#FAFAFA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-rose-500">
              Simulador de Receita Unificada
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
              Quanto você faturaria no Kroma?
            </h2>
            <p className="text-sm text-neutral-600">
              Ajuste os controles abaixo para simular seu potencial mensal combinando visualizações,
              membros do Clube e vendas integradas.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-neutral-200 shadow-xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* Sliders (7 colunas) */}
            <div className="lg:col-span-7 space-y-7">
              {/* Slider 1: Views Mensais */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs sm:text-sm font-bold text-neutral-800 flex items-center gap-2">
                    <Tv className="w-4 h-4 text-indigo-600" />
                    Visualizações mensais em Vídeos Longos
                  </label>
                  <span className="text-sm font-extrabold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {monthlyViews.toLocaleString('pt-BR')} views
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={1000000}
                  step={10000}
                  value={monthlyViews}
                  onChange={(e) => setMonthlyViews(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-2 bg-neutral-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>10 mil</span>
                  <span>500 mil</span>
                  <span>1 milhão+</span>
                </div>
              </div>

              {/* Slider 2: Assinantes do Clube */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs sm:text-sm font-bold text-neutral-800 flex items-center gap-2">
                    <Crown className="w-4 h-4 text-rose-500" />
                    Assinantes no seu Clube (R$ 19,90/mês)
                  </label>
                  <span className="text-sm font-extrabold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                    {clubMembers.toLocaleString('pt-BR')} membros
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2500}
                  step={20}
                  value={clubMembers}
                  onChange={(e) => setClubMembers(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer h-2 bg-neutral-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>0 membros</span>
                  <span>1.250 membros</span>
                  <span>2.500 membros</span>
                </div>
              </div>

              {/* Slider 3: Vendas na Loja/Afiliados */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs sm:text-sm font-bold text-neutral-800 flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                    Vendas na Vitrine & Links de Afiliados / mês
                  </label>
                  <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    {monthlySales} pedidos
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={500}
                  step={5}
                  value={monthlySales}
                  onChange={(e) => setMonthlySales(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-neutral-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>0 vendas</span>
                  <span>250 vendas</span>
                  <span>500 vendas</span>
                </div>
              </div>
            </div>

            {/* Resultado Consolidado (5 colunas) */}
            <div className="lg:col-span-5 bg-neutral-950 text-white rounded-3xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-36 h-36 bg-indigo-600/30 blur-2xl rounded-full" />

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  Faturamento Mensal Estimado
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-white mt-1 flex items-baseline gap-1">
                  <span>R$ {totalEstimatedRevenue.toLocaleString('pt-BR')}</span>
                  <span className="text-xs font-medium text-neutral-400">/mês</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-white/10 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    AdSense Vídeos 4K
                  </span>
                  <span className="font-bold">
                    R$ {estimatedAdRevenue.toLocaleString('pt-BR')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    Assinaturas do Clube
                  </span>
                  <span className="font-bold">
                    R$ {estimatedClubRevenue.toLocaleString('pt-BR')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Loja & Afiliados
                  </span>
                  <span className="font-bold">
                    R$ {estimatedShopRevenue.toLocaleString('pt-BR')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setUserRole('creator');
                  scrollToSection('waitlist');
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-95 text-white font-extrabold text-xs transition flex items-center justify-center gap-1.5"
              >
                <TrendingUp className="w-4 h-4" />
                <span>Aplicar como Criador Fundador</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 4: LISTA DE ESPERA VIP (WAITLIST FUNCIONAL)                     */}
      {/* ===================================================================== */}
      <section id="waitlist" className="py-20 bg-white border-t border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] bg-gradient-to-br from-neutral-950 via-indigo-950 to-neutral-950 text-white p-8 sm:p-12 shadow-2xl border border-indigo-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/15 blur-3xl rounded-full pointer-events-none" />

            {!isSubmitted ? (
              <div className="relative z-10 space-y-6">
                <div className="text-center space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">
                    <Crown className="w-3.5 h-3.5" /> Convites Limitados • Lote 01
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Reserve seu @ antes do lançamento oficial
                  </h2>
                  <p className="text-sm text-neutral-300 max-w-lg mx-auto">
                    Entre na lista prioritária para testar o app em primeira mão e garantir seu
                    nome de usuário exclusivo no Kroma.
                  </p>
                </div>

                {/* Seletor de Perfil */}
                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                  <button
                    type="button"
                    onClick={() => setUserRole('creator')}
                    className={`p-3.5 rounded-2xl border text-left transition ${
                      userRole === 'creator'
                        ? 'bg-white text-neutral-950 border-white shadow-lg'
                        : 'bg-white/5 text-neutral-300 border-white/15 hover:bg-white/10'
                    }`}
                  >
                    <Film
                      className={`w-5 h-5 mb-1.5 ${
                        userRole === 'creator' ? 'text-rose-500' : 'text-neutral-400'
                      }`}
                    />
                    <p className="text-xs font-extrabold">Sou Criador(a)</p>
                    <p
                      className={`text-[10px] ${
                        userRole === 'creator' ? 'text-neutral-600' : 'text-neutral-400'
                      }`}
                    >
                      Quero publicar vídeos e monetizar
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUserRole('viewer')}
                    className={`p-3.5 rounded-2xl border text-left transition ${
                      userRole === 'viewer'
                        ? 'bg-white text-neutral-950 border-white shadow-lg'
                        : 'bg-white/5 text-neutral-300 border-white/15 hover:bg-white/10'
                    }`}
                  >
                    <Users
                      className={`w-5 h-5 mb-1.5 ${
                        userRole === 'viewer' ? 'text-indigo-600' : 'text-neutral-400'
                      }`}
                    />
                    <p className="text-xs font-extrabold">Sou Espectador(a)</p>
                    <p
                      className={`text-[10px] ${
                        userRole === 'viewer' ? 'text-neutral-600' : 'text-neutral-400'
                      }`}
                    >
                      Quero acompanhar meus canais favoritos
                    </p>
                  </button>
                </div>

                {/* Formulário */}
                <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto space-y-3">
                  <div>
                    <input
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="Seu @ desejado (ex: @lucasrocha)"
                      className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-rose-400"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Seu melhor e-mail para receber o convite"
                      className="w-full bg-white/10 border border-white/15 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-indigo-400"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-rose-400 font-semibold text-center">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-600 hover:to-indigo-700 text-white font-extrabold text-sm shadow-xl transition active:scale-[0.98]"
                  >
                    {userRole === 'creator'
                      ? 'Solicitar Convite de Criador Fundador'
                      : 'Entrar na Lista de Espera VIP'}
                  </button>
                </form>

                <p className="text-[11px] text-center text-neutral-400">
                  Sem spam. Avisaremos assim que seu acesso for liberado.
                </p>
              </div>
            ) : (
              /* ESTADO DE CONFIRMAÇÃO DA WAITLIST */
              <div className="relative z-10 text-center space-y-6 py-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                    Vaga Garantida com Sucesso!
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">
                    Você está na posição #{queuePosition} da fila VIP
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
                    Enviamos a confirmação para <strong className="text-white">{email}</strong>
                    {handle ? (
                      <>
                        {' '}
                        com a pré-reserva de <strong className="text-rose-400">{handle}</strong>
                      </>
                    ) : null}
                    . Quer furar a fila e liberar seu acesso ainda esta semana?
                  </p>
                </div>

                {/* Box de Indicação Viral */}
                <div className="max-w-md mx-auto bg-white/10 border border-white/15 rounded-2xl p-4 space-y-3">
                  <p className="text-xs font-bold text-neutral-200">
                    Compartilhe seu link exclusivo (cada amigo sobe +50 posições):
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`https://kroma.social/convite/${
                        handle.replace('@', '').trim() || 'fundador'
                      }`}
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 font-mono"
                    />
                    <button
                      onClick={handleCopyReferral}
                      className="px-4 py-2 rounded-xl bg-white text-neutral-950 font-extrabold text-xs flex items-center gap-1.5 hover:bg-neutral-200 transition shrink-0"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail('');
                  }}
                  className="text-xs text-neutral-400 hover:text-white underline"
                >
                  Cadastrar outro e-mail
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SEÇÃO 5: FAQ RÁPIDO                                                   */}
      {/* ===================================================================== */}
      <section id="faq" className="py-16 bg-[#FAFAFA] border-t border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-neutral-950 mb-8">
            Perguntas Frequentes
          </h2>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-neutral-200/90 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-neutral-900 hover:bg-neutral-50 transition"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-indigo-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* RODAPÉ                                                                */}
      {/* ===================================================================== */}
      <footer className="bg-white border-t border-neutral-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center">
              <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
            </div>
            <span className="text-lg font-extrabold text-neutral-900">Kroma</span>
            <span className="text-xs text-neutral-400 ml-2">
              • Do momento rápido à história completa.
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-neutral-500">
            <button onClick={() => scrollToSection('demo-interativa')} className="hover:text-neutral-900">
              Produto
            </button>
            <button onClick={() => scrollToSection('calculadora')} className="hover:text-neutral-900">
              Criadores
            </button>
            <button onClick={() => scrollToSection('waitlist')} className="hover:text-neutral-900">
              Lista VIP
            </button>
          </div>

          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Kroma Social. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
