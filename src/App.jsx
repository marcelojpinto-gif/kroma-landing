import React, { useState, useEffect } from 'react';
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
  Copy,
  Check,
  Zap,
  Layers,
  Loader2,
  AlertCircle,
  Globe,
  Send,
  Heart,
  MessageCircle,
  Bookmark,
  Search,
  Home,
  Clapperboard,
  PlusSquare,
  User,
  ArrowLeft,
  X,
  Music2,
  MoreHorizontal,
  Radio,
  CheckCheck
} from 'lucide-react';

const LANGUAGES = [
  { code: 'pt-BR', label: 'Português (BR)', flag: '🇧🇷', dir: 'ltr' },
  { code: 'en', label: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'zh', label: '中文 (简体)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'ja', label: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', label: '한국어', flag: '🇰🇷', dir: 'ltr' }
];

const TRANSLATIONS = {
  'pt-BR': {
    beta: 'Beta Privado 2026',
    navHow: 'Como funciona',
    navMonetization: 'Monetização',
    navLiveApp: 'Testar App Ao Vivo',
    navCta: 'Garantir acesso',
    badge: 'O fim do "link na bio" para ver o vídeo completo',
    heroTitle1: 'A agilidade do feed.',
    heroTitle2: 'A profundidade do vídeo longo.',
    heroSub:
      'O Kroma une a descoberta instantânea de fotos, Stories e Reels com um player 4K imersivo, Direct integrado e monetização tripla — tudo em um único lugar.',
    ctaPrimary: 'Entrar na Lista de Espera VIP',
    ctaOpenApp: 'Abrir Protótipo do App',
    creatorsJoined: '+1.420 criadores já reservaram seus @usuários',
    demoCinemaActive: 'Modo Cinema Ativo • 4K HDR',
    demoFeedActive: 'Feed Híbrido • Modo Descoberta',
    demoClipTag: 'Corte • 0:45',
    demoClipTitle: 'O microfone de R$ 200 que superou o modelo de estúdio...',
    demoWatchFull: 'Assistir completo (14:20)',
    demoHint: 'Clique no botão acima para testar a transição instantânea sem perder o ponto do vídeo.',
    demoResumed: 'Retomado exatamente em 04:18',
    demoChapter: 'Cap. 2: Teste cego de áudio',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 tópicos',
    demoStat2Label: 'Loja do Vídeo',
    demoStat2Val: '3 itens',
    demoStat3Label: 'Bastidores',
    demoStat3Val: '8 fotos',
    pillarsTitle: 'Dois mundos. Zero atrito.',
    pillarsSub: 'Criadores não precisam mais dividir sua audiência entre duas redes sociais diferentes para crescer e monetizar.',
    p1Title: 'Funil Nativo Clip → Completo',
    p1Desc: 'Cada corte curto publicado no feed ou Reels possui um botão nativo que abre o vídeo completo no segundo exato.',
    p2Title: 'Stories + Direct Integrados',
    p2Desc: 'Responda a qualquer Story ou compartilhe vídeos longos direto no bate-papo estilo Instagram com resposta instantânea.',
    p3Title: 'Monetização Tripla',
    p3Desc: 'Receita por visualizações (AdSense), recorrência mensal com o Clube de Membros e vitrine de produtos no player.',
    calcBadge: 'Simulador para Criadores',
    calcTitle: 'Quanto seu conteúdo renderia unificado?',
    calcViewsLabel: 'Visualizações mensais (Vídeos + Reels)',
    calcMembersLabel: 'Assinantes no seu Clube (R$ 19,90/mês)',
    calcEstTitle: 'Receita Mensal Estimada',
    calcPerMonth: '/mês',
    calcRow1: 'AdSense & Vídeos',
    calcRow2: 'Clube (90% criador)',
    calcRow3: 'Loja & Afiliados',
    currency: 'R$',
    viewRate: 14,
    memberPrice: 19.9,
    shopRate: 8.5,
    waitBadge: 'Lote Fundador • Vagas Limitadas',
    waitTitle: 'Reserve seu @arroba antes do lançamento',
    waitSub: 'Os primeiros criadores aprovados recebem 0% de taxa no Clube de Membros e na Loja durante os primeiros 6 meses.',
    roleCreator: 'Sou Criador de Conteúdo',
    roleViewer: 'Quero assistir e seguir',
    emailLabel: 'Seu melhor e-mail',
    emailPlaceholder: 'voce@exemplo.com',
    handleLabel: '@arroba desejado (opcional)',
    handlePlaceholder: '@seunome',
    submitBtn: 'Garantir meu acesso antecipado',
    submittingBtn: 'Reservando sua vaga...',
    successTitle: 'Inscrição confirmada na Lista VIP!',
    successDesc: 'Enviamos seus dados para nossa equipe de curadoria. Você está na posição #1.421.',
    copyBtn: 'Convidar amigos e subir na fila',
    copiedBtn: 'Link copiado!',
    anotherBtn: 'Cadastrar outro',
    errorMsg: 'Não foi possível enviar agora. Verifique sua conexão e tente novamente.',
    footer: '© 2026 Kroma Social Inc. Todos os direitos reservados.'
  },
  en: {
    beta: 'Private Beta 2026',
    navHow: 'How it works',
    navMonetization: 'Monetization',
    navLiveApp: 'Try Live App',
    navCta: 'Get early access',
    badge: 'No more "link in bio" to watch the full video',
    heroTitle1: 'The speed of a social feed.',
    heroTitle2: 'The depth of long-form video.',
    heroSub:
      'Kroma merges instant photo, Stories, and Reels discovery with an immersive 4K player, built-in Direct chat, and triple monetization — all in one app.',
    ctaPrimary: 'Join the VIP Waitlist',
    ctaOpenApp: 'Open Interactive App',
    creatorsJoined: '+1,420 creators already reserved their @handles',
    demoCinemaActive: 'Cinema Mode Active • 4K HDR',
    demoFeedActive: 'Hybrid Feed • Discovery Mode',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'The $40 microphone that outperformed a studio setup...',
    demoWatchFull: 'Watch full video (14:20)',
    demoHint: 'Click the button above to test the seamless transition right at the exact timestamp.',
    demoResumed: 'Resumed seamlessly at 04:18',
    demoChapter: 'Ch. 2: Blind audio test',
    demoStat1Label: 'Chapters',
    demoStat1Val: '5 topics',
    demoStat2Label: 'Video Shop',
    demoStat2Val: '3 items',
    demoStat3Label: 'Behind Scenes',
    demoStat3Val: '8 photos',
    pillarsTitle: 'Two worlds. Zero friction.',
    pillarsSub: 'Creators no longer have to split their audience across two different platforms to grow and monetize.',
    p1Title: 'Native Clip → Full Video Funnel',
    p1Desc: 'Every short clip in the feed or Reels features a native button that expands into the full video at the exact second.',
    p2Title: 'Integrated Stories + Direct',
    p2Desc: 'Reply to any Story or share full videos straight into an Instagram-style Direct inbox with instant replies.',
    p3Title: 'Triple Monetization',
    p3Desc: 'Earn from ad revenue (AdSense), recurring monthly Club subscriptions, and built-in product showcases.',
    calcBadge: 'Creator Simulator',
    calcTitle: 'How much would your unified content earn?',
    calcViewsLabel: 'Monthly views (Full Videos + Reels)',
    calcMembersLabel: 'Paid Club subscribers ($5/mo)',
    calcEstTitle: 'Estimated Monthly Revenue',
    calcPerMonth: '/mo',
    calcRow1: 'AdSense & Videos',
    calcRow2: 'Club (90% creator)',
    calcRow3: 'Shop & Affiliates',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Founder Batch • Limited Spots',
    waitTitle: 'Reserve your @handle before launch',
    waitSub: 'Early approved creators get 0% platform fees on Club memberships and Shop sales for the first 6 months.',
    roleCreator: 'I am a Creator',
    roleViewer: 'I want to watch & follow',
    emailLabel: 'Your best email',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'Desired @handle (optional)',
    handlePlaceholder: '@yourname',
    submitBtn: 'Claim my early access',
    submittingBtn: 'Reserving your spot...',
    successTitle: 'You are on the VIP Waitlist!',
    successDesc: 'We received your details for early onboarding. Your current queue position is #1,421.',
    copyBtn: 'Invite friends & move up',
    copiedBtn: 'Link copied!',
    anotherBtn: 'Register another',
    errorMsg: 'Could not submit right now. Please check your connection and try again.',
    footer: '© 2026 Kroma Social Inc. All rights reserved.'
  },
  es: {
    beta: 'Beta Privada 2026',
    navHow: 'Cómo funciona',
    navMonetization: 'Monetización',
    navLiveApp: 'Probar App en Vivo',
    navCta: 'Obtener acceso',
    badge: 'El fin del "link en la bio" para ver el video completo',
    heroTitle1: 'La agilidad del feed.',
    heroTitle2: 'La profundidad del video largo.',
    heroSub: 'Kroma une fotos, Stories y Reels con un reproductor 4K inmersivo, chat Direct integrado y monetización triple.',
    ctaPrimary: 'Unirse a la Lista VIP',
    ctaOpenApp: 'Abrir Prototipo de la App',
    creatorsJoined: '+1.420 creadores ya reservaron su @usuario',
    demoCinemaActive: 'Modo Cine Activo • 4K HDR',
    demoFeedActive: 'Feed Híbrido • Modo Descubrimiento',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'El micrófono de $40 que superó al equipo de estudio...',
    demoWatchFull: 'Ver completo (14:20)',
    demoHint: 'Haz clic en el botón de arriba para probar la transición instantánea.',
    demoResumed: 'Reanudado exactamente en 04:18',
    demoChapter: 'Cap. 2: Prueba ciega de audio',
    demoStat1Label: 'Capítulos',
    demoStat1Val: '5 temas',
    demoStat2Label: 'Tienda del Video',
    demoStat2Val: '3 artículos',
    demoStat3Label: 'Detrás de cámaras',
    demoStat3Val: '8 fotos',
    pillarsTitle: 'Dos mundos. Cero fricción.',
    pillarsSub: 'Los creadores ya no tienen que dividir su audiencia entre dos redes sociales.',
    p1Title: 'Embudo Nativo Clip → Completo',
    p1Desc: 'Cada clip corto tiene un botón nativo que abre el video completo en el segundo exacto.',
    p2Title: 'Stories + Direct Integrados',
    p2Desc: 'Responde a cualquier Story o comparte videos largos directo en el chat estilo Instagram.',
    p3Title: 'Monetización Triple',
    p3Desc: 'Ingresos por visualizaciones, suscripciones mensuales y escaparate de productos.',
    calcBadge: 'Simulador para Creadores',
    calcTitle: '¿Cuánto generaría tu contenido unificado?',
    calcViewsLabel: 'Vistas mensuales (Videos + Reels)',
    calcMembersLabel: 'Suscriptores en tu Club ($5/mes)',
    calcEstTitle: 'Ingreso Mensual Estimado',
    calcPerMonth: '/mes',
    calcRow1: 'AdSense y Videos',
    calcRow2: 'Club (90% creador)',
    calcRow3: 'Tienda y Afiliados',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'Lote Fundador • Cupos Limitados',
    waitTitle: 'Reserva tu @usuario antes del lanzamiento',
    waitSub: 'Los primeros creadores reciben 0% de comisión durante los primeros 6 meses.',
    roleCreator: 'Soy Creador de Contenido',
    roleViewer: 'Quiero ver y seguir',
    emailLabel: 'Tu mejor correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    handleLabel: '@usuario deseado (opcional)',
    handlePlaceholder: '@tunombre',
    submitBtn: 'Asegurar mi acceso anticipado',
    submittingBtn: 'Reservando tu lugar...',
    successTitle: '¡Inscripción confirmada en la Lista VIP!',
    successDesc: 'Recibimos tus datos. Tu posición actual es #1.421.',
    copyBtn: 'Invitar amigos y subir en la fila',
    copiedBtn: '¡Enlace copiado!',
    anotherBtn: 'Registrar otro',
    errorMsg: 'No se pudo enviar ahora. Verifica tu conexión e inténtalo de nuevo.',
    footer: '© 2026 Kroma Social Inc. Todos los derechos reservados.'
  },
  zh: {
    beta: '2026 封闭测试版',
    navHow: '运作方式',
    navMonetization: '变现模式',
    navLiveApp: '体验互动应用',
    navCta: '抢先体验',
    badge: '告别“主页链接”观看完整视频的时代',
    heroTitle1: '信息流的敏捷体验，',
    heroTitle2: '长视频的深度沉浸。',
    heroSub: 'Kroma 将照片、快拍和短视频与沉浸式 4K 播放器、私信聊天及三重变现融为一体。',
    ctaPrimary: '加入 VIP 候补名单',
    ctaOpenApp: '打开应用原型',
    creatorsJoined: '已有 1,420+ 创作者抢注了专属 @用户名',
    demoCinemaActive: '影院模式已开启 • 4K HDR',
    demoFeedActive: '混合信息流 • 发现模式',
    demoClipTag: '片段 • 0:45',
    demoClipTitle: '这款仅售 40 美元的麦克风竟然击败了专业录音棚设备...',
    demoWatchFull: '观看完整版 (14:20)',
    demoHint: '点击上方按钮，无需跳转即可从当前时间点无缝观看完整长视频。',
    demoResumed: '已从 04:18 处无缝续播',
    demoChapter: '第 2 章：音频盲测对比',
    demoStat1Label: '视频章节',
    demoStat1Val: '5 个主题',
    demoStat2Label: '视频同款商店',
    demoStat2Val: '3 件商品',
    demoStat3Label: '幕后花絮',
    demoStat3Val: '8 张照片',
    pillarsTitle: '双重体验，零摩擦切换。',
    pillarsSub: '创作者无需再将粉丝割裂在两个不同的社交平台之间。',
    p1Title: '原生短视频 → 完整版漏斗',
    p1Desc: '信息流中的每个短视频片段都带有原生按钮，一键在当前秒数展开完整视频。',
    p2Title: '快拍 + 私信深度整合',
    p2Desc: '直接回复快拍或将长视频分享至私信聊天，与粉丝实时互动。',
    p3Title: '三重变现引擎',
    p3Desc: '广告播放分成、会员俱乐部按月订阅收入以及内置商品橱窗。',
    calcBadge: '创作者收益模拟器',
    calcTitle: '内容整合后您的月收入预估',
    calcViewsLabel: '每月总播放量',
    calcMembersLabel: '俱乐部付费会员数（$5/月）',
    calcEstTitle: '预估每月总收入',
    calcPerMonth: '/月',
    calcRow1: '广告分成与视频播放',
    calcRow2: '会员俱乐部（创作者得 90%）',
    calcRow3: '内置商店与联盟带货',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '创始批次 • 名额有限',
    waitTitle: '在正式发布前抢注您的 @用户名',
    waitSub: '首批通过审核的创作者在前 6 个月内享受 0% 平台抽成。',
    roleCreator: '我是内容创作者',
    roleViewer: '我想观看与关注',
    emailLabel: '您的常用邮箱',
    emailPlaceholder: 'you@example.com',
    handleLabel: '期望的 @用户名（选填）',
    handlePlaceholder: '@yourname',
    submitBtn: '锁定抢先体验名额',
    submittingBtn: '正在为您预留名额...',
    successTitle: '已成功加入 VIP 候补名单！',
    successDesc: '我们已收到您的申请信息，您当前的排队序号为 #1,421。',
    copyBtn: '邀请好友提升排名',
    copiedBtn: '链接已复制！',
    anotherBtn: '继续注册其他账号',
    errorMsg: '暂时无法提交，请检查网络连接后重试。',
    footer: '© 2026 Kroma Social Inc. 保留所有权利。'
  },
  hi: {
    beta: 'प्राइवेट बीटा 2026',
    navHow: 'यह कैसे काम करता है',
    navMonetization: 'कमाई',
    navLiveApp: 'लाइव ऐप आज़माएं',
    navCta: 'अर्ली एक्सेस पाएं',
    badge: 'पूरा वीडियो देखने के लिए "लिंक इन बायो" का झंझट खत्म',
    heroTitle1: 'फ़ीड की तेज़ी।',
    heroTitle2: 'लंबे वीडियो की गहराई।',
    heroSub: 'Kroma फ़ोटो, स्टोरीज़ और रील्स को 4K प्लेयर, डायरेक्ट चैट और कमाई के साधनों के साथ जोड़ता है।',
    ctaPrimary: 'VIP वेटलिस्ट में शामिल हों',
    ctaOpenApp: 'इंटरैक्टिव ऐप खोलें',
    creatorsJoined: '+1,420 क्रिएटर्स ने पहले ही अपना @हैंडल बुक कर लिया है',
    demoCinemaActive: 'सिनेमा मोड सक्रिय • 4K HDR',
    demoFeedActive: 'हाइब्रिड फ़ीड • डिस्कवरी मोड',
    demoClipTag: 'क्लिप • 0:45',
    demoClipTitle: '$40 का माइक्रोफ़ोन जिसने स्टूडियो सेटअप को भी पीछे छोड़ दिया...',
    demoWatchFull: 'पूरा वीडियो देखें (14:20)',
    demoHint: 'ठीक उसी सेकंड से पूरा वीडियो देखने के लिए ऊपर क्लिक करें।',
    demoResumed: 'ठीक 04:18 से शुरू हुआ',
    demoChapter: 'अध्याय 2: ब्लाइंड ऑडियो टेस्ट',
    demoStat1Label: 'अध्याय',
    demoStat1Val: '5 विषय',
    demoStat2Label: 'वीडियो शॉप',
    demoStat2Val: '3 उत्पाद',
    demoStat3Label: 'बिहाइंड द सीन्स',
    demoStat3Val: '8 फ़ोटो',
    pillarsTitle: 'दो दुनिया। शून्य रुकावट।',
    pillarsSub: 'क्रिएटर्स को अब अपनी ऑडियंस को दो अलग-अलग प्लेटफ़ॉर्म पर बांटने की ज़रूरत नहीं है।',
    p1Title: 'नेटिव क्लिप → फुल वीडियो फ़नल',
    p1Desc: 'फ़ीड की हर शॉर्ट क्लिप से ठीक उसी सेकंड का पूरा वीडियो खोलें।',
    p2Title: 'स्टोरीज़ + डायरेक्ट चैट',
    p2Desc: 'किसी भी स्टोरी का सीधे चैट में जवाब दें और लंबे वीडियो शेयर करें।',
    p3Title: 'ट्रिपल कमाई मॉडल',
    p3Desc: 'व्यूज़ से विज्ञापन आय, मासिक क्लब सब्सक्रिप्शन और प्रोडक्ट शॉप।',
    calcBadge: 'क्रिएटर कमाई कैलकुलेटर',
    calcTitle: 'आपका कंटेंट एक साथ कितनी कमाई कर सकता है?',
    calcViewsLabel: 'मासिक व्यूज़',
    calcMembersLabel: 'क्लब सब्सक्राइबर ($5/माह)',
    calcEstTitle: 'अनुमानित मासिक कमाई',
    calcPerMonth: '/माह',
    calcRow1: 'AdSense और वीडियो',
    calcRow2: 'क्लब (90% क्रिएटर हिस्सा)',
    calcRow3: 'शॉप और एफिलिएट',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'फ़ाउंडर बैच • सीमित स्थान',
    waitTitle: 'लॉन्च से पहले अपना @हैंडल रिज़र्व करें',
    waitSub: 'पहले स्वीकृत क्रिएटर्स को शुरुआती 6 महीनों तक 0% प्लेटफ़ॉर्म शुल्क मिलेगा।',
    roleCreator: 'मैं एक क्रिएटर हूँ',
    roleViewer: 'मैं देखना और फ़ॉलो करना चाहता हूँ',
    emailLabel: 'आपका ईमेल पता',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'पसंदीदा @हैंडल (वैकल्पिक)',
    handlePlaceholder: '@yourname',
    submitBtn: 'मेरा अर्ली एक्सेस सुरक्षित करें',
    submittingBtn: 'आपकी जगह सुरक्षित हो रही है...',
    successTitle: 'VIP वेटलिस्ट में आपका नाम जुड़ गया है!',
    successDesc: 'हमें आपका विवरण मिल गया है। कतार में आपका स्थान #1,421 है।',
    copyBtn: 'दोस्तों को आमंत्रित करें',
    copiedBtn: 'लिंक कॉपी हो गया!',
    anotherBtn: 'एक और रजिस्टर करें',
    errorMsg: 'अभी सबमिट नहीं हो सका। कृपया पुनः प्रयास करें।',
    footer: '© 2026 Kroma Social Inc. सर्वाधिकार सुरक्षित।'
  },
  ar: {
    beta: 'نسخة تجريبية خاصة 2026',
    navHow: 'كيف يعمل',
    navMonetization: 'تحقيق الدخل',
    navLiveApp: 'جرب التطبيق المباشر',
    navCta: 'احصل على وصول مبكر',
    badge: 'نهاية عبارة "الرابط في البايو" لمشاهدة الفيديو الكامل',
    heroTitle1: 'سرعة التصفح الاجتماعي،',
    heroTitle2: 'وعمق الفيديوهات الطويلة.',
    heroSub: 'يجمع Kroma بين الصور والقصص والريلز مع مشغل 4K غامر ودردشة مباشرة مدمجة.',
    ctaPrimary: 'انضم إلى قائمة الانتظار VIP',
    ctaOpenApp: 'افتح نموذج التطبيق',
    creatorsJoined: '+1,420 صانع محتوى حجزوا معرفاتهم @ بالفعل',
    demoCinemaActive: 'وضع السينما نشط • 4K HDR',
    demoFeedActive: 'خلاصة هجينة • وضع الاكتشاف',
    demoClipTag: 'مقطع • 0:45',
    demoClipTitle: 'ميكروفون بسعر 40 دولاراً تفوق على تجهيزات الاستوديو...',
    demoWatchFull: 'شاهد الفيديو كاملاً (14:20)',
    demoHint: 'انقر على الزر أعلاه لتجربة الانتقال الفوري في نفس الثانية.',
    demoResumed: 'تم الاستئناف بدقة عند 04:18',
    demoChapter: 'الفصل 2: اختبار الصوت الأعمى',
    demoStat1Label: 'الفصول',
    demoStat1Val: '5 مواضيع',
    demoStat2Label: 'متجر الفيديو',
    demoStat2Val: '3 منتجات',
    demoStat3Label: 'كواليس التصوير',
    demoStat3Val: '8 صور',
    pillarsTitle: 'عالمان. بدون أي تعقيد.',
    pillarsSub: 'لم يعد صناع المحتوى بحاجة إلى تقسيم جمهورهم بين منصتين مختلفتين.',
    p1Title: 'مسار مباشر من المقطع القصير إلى الفيديو الكامل',
    p1Desc: 'يحتوي كل مقطع قصير على زر مدمج يفتح الفيديو الكامل في نفس الثانية.',
    p2Title: 'قصص + رسائل مباشرة مدمجة',
    p2Desc: 'رد على أي قصة أو شارك الفيديوهات الطويلة مباشرة في المحادثة.',
    p3Title: 'مصادر دخل ثلاثية',
    p3Desc: 'أرباح المشاهدات واشتراكات النادي الشهرية ومتجر المنتجات.',
    calcBadge: 'حاسبة أرباح صناع المحتوى',
    calcTitle: 'كم سيحقق محتواك عند توحيده؟',
    calcViewsLabel: 'المشاهدات الشهرية',
    calcMembersLabel: 'مشتركو ناديك المدفوع ($5/شهرياً)',
    calcEstTitle: 'الدخل الشهري التقديري',
    calcPerMonth: '/شهرياً',
    calcRow1: 'إعلانات AdSense والفيديوهات',
    calcRow2: 'النادي (90% لصانع المحتوى)',
    calcRow3: 'المتجر والتسويق بالعمولة',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'دفعة المؤسسين • مقاعد محدودة',
    waitTitle: 'احجز معرفك @ قبل الإطلاق الرسمي',
    waitSub: 'يحصل المبدعون الأوائل على 0% عمولة منصة لأول 6 أشهر.',
    roleCreator: 'أنا صانع محتوى',
    roleViewer: 'أريد المشاهدة والمتابعة',
    emailLabel: 'بريدك الإلكتروني',
    emailPlaceholder: 'you@example.com',
    handleLabel: 'المعرف @ المطلوب (اختياري)',
    handlePlaceholder: '@yourname',
    submitBtn: 'احجز وصولي المبكر الآن',
    submittingBtn: 'جاري حجز مقعدك...',
    successTitle: 'تم تأكيد تسجيلك في قائمة VIP!',
    successDesc: 'استلمنا بياناتك بنجاح. ترتيبك الحالي في القائمة هو #1,421.',
    copyBtn: 'ادعُ أصدقاءك وتقدم في القائمة',
    copiedBtn: 'تم نسخ الرابط!',
    anotherBtn: 'تسجيل حساب آخر',
    errorMsg: 'تعذر الإرسال حالياً. يرجى المحاولة مرة أخرى.',
    footer: '© 2026 Kroma Social Inc. جميع الحقوق محفوظة.'
  },
  fr: {
    beta: 'Bêta Privée 2026',
    navHow: 'Fonctionnement',
    navMonetization: 'Monétisation',
    navLiveApp: 'Tester l’App Live',
    navCta: 'Accès anticipé',
    badge: 'Fini le « lien en bio » pour voir la vidéo complète',
    heroTitle1: 'La rapidité du fil social.',
    heroTitle2: 'La profondeur du format long.',
    heroSub: 'Kroma réunit photos, Stories et Reels avec un lecteur 4K immersif, une messagerie Direct intégrée et une triple monétisation.',
    ctaPrimary: 'Rejoindre la liste d’attente VIP',
    ctaOpenApp: 'Ouvrir le prototype',
    creatorsJoined: '+1 420 créateurs ont déjà réservé leur @pseudo',
    demoCinemaActive: 'Mode Cinéma Actif • 4K HDR',
    demoFeedActive: 'Fil Hybride • Mode Découverte',
    demoClipTag: 'Extrait • 0:45',
    demoClipTitle: 'Le micro à 40 € qui a surpassé un équipement de studio...',
    demoWatchFull: 'Voir la vidéo complète (14:20)',
    demoHint: 'Cliquez sur le bouton ci-dessus pour basculer instantanément au moment exact.',
    demoResumed: 'Repris exactement à 04:18',
    demoChapter: 'Chap. 2 : Test audio à l’aveugle',
    demoStat1Label: 'Chapitres',
    demoStat1Val: '5 sujets',
    demoStat2Label: 'Boutique Vidéo',
    demoStat2Val: '3 articles',
    demoStat3Label: 'Coulisses',
    demoStat3Val: '8 photos',
    pillarsTitle: 'Deux mondes. Zéro friction.',
    pillarsSub: 'Les créateurs n’ont plus à diviser leur audience entre deux réseaux différents.',
    p1Title: 'Tunnel Natif Clip → Vidéo Complète',
    p1Desc: 'Chaque extrait court ouvre la vidéo complète à la seconde exacte sans quitter l’application.',
    p2Title: 'Stories + Direct Intégrés',
    p2Desc: 'Répondez aux Stories ou partagez des vidéos longues directement dans la messagerie.',
    p3Title: 'Triple Monétisation',
    p3Desc: 'Revenus publicitaires, abonnements mensuels au Club et boutique intégrée.',
    calcBadge: 'Simulateur Créateurs',
    calcTitle: 'Combien rapporterait votre contenu unifié ?',
    calcViewsLabel: 'Vues mensuelles',
    calcMembersLabel: 'Abonnés à votre Club (5 €/mois)',
    calcEstTitle: 'Revenu Mensuel Estimé',
    calcPerMonth: '/mois',
    calcRow1: 'AdSense & Vidéos',
    calcRow2: 'Club (90 % créateur)',
    calcRow3: 'Boutique & Affiliation',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Vague Fondateurs • Places Limitées',
    waitTitle: 'Réservez votre @pseudo avant le lancement',
    waitSub: 'Les premiers créateurs bénéficient de 0 % de commission pendant 6 mois.',
    roleCreator: 'Je suis Créateur',
    roleViewer: 'Je veux regarder et suivre',
    emailLabel: 'Votre meilleur e-mail',
    emailPlaceholder: 'vous@exemple.com',
    handleLabel: '@pseudo souhaité (optionnel)',
    handlePlaceholder: '@votrenom',
    submitBtn: 'Réserver mon accès anticipé',
    submittingBtn: 'Réservation en cours...',
    successTitle: 'Inscription confirmée sur la liste VIP !',
    successDesc: 'Nous avons bien reçu vos informations. Vous êtes en position #1 421.',
    copyBtn: 'Inviter des amis et avancer',
    copiedBtn: 'Lien copié !',
    anotherBtn: 'Inscrire un autre compte',
    errorMsg: 'Envoi impossible pour le moment. Vérifiez votre connexion et réessayez.',
    footer: '© 2026 Kroma Social Inc. Tous droits réservés.'
  },
  de: {
    beta: 'Private Beta 2026',
    navHow: 'So funktioniert’s',
    navMonetization: 'Monetarisierung',
    navLiveApp: 'Live-App testen',
    navCta: 'Frühzugang sichern',
    badge: 'Schluss mit „Link in der Bio“ für das ganze Video',
    heroTitle1: 'Die Schnelligkeit eines Feeds.',
    heroTitle2: 'Die Tiefe von Langvideos.',
    heroSub: 'Kroma vereint Fotos, Stories und Reels mit einem immersiven 4K-Player, Direct-Chat und dreifacher Monetarisierung.',
    ctaPrimary: 'Auf die VIP-Warteliste',
    ctaOpenApp: 'App-Prototyp öffnen',
    creatorsJoined: '+1.420 Creator haben ihren @Namen bereits reserviert',
    demoCinemaActive: 'Kinomodus Aktiv • 4K HDR',
    demoFeedActive: 'Hybrid-Feed • Entdeckungsmodus',
    demoClipTag: 'Clip • 0:45',
    demoClipTitle: 'Das 40-€-Mikrofon, das ein Studio-Setup geschlagen hat...',
    demoWatchFull: 'Komplettes Video ansehen (14:20)',
    demoHint: 'Klicke oben auf den Button, um nahtlos an exakt dieser Stelle ins volle Video zu wechseln.',
    demoResumed: 'Nahtlos fortgesetzt bei 04:18',
    demoChapter: 'Kap. 2: Blinder Audio-Test',
    demoStat1Label: 'Kapitel',
    demoStat1Val: '5 Themen',
    demoStat2Label: 'Video-Shop',
    demoStat2Val: '3 Artikel',
    demoStat3Label: 'Behind the Scenes',
    demoStat3Val: '8 Fotos',
    pillarsTitle: 'Zwei Welten. Null Reibung.',
    pillarsSub: 'Creator müssen ihre Community nicht mehr auf zwei getrennte Plattformen aufteilen.',
    p1Title: 'Nativer Clip → Vollvideo-Funnel',
    p1Desc: 'Jeder Kurzclip öffnet das komplette Video exakt an dieser Sekunde.',
    p2Title: 'Stories + Direct Integriert',
    p2Desc: 'Antworte auf Stories oder teile Langvideos direkt im Chat.',
    p3Title: 'Dreifache Monetarisierung',
    p3Desc: 'Werbeeinnahmen, monatliche Club-Abos und integrierter Shop.',
    calcBadge: 'Creator-Rechner',
    calcTitle: 'Wie viel würde dein vereinter Content einbringen?',
    calcViewsLabel: 'Monatliche Aufrufe',
    calcMembersLabel: 'Zahlende Club-Mitglieder (5 €/Monat)',
    calcEstTitle: 'Geschätzte monatliche Einnahmen',
    calcPerMonth: '/Monat',
    calcRow1: 'AdSense & Videos',
    calcRow2: 'Club (90 % Creator)',
    calcRow3: 'Shop & Affiliates',
    currency: '€',
    viewRate: 4.2,
    memberPrice: 5,
    shopRate: 2.6,
    waitBadge: 'Gründer-Batch • Begrenzte Plätze',
    waitTitle: 'Sichere dir deinen @Namen vor dem Start',
    waitSub: 'Früh zugelassene Creator zahlen in den ersten 6 Monaten 0 % Plattformgebühren.',
    roleCreator: 'Ich bin Creator',
    roleViewer: 'Ich möchte zuschauen & folgen',
    emailLabel: 'Deine beste E-Mail-Adresse',
    emailPlaceholder: 'du@beispiel.de',
    handleLabel: 'Gewünschter @Name (optional)',
    handlePlaceholder: '@deinname',
    submitBtn: 'Frühzugang sichern',
    submittingBtn: 'Platz wird reserviert...',
    successTitle: 'Du stehst auf der VIP-Warteliste!',
    successDesc: 'Wir haben deine Daten erhalten. Dein aktueller Listenplatz ist #1.421.',
    copyBtn: 'Freunde einladen & aufsteigen',
    copiedBtn: 'Link kopiert!',
    anotherBtn: 'Weitere E-Mail eintragen',
    errorMsg: 'Senden derzeit nicht möglich. Bitte erneut versuchen.',
    footer: '© 2026 Kroma Social Inc. Alle Rechte vorbehalten.'
  },
  ja: {
    beta: '2026 プライベートベータ',
    navHow: '仕組み',
    navMonetization: '収益化',
    navLiveApp: 'アプリを試す',
    navCta: '先行アクセス予約',
    badge: 'フル動画を見るための「プロフィールのリンク」はもう不要',
    heroTitle1: 'SNSフィードの軽快さと、',
    heroTitle2: '長尺動画の没入感をひとつに。',
    heroSub: 'Kromaは写真・ストーリー・リールと4Kプレイヤー、DMチャット、3つの収益化機能を統合しました。',
    ctaPrimary: 'VIPウェイトリストに登録',
    ctaOpenApp: 'アプリプロトタイプを開く',
    creatorsJoined: '1,420名以上のクリエイターが @ID を予約済み',
    demoCinemaActive: 'シネマモード起動中 • 4K HDR',
    demoFeedActive: 'ハイブリッドフィード • 発見モード',
    demoClipTag: '切り抜き • 0:45',
    demoClipTitle: 'スタジオ機材を超えた40ドルの高音質マイクとは...',
    demoWatchFull: '本編をすべて見る (14:20)',
    demoHint: '上のボタンをクリックすると、同じ再生位置からシームレスに長尺本編へ切り替わります。',
    demoResumed: '04:18 からシームレスに再生中',
    demoChapter: '第2章：ブラインド音質テスト',
    demoStat1Label: 'チャプター',
    demoStat1Val: '5トピック',
    demoStat2Label: '動画内ショップ',
    demoStat2Val: '3アイテム',
    demoStat3Label: '舞台裏ギャラリー',
    demoStat3Val: '8枚の写真',
    pillarsTitle: '2つの世界を、ストレスゼロで。',
    pillarsSub: 'クリエイターがファンを2つのSNSに分断する必要はもうありません。',
    p1Title: 'ショートから本編へのネイティブ導線',
    p1Desc: 'フィードの切り抜き動画からワンタップで該当秒数のフル動画へ移行できます。',
    p2Title: 'ストーリー + DMチャット統合',
    p2Desc: 'ストーリーへの返信や長尺動画の共有をチャット内で完結できます。',
    p3Title: '3つの収益化エンジン',
    p3Desc: '再生広告収益、月額ファンクラブ会費、プレイヤー内ショップを統合。',
    calcBadge: 'クリエイター収益シミュレーター',
    calcTitle: 'コンテンツを統合した場合の月間収益目安',
    calcViewsLabel: '月間再生数',
    calcMembersLabel: '有料クラブ会員数（月額 $5）',
    calcEstTitle: '推定月間収益',
    calcPerMonth: '/月',
    calcRow1: '広告収益 & 動画再生',
    calcRow2: 'クラブ会費（90%還元）',
    calcRow3: 'ショップ & アフィリエイト',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: 'ファウンダー枠 • 数量限定',
    waitTitle: '正式公開前に希望の @ID を確保しよう',
    waitSub: '初期承認クリエイターは最初の6ヶ月間、手数料が 0% になります。',
    roleCreator: 'クリエイターとして参加',
    roleViewer: '視聴・フォローして楽しむ',
    emailLabel: 'メールアドレス',
    emailPlaceholder: 'you@example.com',
    handleLabel: '希望の @ユーザー名（任意）',
    handlePlaceholder: '@yourname',
    submitBtn: '先行アクセスを確保する',
    submittingBtn: '予約処理中...',
    successTitle: 'VIPウェイトリストへの登録が完了しました！',
    successDesc: 'ご登録ありがとうございます。現在の待機順位は #1,421 です。',
    copyBtn: '友達を招待して順位を上げる',
    copiedBtn: 'リンクをコピーしました！',
    anotherBtn: '別のアカウントを登録',
    errorMsg: '送信できませんでした。再度お試しください。',
    footer: '© 2026 Kroma Social Inc. All rights reserved.'
  },
  ko: {
    beta: '2026 프라이빗 베타',
    navHow: '작동 방식',
    navMonetization: '수익 창출',
    navLiveApp: '라이브 앱 체험',
    navCta: '사전 예약하기',
    badge: '전체 영상을 보기 위한 "프로필 링크"는 이제 끝',
    heroTitle1: '피드의 빠른 속도감,',
    heroTitle2: '롱폼 영상의 깊은 몰입감.',
    heroSub: 'Kroma는 사진, 스토리, 릴스와 몰입형 4K 플레이어, 다이렉트 채팅, 3중 수익화를 하나로 결합했습니다.',
    ctaPrimary: 'VIP 대기자 명단 등록',
    ctaOpenApp: '앱 프로토타입 열기',
    creatorsJoined: '1,420명 이상의 크리에이터가 이미 @핸들을 선점했습니다',
    demoCinemaActive: '시네마 모드 활성 • 4K HDR',
    demoFeedActive: '하이브리드 피드 • 탐색 모드',
    demoClipTag: '클립 • 0:45',
    demoClipTitle: '스튜디오 장비를 뛰어넘은 40달러짜리 마이크 리뷰...',
    demoWatchFull: '전체 영상 보기 (14:20)',
    demoHint: '위 버튼을 클릭하면 끊김 없이 정확한 시점의 전체 영상으로 즉시 전환됩니다.',
    demoResumed: '04:18 지점부터 바로 이어서 재생됨',
    demoChapter: '챕터 2: 블라인드 오디오 테스트',
    demoStat1Label: '챕터 구성',
    demoStat1Val: '5개 주제',
    demoStat2Label: '영상 속 스토어',
    demoStat2Val: '3개 상품',
    demoStat3Label: '비하인드 컷',
    demoStat3Val: '8장 사진',
    pillarsTitle: '두 개의 세계, 제로의 마찰.',
    pillarsSub: '크리에이터가 팬덤을 두 플랫폼으로 나눌 필요가 없습니다.',
    p1Title: '네이티브 클립 → 풀영상 퍼널',
    p1Desc: '피드의 모든 숏폼 클립에서 정확한 초의 전체 영상을 바로 열 수 있습니다.',
    p2Title: '스토리 + 다이렉트 채팅 통합',
    p2Desc: '스토리에 바로 답장하거나 긴 영상을 채팅으로 즉시 공유하세요.',
    p3Title: '3중 수익화 구조',
    p3Desc: '조회수 광고 수익, 월간 멤버십 구독료, 플레이어 내 상품 쇼케이스.',
    calcBadge: '크리에이터 수익 시뮬레이터',
    calcTitle: '통합 콘텐츠의 예상 월 수익을 확인하세요',
    calcViewsLabel: '월간 조회수',
    calcMembersLabel: '유료 클럽 구독자 수 ($5/월)',
    calcEstTitle: '예상 월간 총수익',
    calcPerMonth: '/월',
    calcRow1: 'AdSense 및 영상 수익',
    calcRow2: '클럽 (크리에이터 90% 정산)',
    calcRow3: '스토어 및 제휴 수익',
    currency: '$',
    viewRate: 4.5,
    memberPrice: 5,
    shopRate: 2.8,
    waitBadge: '파운더 배치 • 선착순 한정',
    waitTitle: '출시 전에 나만의 @핸들을 선점하세요',
    waitSub: '초기 승인 크리에이터에게는 첫 6개월간 수수료 0% 혜택을 드립니다.',
    roleCreator: '크리에이터로 참여',
    roleViewer: '시청 및 팔로우하기',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'you@example.com',
    handleLabel: '희망 @핸들 (선택사항)',
    handlePlaceholder: '@yourname',
    submitBtn: '사전 액세스 신청하기',
    submittingBtn: '자리 예약 중...',
    successTitle: 'VIP 대기자 명단 등록 완료!',
    successDesc: '신청 정보가 정상 접수되었습니다. 현재 대기 순번은 #1,421번입니다.',
    copyBtn: '친구 초대하고 순위 올리기',
    copiedBtn: '링크가 복사되었습니다!',
    anotherBtn: '다른 계정 추가 등록',
    errorMsg: '지금 전송할 수 없습니다. 다시 시도해 주세요.',
    footer: '© 2026 Kroma Social Inc. All rights reserved.'
  }
};

