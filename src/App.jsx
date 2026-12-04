import React, { useState } from 'react';
import {
  Play,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Users,
  DollarSign,
  Film,
  Grid,
  Crown,
  ShoppingBag,
  Share2,
  Copy,
  Check,
  Zap,
  Layers,
  Loader2,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [demoMode, setDemoMode] = useState('clip'); // 'clip' | 'cinema'
  const [role, setRole] = useState('creator'); // 'creator' | 'viewer'
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [copied, setCopied] = useState(false);

  // Calculadora de criador
  const [monthlyViews, setMonthlyViews] = useState(150000);
  const [clubMembers, setClubMembers] = useState(120);

  const estimatedAdSense = Math.round((monthlyViews / 1000) * 14);
  const estimatedClub = Math.round(clubMembers * 19.9 * 0.9);
  const estimatedShop = Math.round((monthlyViews / 1000) * 8.5);
  const totalEstimated = estimatedAdSense + estimatedClub + estimatedShop;

  const handleJoinWaitlist = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xgaywozl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          email,
          perfil: role === 'creator' ? 'Criador de Conteúdo' : 'Espectador / Fã',
          arroba_desejada: handle || 'Não informado',
          origem: 'Kroma Landing Page'
        })
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const copyReferral = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-rose-500 selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/85 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center shadow-sm">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-rose-500 to-indigo-600 bg-clip-text text-transparent">
              kroma
            </span>
            <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
              Beta Privado 2026
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#como-funciona"
              className="hidden md:inline text-sm font-medium text-zinc-600 hover:text-zinc-900 transition"
            >
              Como funciona
            </a>
            <a
              href="#calculadora"
              className="hidden md:inline text-sm font-medium text-zinc-600 hover:text-zinc-900 transition"
            >
              Monetização
            </a>
            <a
              href="#waitlist"
              className="text-sm font-semibold px-4 py-2 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition shadow-sm"
            >
              Garantir acesso
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-zinc-200 shadow-xs text-xs font-semibold text-zinc-700">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              O fim do "link na bio" para ver o vídeo completo
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.08]">
              A agilidade do feed.{' '}
              <span className="bg-gradient-to-r from-rose-500 to-indigo-600 bg-clip-text text-transparent">
                A profundidade do vídeo longo.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
              O <strong>Kroma</strong> une a descoberta instantânea de fotos e cortes verticais com um player 4K imersivo, comunidade por assinatura e loja integrada — tudo em um único lugar.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:opacity-95 transition"
              >
                Entrar na Lista de Espera VIP
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setDemoMode(demoMode === 'clip' ? 'cinema' : 'clip')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white border border-zinc-200 text-zinc-800 font-semibold text-sm hover:bg-zinc-50 transition"
              >
                <Zap className="w-4 h-4 text-indigo-600" />
                {demoMode === 'clip' ? 'Testar transição Modo Cinema' : 'Voltar ao Feed Rápido'}
              </button>
            </div>

            <div className="pt-2 flex items-center gap-4 text-xs text-zinc-500">
              <div className="flex -space-x-2">
                {['bg-rose-500', 'bg-indigo-600', 'bg-amber-500', 'bg-emerald-500'].map((c, idx) => (
                  <div
                    key={idx}
                    className={`w-7 h-7 rounded-full ${c} border-2 border-[#FAFAFA] flex items-center justify-center text-[10px] font-bold text-white`}
                  >
                    {['LR', 'CM', 'AT', 'JP'][idx]}
                  </div>
                ))}
              </div>
              <span>
                <strong className="text-zinc-800">+1.420 criadores</strong> já reservaram seus @usuários
              </span>
            </div>
          </div>

          {/* Interactive Live Demo Card */}
          <div className="lg:col-span-6">
            <div
              className={`rounded-3xl p-4 sm:p-6 transition-colors duration-500 border shadow-2xl ${
                demoMode === 'cinema'
                  ? 'bg-[#0D0D0F] border-zinc-800 text-white'
                  : 'bg-white border-zinc-200/90 text-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-current/10">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      demoMode === 'cinema' ? 'bg-indigo-500 animate-pulse' : 'bg-rose-500'
                    }`}
                  />
                  <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                    {demoMode === 'cinema'
                      ? 'Modo Cinema Ativo • 4K HDR'
                      : 'Feed Híbrido • Modo Descoberta'}
                  </span>
                </div>
                <div className="flex bg-zinc-500/10 p-1 rounded-xl text-xs font-semibold">
                  <button
                    onClick={() => setDemoMode('clip')}
                    className={`px-3 py-1 rounded-lg transition ${
                      demoMode === 'clip'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    Clip
                  </button>
                  <button
                    onClick={() => setDemoMode('cinema')}
                    className={`px-3 py-1 rounded-lg transition ${
                      demoMode === 'cinema'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    Completo
                  </button>
                </div>
              </div>

              {demoMode === 'clip' ? (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-zinc-900 group">
                    <img
                      src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80"
                      alt="Estúdio de gravação"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold">
                      Corte • 0:45
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="text-white">
                        <p className="text-xs font-medium text-zinc-300">@lucasrocha.tech</p>
                        <p className="text-sm font-bold leading-snug">
                          O microfone de R$ 200 que superou o modelo de estúdio...
                        </p>
                      </div>
                      <button
                        onClick={() => setDemoMode('cinema')}
                        className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white text-xs font-bold shadow-lg hover:scale-105 transition cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        Assistir completo (14:20)
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 text-center">
                    Clique no botão <strong>"Assistir completo (14:20)"</strong> acima para testar a transição instantânea sem perder o ponto do vídeo.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-video bg-black border border-zinc-800">
                    <img
                      src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80"
                      alt="Player 4K"
                      className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/90 via-transparent to-black/40">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-[11px] font-bold">
                          Retomado exatamente em 04:18
                        </span>
                        <span className="text-xs text-zinc-300 font-mono">4K • 60fps</span>
                      </div>
                      <div className="space-y-2">
                        <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                          <div className="w-1/3 h-full bg-gradient-to-r from-rose-500 to-indigo-500" />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-zinc-300">
                          <span>Cap. 2: Teste cego de áudio</span>
                          <span>04:18 / 14:20</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">Capítulos</p>
                      <p className="font-bold text-white mt-0.5">5 tópicos</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">Loja do Vídeo</p>
                      <p className="font-bold text-emerald-400 mt-0.5">3 itens</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">Bastidores</p>
                      <p className="font-bold text-indigo-400 mt-0.5">8 fotos</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pilares */}
      <section id="como-funciona" className="py-16 px-4 sm:px-6 bg-white border-y border-zinc-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">
              Dois mundos. Zero atrito.
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base">
              Criadores não precisam mais dividir sua audiência entre duas redes sociais diferentes para crescer e monetizar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Funil Nativo Clip → Completo</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Cada corte curto publicado no feed possui um botão nativo que abre o vídeo completo no segundo exato, sem sair do aplicativo.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                <Grid className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Perfil Dual Inteligente</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Vitrine visual 3x3 para fotos e dia a dia, aba organizada de séries e vídeos longos com busca por SEO, e Clube exclusivo para assinantes.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Monetização Tripla</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Receita por visualizações (AdSense), recorrência mensal com o Clube de Membros e vitrine de produtos integrada direto no player.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculadora de Ganhos */}
      <section id="calculadora" className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-zinc-900 text-white p-6 sm:p-10 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                  Simulador para Criadores
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                  Quanto seu conteúdo renderia unificado?
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-300">Visualizações mensais (Vídeos + Clips)</span>
                    <span className="font-bold text-white">
                      {monthlyViews.toLocaleString('pt-BR')} views
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20000"
                    max="1000000"
                    step="10000"
                    value={monthlyViews}
                    onChange={(e) => setMonthlyViews(Number(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-300">Assinantes no seu Clube (R$ 19,90/mês)</span>
                    <span className="font-bold text-white">{clubMembers} membros</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="2000"
                    step="10"
                    value={clubMembers}
                    onChange={(e) => setClubMembers(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-zinc-800/80 border border-zinc-700 rounded-2xl p-6 space-y-4">
              <p className="text-xs text-zinc-400 uppercase font-semibold tracking-wider">
                Receita Mensal Estimada
              </p>
              <p className="text-4xl font-extrabold text-white">
                R$ {totalEstimated.toLocaleString('pt-BR')}
                <span className="text-sm font-normal text-zinc-400">/mês</span>
              </p>
              <div className="space-y-2 pt-2 border-t border-zinc-700 text-xs">
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-indigo-400" /> AdSense & Vídeos
                  </span>
                  <span className="font-semibold">R$ {estimatedAdSense.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-amber-400" /> Clube (90% criador)
                  </span>
                  <span className="font-semibold">R$ {estimatedClub.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-rose-400" /> Loja & Afiliados
                  </span>
                  <span className="font-semibold">R$ {estimatedShop.toLocaleString('pt-BR')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Form */}
      <section id="waitlist" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-zinc-200 p-6 sm:p-10 shadow-xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold">
            <Users className="w-3.5 h-3.5" />
            Lote Fundador • Vagas Limitadas
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
            Reserve seu @arroba antes do lançamento
          </h2>
          <p className="text-sm text-zinc-600">
            Os primeiros criadores aprovados recebem <strong>0% de taxa</strong> no Clube de Membros e na Loja durante os primeiros 6 meses.
          </p>

          {status === 'success' ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-base">Inscrição confirmada na Lista VIP!</p>
                  <p className="text-xs text-emerald-700">
                    Enviamos seus dados para nossa equipe de curadoria. Você está na posição <strong>#1.421</strong>.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={copyReferral}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Link copiado!' : 'Convidar amigos e subir na fila'}
                </button>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setEmail('');
                    setHandle('');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/50 transition cursor-pointer"
                >
                  Cadastrar outro
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleJoinWaitlist} className="space-y-4 text-left">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-zinc-100">
                <button
                  type="button"
                  onClick={() => setRole('creator')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    role === 'creator'
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  Sou Criador de Conteúdo
                </button>
                <button
                  type="button"
                  onClick={() => setRole('viewer')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    role === 'viewer'
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  Quero assistir e seguir
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Seu melhor e-mail
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  @arroba desejado (opcional)
                </label>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@seunome"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Não foi possível enviar agora. Verifique sua conexão e tente novamente.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Reservando sua vaga...
                  </>
                ) : (
                  <>
                    Garantir meu acesso antecipado
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-zinc-200 text-center text-xs text-zinc-500">
        <p>© 2026 Kroma Social Inc. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