// Dados do Protótipo Interativo do App
const STORIES_DATA = [
  {
    id: 's1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    time: '12 min',
    isLive: true,
    caption: 'Testando o setup de áudio 4K antes de soltar o vídeo completo!'
  },
  {
    id: 's2',
    user: 'camila.films',
    name: 'Camila Martins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    time: '1 h',
    isLive: false,
    caption: 'Bastidores da gravação em Tóquio — episódio novo às 20h'
  },
  {
    id: 's3',
    user: 'studio.kroma',
    name: 'Kroma Oficial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    time: '3 h',
    isLive: false,
    caption: 'Novidade: agora você pode responder Stories direto no Direct!'
  },
  {
    id: 's4',
    user: 'rafa.design',
    name: 'Rafael Costa',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
    time: '5 h',
    isLive: false,
    caption: 'Novo pack de presets disponível na minha loja do Kroma'
  }
];

const REELS_DATA = [
  {
    id: 'r1',
    user: '@lucasrocha.tech',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
    title: 'O microfone de R$ 200 que humilhou o modelo de R$ 2.500 no teste cego!',
    audio: 'Áudio original • lucasrocha.tech',
    likes: '24,8 mil',
    comments: '642',
    fullVideoTitle: 'Comparativo Definitivo: Microfones Baratos vs Estúdio Profissional (4K)',
    fullDuration: '14:20',
    timestamp: '04:18'
  },
  {
    id: 'r2',
    user: '@camila.films',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
    title: 'Como iluminar qualquer cena noturna usando apenas uma luz de bolso',
    audio: 'Night City Vibes • Kroma Audio',
    likes: '51,2 mil',
    comments: '1.120',
    fullVideoTitle: 'Masterclass de Iluminação Cinematográfica com Baixo Orçamento',
    fullDuration: '22:05',
    timestamp: '08:42'
  }
];

const INITIAL_CHATS = [
  {
    id: 'c1',
    user: 'lucasrocha.tech',
    name: 'Lucas Rocha',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 2,
    messages: [
      { id: 1, sender: 'them', text: 'E aí! Viu o corte novo que postei agora pouco?', time: '14:10' },
      { id: 2, sender: 'them', text: 'Coloquei o botão direto pro vídeo 4K no minuto 04:18.', time: '14:11' }
    ]
  },
  {
    id: 'c2',
    user: 'camila.films',
    name: 'Camila Martins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    online: true,
    unread: 0,
    messages: [
      { id: 1, sender: 'me', text: 'A fotografia daquele episódio ficou surreal!', time: 'Ontem' },
      { id: 2, sender: 'them', text: 'Obrigada!! Já subi os bastidores na aba do Clube.', time: 'Ontem' }
    ]
  },
  {
    id: 'c3',
    user: 'rafa.design',
    name: 'Rafael Costa',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    online: false,
    unread: 0,
    messages: [
      { id: 1, sender: 'them', text: 'Bora gravar uma collab semana que vem?', time: 'Seg' }
    ]
  }
];

function KromaInteractiveApp({ onBackToLanding }) {
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'reels' | 'cinema' | 'profile'
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [storyReply, setStoryReply] = useState('');
  const [storyToast, setStoryToast] = useState('');

  // Direct / Bate-papo estilo Instagram
  const [showDirect, setShowDirect] = useState(false);
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [selectedChatId, setSelectedChatId] = useState('c1');
  const [chatInput, setChatInput] = useState('');
  const [chatSearch, setChatSearch] = useState('');

  // Reels & Cinema
  const [reelIdx, setReelIdx] = useState(0);
  const [likedIds, setLikedIds] = useState({});
  const [cinemaVideo, setCinemaVideo] = useState(REELS_DATA[0]);

  const totalUnread = chats.reduce((acc, c) => acc + c.unread, 0);
  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];

  const openChatWithUser = (username, name, avatar) => {
    setShowDirect(true);
    const existing = chats.find((c) => c.user === username);
    if (existing) {
      setSelectedChatId(existing.id);
      setChats((prev) =>
        prev.map((c) => (c.id === existing.id ? { ...c, unread: 0 } : c))
      );
    } else {
      const newChat = {
        id: `c-${Date.now()}`,
        user: username,
        name,
        avatar,
        online: true,
        unread: 0,
        messages: []
      };
      setChats((prev) => [newChat, ...prev]);
      setSelectedChatId(newChat.id);
    }
  };

  const handleSendStoryReply = (e) => {
    e.preventDefault();
    if (!storyReply.trim() || activeStoryIndex === null) return;
    const story = STORIES_DATA[activeStoryIndex];
    const replyText = storyReply.trim();

    setChats((prev) => {
      const exists = prev.find((c) => c.user === story.user);
      const msgObj = {
        id: Date.now(),
        sender: 'me',
        text: replyText,
        storyPreview: story.image,
        time: 'Agora'
      };
      if (exists) {
        return prev.map((c) =>
          c.user === story.user
            ? { ...c, messages: [...c.messages, msgObj] }
            : c
        );
      }
      return [
        {
          id: `c-${Date.now()}`,
          user: story.user,
          name: story.name,
          avatar: story.avatar,
          online: true,
          unread: 0,
          messages: [msgObj]
        },
        ...prev
      ];
    });

    setStoryReply('');
    setStoryToast(`Resposta enviada no Direct para @${story.user}`);
    setTimeout(() => {
      setStoryToast('');
      setActiveStoryIndex(null);
    }, 1200);
  };

  const handleSendDirectMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    const targetId = activeChat.id;

    setChats((prev) =>
      prev.map((c) =>
        c.id === targetId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: Date.now(), sender: 'me', text, time: 'Agora' }
              ]
            }
          : c
      )
    );
    setChatInput('');

    // Resposta automática simulada para demonstrar o chat vivo
    setTimeout(() => {
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now() + 1,
                    sender: 'them',
                    text: 'Recebido aqui no Direct do Kroma! 🔥',
                    time: 'Agora'
                  }
                ]
              }
            : c
        )
      );
    }, 900);
  };

  const openFullVideoFromReel = (reel) => {
    setCinemaVideo(reel);
    setActiveTab('cinema');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Barra Superior de Navegação entre Protótipo e Landing Page */}
      <div className="bg-gradient-to-r from-rose-600 to-indigo-600 px-4 py-2 text-xs flex items-center justify-between">
        <span className="font-bold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Modo Protótipo Interativo — Kroma App
        </span>
        <button
          onClick={onBackToLanding}
          className="px-3 py-1 rounded-full bg-black/30 hover:bg-black/50 font-semibold transition cursor-pointer"
        >
          ← Voltar para Landing Page
        </button>
      </div>

      {/* Container Principal Estilo Mobile/App */}
      <div className="flex-1 max-w-md w-full mx-auto bg-black border-x border-zinc-800 flex flex-col relative overflow-hidden">
        {/* Header do App (exceto em Reels tela cheia) */}
        {activeTab !== 'reels' && (
          <header className="px-4 h-14 border-b border-zinc-800/90 flex items-center justify-between bg-black/90 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center">
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </div>
              <span className="font-extrabold text-lg tracking-tight">kroma</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('reels')}
                className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
              >
                Reels
              </button>
              <button
                onClick={() => setShowDirect(true)}
                aria-label="Abrir Direct"
                className="relative p-2 rounded-full hover:bg-zinc-900 transition cursor-pointer"
              >
                <Send className="w-5 h-5 text-white" />
                {totalUnread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center">
                    {totalUnread}
                  </span>
                )}
              </button>
            </div>
          </header>
        )}

        {/* CONTEÚDO DAS ABAS */}
        {activeTab === 'feed' && (
          <div className="flex-1 overflow-y-auto pb-20">
            {/* Barra de Stories */}
            <div className="px-3 py-3 border-b border-zinc-800/80 flex gap-3 overflow-x-auto">
              {STORIES_DATA.map((story, idx) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryIndex(idx)}
                  className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
                >
                  <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 group-hover:scale-105 transition">
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-black"
                    />
                    {story.isLive && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 bg-rose-600 text-[9px] font-extrabold uppercase rounded border border-black">
                        LIVE
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-zinc-300 max-w-[68px] truncate">
                    {story.user.split('.')[0]}
                  </span>
                </button>
              ))}
            </div>

            {/* Posts do Feed Híbrido */}
            <div className="divide-y divide-zinc-800/80">
              {REELS_DATA.map((item) => (
                <article key={item.id} className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.avatar}
                        alt={item.user}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">{item.user}</p>
                        <p className="text-[11px] text-zinc-400">Corte • Clique para expandir</p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        openChatWithUser(item.user.replace('@', ''), item.user, item.avatar)
                      }
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                    >
                      Mensagem
                    </button>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <p className="text-xs font-semibold text-white line-clamp-2">
                        {item.title}
                      </p>
                      <button
                        onClick={() => openFullVideoFromReel(item)}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-[11px] font-bold shadow-lg cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        Completo ({item.fullDuration})
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-zinc-300">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() =>
                          setLikedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className="flex items-center gap-1 text-xs cursor-pointer"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            likedIds[item.id] ? 'text-rose-500 fill-rose-500' : ''
                          }`}
                        />
                        <span>{item.likes}</span>
                      </button>
                      <button
                        onClick={() => openFullVideoFromReel(item)}
                        className="flex items-center gap-1 text-xs cursor-pointer"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>{item.comments}</span>
                      </button>
                      <button
                        onClick={() =>
                          openChatWithUser(item.user.replace('@', ''), item.user, item.avatar)
                        }
                        className="cursor-pointer"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                    <Bookmark className="w-5 h-5" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ABA REELS EM TELA CHEIA VERTICAL */}
        {activeTab === 'reels' && (
          <div className="flex-1 relative bg-zinc-950 flex flex-col justify-between overflow-hidden pb-16">
            <img
              src={REELS_DATA[reelIdx].image}
              alt="Reel"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90" />

            {/* Topo Reels */}
            <div className="relative z-10 p-4 flex items-center justify-between">
              <span className="font-extrabold text-lg">Reels</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setReelIdx((prev) => (prev + 1) % REELS_DATA.length)}
                  className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold cursor-pointer"
                >
                  Próximo Reel ↓
                </button>
                <button
                  onClick={() => setShowDirect(true)}
                  className="p-2 rounded-full bg-white/15 backdrop-blur-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Base Reels com Ações Laterais + Botão Vídeo Completo */}
            <div className="relative z-10 p-4 flex items-end justify-between gap-3">
              <div className="space-y-2.5 flex-1">
                <div className="flex items-center gap-2">
                  <img
                    src={REELS_DATA[reelIdx].avatar}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full border border-white"
                  />
                  <span className="text-xs font-bold">{REELS_DATA[reelIdx].user}</span>
                  <span className="px-2 py-0.5 rounded border border-white/40 text-[10px] font-semibold">
                    Seguir
                  </span>
                </div>
                <p className="text-xs text-zinc-100 leading-snug">
                  {REELS_DATA[reelIdx].title}
                </p>
                <button
                  onClick={() => openFullVideoFromReel(REELS_DATA[reelIdx])}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Assistir completo ({REELS_DATA[reelIdx].fullDuration}) • Ir para {REELS_DATA[reelIdx].timestamp}
                </button>
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-300">
                  <Music2 className="w-3.5 h-3.5" />
                  <span>{REELS_DATA[reelIdx].audio}</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 pb-2">
                <button
                  onClick={() =>
                    setLikedIds((prev) => ({
                      ...prev,
                      [REELS_DATA[reelIdx].id]: !prev[REELS_DATA[reelIdx].id]
                    }))
                  }
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <Heart
                    className={`w-7 h-7 ${
                      likedIds[REELS_DATA[reelIdx].id]
                        ? 'text-rose-500 fill-rose-500'
                        : 'text-white'
                    }`}
                  />
                  <span className="text-[11px] font-semibold">{REELS_DATA[reelIdx].likes}</span>
                </button>
                <div className="flex flex-col items-center gap-1">
                  <MessageCircle className="w-7 h-7" />
                  <span className="text-[11px] font-semibold">{REELS_DATA[reelIdx].comments}</span>
                </div>
                <button
                  onClick={() => setShowDirect(true)}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <Send className="w-6 h-6" />
                  <span className="text-[11px]">Enviar</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODO CINEMA 4K (VÍDEO COMPLETO) */}
        {activeTab === 'cinema' && (
          <div className="flex-1 overflow-y-auto pb-20 bg-[#0B0B0E]">
            <div className="relative aspect-video bg-black">
              <img
                src={cinemaVideo.image}
                alt={cinemaVideo.fullVideoTitle}
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-3 bg-gradient-to-t from-black/90 via-transparent to-black/50">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setActiveTab('feed')}
                    className="px-2.5 py-1 rounded-lg bg-black/60 text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Feed
                  </button>
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-[10px] font-bold">
                    Retomado em {cinemaVideo.timestamp} • 4K
                  </span>
                </div>
                <div>
                  <div className="w-full h-1 bg-zinc-700 rounded-full overflow-hidden mb-1">
                    <div className="w-1/3 h-full bg-rose-500" />
                  </div>
                  <div className="flex justify-between text-[10px] text-zinc-300 font-mono">
                    <span>{cinemaVideo.timestamp}</span>
                    <span>{cinemaVideo.fullDuration}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <h2 className="text-base font-bold leading-snug">{cinemaVideo.fullVideoTitle}</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={cinemaVideo.avatar}
                    alt="Creator"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold">{cinemaVideo.user}</p>
                    <p className="text-[11px] text-zinc-400">482 mil inscritos</p>
                  </div>
                </div>
                <button className="px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-bold">
                  Inscrito
                </button>
              </div>

              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                <p className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Produtos citados neste vídeo
                </p>
                <div className="flex items-center justify-between text-xs bg-black/50 p-2.5 rounded-xl">
                  <span>Microfone Condensador USB Pro</span>
                  <span className="font-bold text-white">R$ 199,90</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PERFIL DUAL */}
        {activeTab === 'profile' && (
          <div className="flex-1 overflow-y-auto pb-20 p-4 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={STORIES_DATA[0].avatar}
                alt="Perfil"
                className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
              />
              <div className="flex-1 grid grid-cols-3 text-center text-xs">
                <div>
                  <p className="font-extrabold text-sm">142</p>
                  <p className="text-zinc-400">Posts</p>
                </div>
                <div>
                  <p className="font-extrabold text-sm">482K</p>
                  <p className="text-zinc-400">Seguidores</p>
                </div>
                <div>
                  <p className="font-extrabold text-sm text-amber-400">1.2K</p>
                  <p className="text-zinc-400">Membros</p>
                </div>
              </div>
            </div>
            <div>
              <p className="font-bold text-sm">Lucas Rocha • Tech & Cinema</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Reviews 4K, bastidores e setups minimalistas.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[...STORIES_DATA, ...REELS_DATA].map((p, i) => (
                <div key={i} className="aspect-square bg-zinc-900 overflow-hidden">
                  <img src={p.image} alt="Grid" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Barra Inferior do App */}
        <nav className="h-14 border-t border-zinc-800 bg-black flex items-center justify-around px-2 absolute bottom-0 inset-x-0 z-20">
          <button
            onClick={() => setActiveTab('feed')}
            className={`p-2 cursor-pointer ${activeTab === 'feed' ? 'text-white' : 'text-zinc-500'}`}
          >
            <Home className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('reels')}
            className={`p-2 cursor-pointer ${activeTab === 'reels' ? 'text-white' : 'text-zinc-500'}`}
          >
            <Clapperboard className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('cinema')}
            className={`p-2 cursor-pointer ${activeTab === 'cinema' ? 'text-indigo-400' : 'text-zinc-500'}`}
          >
            <Film className="w-6 h-6" />
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`p-2 cursor-pointer ${activeTab === 'profile' ? 'text-white' : 'text-zinc-500'}`}
          >
            <User className="w-6 h-6" />
          </button>
        </nav>

        {/* MODAL VISUALIZADOR DE STORIES COM RESPOSTA DIRETA PARA O CHAT */}
        {activeStoryIndex !== null && (
          <div className="absolute inset-0 z-40 bg-black flex flex-col justify-between p-4">
            <img
              src={STORIES_DATA[activeStoryIndex].image}
              alt="Story"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

            {/* Barras de Progresso + Topo */}
            <div className="relative z-10 space-y-3">
              <div className="flex gap-1">
                {STORIES_DATA.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                    <div
                      className={`h-full bg-white transition-all ${
                        idx <= activeStoryIndex ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={STORIES_DATA[activeStoryIndex].avatar}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-xs font-bold">
                    {STORIES_DATA[activeStoryIndex].user}
                  </span>
                  <span className="text-[11px] text-zinc-300">
                    {STORIES_DATA[activeStoryIndex].time}
                  </span>
                </div>
                <button
                  onClick={() => setActiveStoryIndex(null)}
                  className="p-1.5 rounded-full bg-black/50 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Zonas de toque esquerda/direita para navegar Stories */}
            <div className="relative z-10 flex-1 flex">
              <div
                onClick={() =>
                  setActiveStoryIndex((prev) => (prev > 0 ? prev - 1 : STORIES_DATA.length - 1))
                }
                className="w-1/3 h-full cursor-pointer"
              />
              <div
                onClick={() =>
                  setActiveStoryIndex((prev) => (prev + 1) % STORIES_DATA.length)
                }
                className="w-2/3 h-full cursor-pointer"
              />
            </div>

            {/* Legenda + Campo de Resposta Direta (envia para o Direct!) */}
            <div className="relative z-10 space-y-3">
              <p className="text-xs bg-black/50 backdrop-blur-md p-2.5 rounded-xl">
                {STORIES_DATA[activeStoryIndex].caption}
              </p>

              {storyToast && (
                <div className="text-center text-xs font-bold py-2 px-3 rounded-xl bg-emerald-600 text-white">
                  {storyToast}
                </div>
              )}

              <form onSubmit={handleSendStoryReply} className="flex items-center gap-2">
                <input
                  type="text"
                  value={storyReply}
                  onChange={(e) => setStoryReply(e.target.value)}
                  placeholder={`Enviar mensagem para ${STORIES_DATA[activeStoryIndex].user}...`}
                  className="flex-1 bg-black/60 border border-white/30 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-zinc-300 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-full bg-gradient-to-r from-rose-500 to-indigo-600 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* MODAL DIRECT / BATE-PAPO PADRÃO INSTAGRAM */}
        {showDirect && (
          <div className="absolute inset-0 z-50 bg-black flex flex-col">
            {/* Cabeçalho Direct */}
            <div className="px-4 h-14 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDirect(false)}
                  className="p-1.5 rounded-full hover:bg-zinc-900 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <p className="text-sm font-bold flex items-center gap-1.5">
                    {activeChat.name}
                    {activeChat.online && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    )}
                  </p>
                  <p className="text-[11px] text-zinc-400">@{activeChat.user}</p>
                </div>
              </div>
              <Radio className="w-4 h-4 text-indigo-400" />
            </div>

            {/* Seletor rápido de conversas (estilo barra horizontal de mensagens) */}
            <div className="px-3 py-2.5 border-b border-zinc-800/80 flex items-center gap-2 overflow-x-auto bg-zinc-950">
              {chats.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedChatId(c.id);
                    setChats((prev) =>
                      prev.map((item) => (item.id === c.id ? { ...item, unread: 0 } : item))
                    );
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs shrink-0 border transition cursor-pointer ${
                    c.id === activeChat.id
                      ? 'bg-zinc-800 border-indigo-500 text-white font-bold'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400'
                  }`}
                >
                  <img src={c.avatar} alt={c.name} className="w-5 h-5 rounded-full object-cover" />
                  <span>{c.name.split(' ')[0]}</span>
                  {c.unread > 0 && (
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </button>
              ))}
            </div>

            {/* Histórico de Mensagens */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeChat.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col max-w-[78%] ${
                    m.sender === 'me' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  {m.storyPreview && (
                    <div className="mb-1 text-[10px] text-zinc-400 flex items-center gap-1.5">
                      <span>Respondeu ao Story</span>
                      <img
                        src={m.storyPreview}
                        alt="Story"
                        className="w-6 h-8 rounded object-cover border border-zinc-700"
                      />
                    </div>
                  )}
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'me'
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-br-sm'
                        : 'bg-zinc-800 text-zinc-100 rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">
                    {m.time}
                    {m.sender === 'me' && <CheckCheck className="w-3 h-3 text-indigo-400" />}
                  </span>
                </div>
              ))}
            </div>

            {/* Input do Chat */}
            <form
              onSubmit={handleSendDirectMessage}
              className="p-3 border-t border-zinc-800 bg-black flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Mensagem..."
                className="flex-1 bg-zinc-900 border border-zinc-700 rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-xs font-bold cursor-pointer"
              >
                Enviar
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState('landing'); // 'landing' | 'app'
  const [lang, setLang] = useState('pt-BR');
  const [demoMode, setDemoMode] = useState('clip');
  const [role, setRole] = useState('creator');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const [monthlyViews, setMonthlyViews] = useState(150000);
  const [clubMembers, setClubMembers] = useState(120);

  if (viewMode === 'app') {
    return <KromaInteractiveApp onBackToLanding={() => setViewMode('landing')} />;
  }

  const t = TRANSLATIONS[lang] || TRANSLATIONS['pt-BR'];
  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const estimatedAdSense = Math.round((monthlyViews / 1000) * t.viewRate);
  const estimatedClub = Math.round(clubMembers * t.memberPrice * 0.9);
  const estimatedShop = Math.round((monthlyViews / 1000) * t.shopRate);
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
          idioma_selecionado: `${currentLangObj.label} (${lang})`,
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
    <div
      dir={currentLangObj.dir}
      className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-rose-500 selection:text-white"
    >
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/85 backdrop-blur-md border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center shadow-sm">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-rose-500 to-indigo-600 bg-clip-text text-transparent">
              kroma
            </span>
            <span className="hidden lg:inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
              {t.beta}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#como-funciona"
              className="hidden lg:inline text-sm font-medium text-zinc-600 hover:text-zinc-900 transition"
            >
              {t.navHow}
            </a>
            <a
              href="#calculadora"
              className="hidden lg:inline text-sm font-medium text-zinc-600 hover:text-zinc-900 transition"
            >
              {t.navMonetization}
            </a>

            {/* Botão para abrir o App Completo (Direct + Stories + Reels) */}
            <button
              onClick={() => setViewMode('app')}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-xs cursor-pointer shrink-0"
            >
              <Play className="w-3 h-3 fill-white" />
              {t.navLiveApp}
            </button>

            {/* Seletor de 10 Idiomas */}
            <div className="relative inline-flex items-center">
              <Globe className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 pointer-events-none" />
              <select
                aria-label="Selecionar idioma"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-white border border-zinc-200 hover:border-zinc-300 text-zinc-800 text-xs font-semibold rounded-full pl-8 pr-6 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
              >
                {LANGUAGES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.flag} {item.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 text-[10px] text-zinc-400">
                ▼
              </span>
            </div>

            <a
              href="#waitlist"
              className="hidden sm:inline-block text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-2 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition shadow-sm shrink-0"
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-zinc-200 shadow-xs text-xs font-semibold text-zinc-700">
              <Sparkles className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
              {t.heroTitle1}{' '}
              <span className="bg-gradient-to-r from-rose-500 to-indigo-600 bg-clip-text text-transparent">
                {t.heroTitle2}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
              {t.heroSub}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:opacity-95 transition"
              >
                {t.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setViewMode('app')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-zinc-900 text-white font-semibold text-sm hover:bg-zinc-800 transition cursor-pointer shadow-sm"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                {t.ctaOpenApp}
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
              <span className="font-medium text-zinc-700">{t.creatorsJoined}</span>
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
                    {demoMode === 'cinema' ? t.demoCinemaActive : t.demoFeedActive}
                  </span>
                </div>
                <div className="flex bg-zinc-500/10 p-1 rounded-xl text-xs font-semibold">
                  <button
                    onClick={() => setDemoMode('clip')}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      demoMode === 'clip'
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    Clip
                  </button>
                  <button
                    onClick={() => setDemoMode('cinema')}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      demoMode === 'cinema'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    4K
                  </button>
                </div>
              </div>

              {demoMode === 'clip' ? (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-zinc-900 group">
                    <img
                      src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80"
                      alt="Studio"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold">
                      {t.demoClipTag}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="text-white">
                        <p className="text-xs font-medium text-zinc-300">@lucasrocha.tech</p>
                        <p className="text-sm font-bold leading-snug">{t.demoClipTitle}</p>
                      </div>
                      <button
                        onClick={() => setDemoMode('cinema')}
                        className="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white text-xs font-bold shadow-lg hover:scale-105 transition cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        {t.demoWatchFull}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 text-center">{t.demoHint}</p>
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
                          {t.demoResumed}
                        </span>
                        <span className="text-xs text-zinc-300 font-mono">4K • 60fps</span>
                      </div>
                      <div className="space-y-2">
                        <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                          <div className="w-1/3 h-full bg-gradient-to-r from-rose-500 to-indigo-500" />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-zinc-300">
                          <span>{t.demoChapter}</span>
                          <span>04:18 / 14:20</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">{t.demoStat1Label}</p>
                      <p className="font-bold text-white mt-0.5">{t.demoStat1Val}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">{t.demoStat2Label}</p>
                      <p className="font-bold text-emerald-400 mt-0.5">{t.demoStat2Val}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                      <p className="text-zinc-400">{t.demoStat3Label}</p>
                      <p className="font-bold text-indigo-400 mt-0.5">{t.demoStat3Val}</p>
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
              {t.pillarsTitle}
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base">{t.pillarsSub}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">{t.p1Title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{t.p1Desc}</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">{t.p2Title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{t.p2Desc}</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-zinc-200/80 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">{t.p3Title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{t.p3Desc}</p>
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
                  {t.calcBadge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">{t.calcTitle}</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-300">{t.calcViewsLabel}</span>
                    <span className="font-bold text-white">
                      {monthlyViews.toLocaleString()}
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
                    <span className="text-zinc-300">{t.calcMembersLabel}</span>
                    <span className="font-bold text-white">{clubMembers}</span>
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
                {t.calcEstTitle}
              </p>
              <p className="text-4xl font-extrabold text-white">
                {t.currency} {totalEstimated.toLocaleString()}
                <span className="text-sm font-normal text-zinc-400">{t.calcPerMonth}</span>
              </p>
              <div className="space-y-2 pt-2 border-t border-zinc-700 text-xs">
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-indigo-400" /> {t.calcRow1}
                  </span>
                  <span className="font-semibold">
                    {t.currency} {estimatedAdSense.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-amber-400" /> {t.calcRow2}
                  </span>
                  <span className="font-semibold">
                    {t.currency} {estimatedClub.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-rose-400" /> {t.calcRow3}
                  </span>
                  <span className="font-semibold">
                    {t.currency} {estimatedShop.toLocaleString()}
                  </span>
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
            {t.waitBadge}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">{t.waitTitle}</h2>
          <p className="text-sm text-zinc-600">{t.waitSub}</p>

          {status === 'success' ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-start space-y-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-base">{t.successTitle}</p>
                  <p className="text-xs text-emerald-700">{t.successDesc}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={copyReferral}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? t.copiedBtn : t.copyBtn}
                </button>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setEmail('');
                    setHandle('');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/50 transition cursor-pointer"
                >
                  {t.anotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleJoinWaitlist} className="space-y-4 text-start">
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
                  {t.roleCreator}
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
                  {t.roleViewer}
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  {t.handleLabel}
                </label>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder={t.handlePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t.errorMsg}</span>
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
                    {t.submittingBtn}
                  </>
                ) : (
                  <>
                    {t.submitBtn}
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
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}
