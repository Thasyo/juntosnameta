import { useState } from "react";
import { Link } from "react-router-dom";
import type { ComponentType } from "react";
import {
    Activity, AlignJustify, ArrowRight, BarChart2, BookOpen,
    Check, Clock, Download, FileText, Hash, Menu, Play, Repeat,
    Shuffle, Star, Target, TrendingDown, TrendingUp, Trophy, Wallet, X,
} from "lucide-react";
import logo1        from "../../assets/logo1.png";
import logo2        from "../../assets/logo2.png";
import imgDashboard from "../../assets/dashboard.png";
import imgDetalhes  from "../../assets/detalhes da meta.png";
import imgCriarMeta from "../../assets/criar meta.png";
import imgLoja      from "../../assets/loja de produtos.png";
import imgPlanos    from "../../assets/planos.png";
import imgBlog      from "../../assets/blog.png";
import planejadorFin from "../../assets/docs/PlanejadorFinanceiro.pdf";

// GIFs — adicione os arquivos em src/assets/ e atualize os imports:
// import gifDashboard from "../../assets/demo-dashboard.gif";
// import gifDetalhes  from "../../assets/demo-detalhes.gif";
// import gifCriarMeta from "../../assets/demo-criar-meta.gif";
// import gifLoja      from "../../assets/demo-loja.gif";
// import gifPlanos    from "../../assets/demo-planos.gif";
// import gifBlog      from "../../assets/demo-blog.gif";

const PDF_URL = planejadorFin;

// ─── helpers ─────────────────────────────────────────────────────────────────

function SectionLabel({ index, text }: { index: string; text: string }) {
    return (
        <div className="flex items-center gap-3 mb-10">
            <div className="w-6 h-px bg-emerald-500" />
            <span className="text-emerald-600 text-[11px] font-bold tracking-[0.25em] uppercase font-mono">
                [{index}] {text}
            </span>
        </div>
    );
}

function SectionLabelDark({ index, text }: { index: string; text: string }) {
    return (
        <div className="flex items-center gap-3 mb-10">
            <div className="w-6 h-px bg-emerald-600" />
            <span className="text-emerald-500 text-[11px] font-bold tracking-[0.25em] uppercase font-mono">
                [{index}] {text}
            </span>
        </div>
    );
}

const CAIXINHA_BARS: Record<string, { h: number[]; filled: number }> = {
    "Clássico":    { h: [30, 50, 20, 60, 40, 35, 55, 25], filled: 3 },
    "Crescente":   { h: [12, 25, 37, 50, 62, 75, 87, 100], filled: 4 },
    "Decrescente": { h: [100, 87, 75, 62, 50, 37, 25, 12], filled: 4 },
    "Ímpar":       { h: [15, 45, 75, 100, 15, 45, 75, 100], filled: 3 },
    "Par":         { h: [25, 75, 25, 75, 25, 75, 25, 75], filled: 3 },
    "Fixo":        { h: [60, 60, 60, 60, 60, 60, 60, 60], filled: 4 },
    "Fibonacci":   { h: [10, 10, 20, 30, 50, 80, 30, 10], filled: 4 },
    "Aleatório":   { h: [45, 80, 15, 65, 30, 90, 50, 20], filled: 3 },
};

function CaixinhaBar({ name }: { name: string }) {
    const data = CAIXINHA_BARS[name];
    if (!data) return null;
    return (
        <div className="flex items-end gap-1 h-10 mb-4">
            {data.h.map((h, i) => (
                <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-[2px] ${i < data.filled ? "bg-emerald-400" : "bg-slate-200"}`}
                />
            ))}
        </div>
    );
}

// ─── data ────────────────────────────────────────────────────────────────────

type CaixinhaType = {
    name: string;
    description: string;
    badge: "Grátis" | "Pro" | "Premium";
    Icon: ComponentType<{ className?: string }>;
    sequence?: string;
};

const CAIXINHAS: CaixinhaType[] = [
    { name: "Clássico",    description: "O valor de cada depósito definido sem estresse, seguindo a sequência básica. Ideal pra quem prefere flexibilidade.", badge: "Grátis",  Icon: Star },
    { name: "Crescente",   description: "Começa pequeno e termina forte. Ideal pra construir o hábito.", badge: "Grátis",  Icon: TrendingUp,   sequence: "1 → 2 → 3 → 4 …" },
    { name: "Decrescente", description: "O mais difícil vem primeiro — depois é só alívio.", badge: "Grátis",  Icon: TrendingDown, sequence: "10 → 8 → 6 → 4 …" },
    { name: "Ímpar",       description: "Crescimento de dois em dois, começando pelo 1. Simples e constante.", badge: "Pro",     Icon: Hash,         sequence: "1 → 3 → 5 → 7 …" },
    { name: "Par",         description: "Só números pares. Previsível, organizado e fácil de calcular.", badge: "Pro",     Icon: AlignJustify, sequence: "2 → 4 → 6 → 8 …" },
    { name: "Fixo",        description: "Mesmo valor em todos os blocos. Perfeito pra renda fixa e automação.", badge: "Premium", Icon: Repeat,       sequence: "50 → 50 → 50 → 50 …" },
    { name: "Fibonacci",   description: "A progressão da natureza aplicada às suas finanças. Crescimento orgânico.", badge: "Premium", Icon: Activity,     sequence: "1 → 1 → 2 → 3 → 5 → 8 …" },
    { name: "Aleatório",   description: "Blocos embaralhados. Cada depósito é uma surpresa — ideal pra quem se entedia com rotina.", badge: "Premium", Icon: Shuffle },
];

const BADGE_STYLES: Record<CaixinhaType["badge"], string> = {
    "Grátis":  "bg-slate-100 text-slate-500",
    "Pro":     "bg-blue-50 text-blue-600",
    "Premium": "bg-emerald-50 text-emerald-600",
};

const PLANS = [
    {
        name: "Freemium",
        price: "Grátis",
        priceDetail: "para sempre",
        description: "Comece sem cartão, sem compromisso.",
        features: [
            "Criação ilimitada de metas",
            "Acompanhamento de progresso",
            "3 tipos de caixinha (Clássico, Crescente e Decrescente)",
            "Dashboard com gráfico de evolução e progresso geral",
            "PDF da meta",
            "Blog com conteúdo de educação financeira",
        ],
        cta: "Criar conta grátis",
        dark: false,
        popular: false,
    },
    {
        name: "Pro",
        price: "R$ 7,99",
        originalPrice: "R$ 19,99",
        discount: "-60%",
        priceDetail: "/mês",
        description: "Mais controle sobre como você guarda.",
        features: [
            "Tudo do Freemium",
            "Tipos de caixinha Ímpar e Par desbloqueados",
            "Dashboard completo: distribuição, comparação e histórico",
            "Suporte prioritário",
        ],
        cta: "Assinar o Pro",
        dark: false,
        popular: false,
    },
    {
        name: "Premium",
        price: "R$ 10,99",
        originalPrice: "R$ 29,99",
        discount: "-63%",
        priceDetail: "/mês",
        description: "A experiência completa para chegar mais rápido.",
        features: [
            "Tudo do Pro",
            "Tipos de caixinha Fixo, Fibonacci e Aleatório desbloqueados",
            "Suporte VIP 24h",
        ],
        cta: "Quero o Premium",
        dark: true,
        popular: true,
    },
];

const STEPS = [
    { label: "Passo 01", title: "Crie sua meta",          text: "Defina título, valor que quer alcançar e prazo. Simples assim.", Icon: Target },
    { label: "Passo 02", title: "Escolha a caixinha",     text: "Selecione a estratégia que combina com o seu jeito de guardar.", Icon: AlignJustify },
    { label: "Passo 03", title: "Marque cada bloco",      text: "Registre o que guardou, bloco a bloco. Sem cálculo na cabeça.", Icon: Check },
    { label: "Passo 04", title: "Acompanhe o progresso",  text: "Veja quanto falta, qual o próximo bloco e quando vai chegar lá.", Icon: BarChart2 },
];

// ─── component ───────────────────────────────────────────────────────────────

export const LandingPage = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [videoStarted, setVideoStarted] = useState(false);

    return (
        <div className="min-h-screen bg-white font-sans">

            {/* ── NAV ── */}
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center h-16">
                        <img src={logo1} alt="Juntos na Meta" className="h-20 w-auto object-contain" />
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <a href="#como-funciona" className="hover:text-emerald-600 transition-colors">Como funciona</a>
                        <a href="#caixinhas"     className="hover:text-emerald-600 transition-colors">Caixinhas</a>
                        <a href="#planos"        className="hover:text-emerald-600 transition-colors">Planos</a>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/auth" className="text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors px-4 py-2">
                            Entrar
                        </Link>
                        <Link to="/auth?tab=register" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors">
                            Começar grátis
                        </Link>
                    </div>

                    <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(v => !v)}>
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-4">
                        <a href="#como-funciona" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700">Como funciona</a>
                        <a href="#caixinhas"     onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700">Caixinhas</a>
                        <a href="#planos"        onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-slate-700">Planos</a>
                        <div className="flex gap-3 pt-2 border-t border-slate-100">
                            <Link to="/auth" className="flex-1 text-center border border-slate-300 text-slate-800 text-sm font-semibold py-2.5 rounded-lg">Entrar</Link>
                            <Link to="/auth?tab=register" className="flex-1 text-center bg-emerald-600 text-white text-sm font-bold py-2.5 rounded-lg">Começar grátis</Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* ── HERO ── */}
            <section className="relative bg-slate-50 pt-20 pb-28 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.07)_0%,_transparent_55%)] pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Left — headline + CTAs */}
                        <div>
                            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.08] mb-6 tracking-tight">
                                Transforme<br />
                                qualquer meta<br />
                                em{" "}
                                <span className="text-emerald-600 italic">blocos</span>{" "}
                                que<br />
                                você{" "}
                                <span className="text-emerald-600 italic">conquista.</span>
                            </h1>
                            <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg">
                                Defina o objetivo, escolha a estratégia, marque cada bloco. O Juntos na Meta torna qualquer sonho financeiro alcançável —{" "}
                                <strong>sem cálculo na cabeça.</strong>
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/auth?tab=register"
                                    className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-8 py-4 rounded-xl text-base transition-colors shadow-lg shadow-emerald-200"
                                >
                                    Criar minha conta grátis <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href="#como-funciona"
                                    className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 font-semibold px-8 py-4 rounded-xl text-base transition-colors"
                                >
                                    <Play className="h-4 w-4 fill-slate-700" /> Ver como funciona
                                </a>
                            </div>
                        </div>

                        {/* Right — layout responsivo */}
                        <div>

                            {/* ── MOBILE: logo + grade de cards ── */}
                            <div className="lg:hidden flex flex-col items-center gap-8">
                                <div className="relative flex items-center justify-center w-[200px] h-[200px]">
                                    <div className="absolute w-[160px] h-[160px] rounded-full border-2 border-dashed border-emerald-300/50 pointer-events-none animate-spin-slow" />
                                    <div className="absolute w-[200px] h-[200px] rounded-full border border-emerald-100/60 pointer-events-none" />
                                    <img src={logo2} alt="Juntos na Meta" className="relative z-10 w-28 h-28 object-contain drop-shadow-xl" />
                                </div>
                                <div className="grid grid-cols-2 gap-3 w-full">
                                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-3 flex items-center gap-2" style={{ animation: "float 3.2s ease-in-out infinite" }}>
                                        <div className="w-7 h-7 rounded-full bg-violet-500 flex items-center justify-center shrink-0"><Wallet className="h-4 w-4 text-white" /></div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-xs leading-tight">Blocos no seu bolso</p>
                                            <p className="text-violet-600 text-[10px] font-bold">Desde R$ 1</p>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-3 flex items-center gap-2" style={{ animation: "float 4s ease-in-out infinite 0.3s" }}>
                                        <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0"><Target className="h-4 w-4 text-emerald-600" /></div>
                                        <p className="font-semibold text-slate-800 text-xs leading-tight">8 tipos de caixinha</p>
                                    </div>
                                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-3 flex items-center gap-2" style={{ animation: "float 3.8s ease-in-out infinite 0.6s" }}>
                                        <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><BarChart2 className="h-4 w-4 text-blue-600" /></div>
                                        <p className="font-semibold text-slate-800 text-xs leading-tight">Gráficos de progresso</p>
                                    </div>
                                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-3 flex items-center gap-2" style={{ animation: "float 3.5s ease-in-out infinite 1.1s" }}>
                                        <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center shrink-0"><FileText className="h-4 w-4 text-orange-500" /></div>
                                        <p className="font-semibold text-slate-800 text-xs leading-tight">PDF da sua meta</p>
                                    </div>
                                    <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-3 flex items-center justify-center gap-2" style={{ animation: "float 3.6s ease-in-out infinite 0.9s" }}>
                                        <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center shrink-0"><Trophy className="h-4 w-4 text-amber-500" /></div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-xs leading-tight">Conquiste seus objetivos</p>
                                            <p className="text-slate-500 text-[10px]">bloco a bloco</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── DESKTOP: orbit layout ── */}
                            <div className="hidden lg:flex relative items-center justify-center min-h-[460px]">
                                <div className="absolute w-[160px] h-[160px] rounded-full border-2 border-dashed border-emerald-300/50 pointer-events-none animate-spin-slow" />
                                <div className="absolute w-[280px] h-[280px] rounded-full border border-emerald-100/60 pointer-events-none" />
                                <div className="absolute w-[420px] h-[420px] rounded-full border border-slate-200/50 pointer-events-none" />

                                <img src={logo2} alt="Juntos na Meta" className="relative z-10 w-40 h-40 object-contain drop-shadow-xl" />

                                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3 whitespace-nowrap" style={{ animation: "float 3.2s ease-in-out infinite" }}>
                                    <div className="w-7 h-7 rounded-full bg-violet-500 flex items-center justify-center shrink-0"><Wallet className="h-4 w-4 text-white" /></div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-xs">Blocos no seu bolso</p>
                                        <p className="text-violet-600 text-xs font-bold">Desde R$ 1 por depósito</p>
                                    </div>
                                </div>

                                <div className="absolute top-1/2 -translate-y-1/2 -right-4 z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3" style={{ animation: "float 3.8s ease-in-out infinite 0.6s" }}>
                                    <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><BarChart2 className="h-4 w-4 text-blue-600" /></div>
                                    <p className="font-semibold text-slate-800 text-xs">Gráficos de progresso</p>
                                </div>

                                <div className="absolute bottom-12 right-4 z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3" style={{ animation: "float 3.5s ease-in-out infinite 1.1s" }}>
                                    <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center shrink-0"><FileText className="h-4 w-4 text-orange-500" /></div>
                                    <p className="font-semibold text-slate-800 text-xs">PDF da sua meta</p>
                                </div>

                                <div className="absolute top-1/3 -left-4 z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3" style={{ animation: "float 4s ease-in-out infinite 0.3s" }}>
                                    <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0"><Target className="h-4 w-4 text-emerald-600" /></div>
                                    <p className="font-semibold text-slate-800 text-xs">8 tipos de caixinha</p>
                                </div>

                                <div className="absolute bottom-8 left-4 z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-3" style={{ animation: "float 3.6s ease-in-out infinite 0.9s" }}>
                                    <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center shrink-0"><Trophy className="h-4 w-4 text-amber-500" /></div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-xs">Conquiste seus objetivos</p>
                                        <p className="text-slate-500 text-xs">bloco a bloco</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PAIN ── */}
            <section className="bg-slate-950 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionLabelDark index="01" text="O PROBLEMA" />
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight max-w-2xl">
                        Você guarda dinheiro.<br />
                        Mas <span className="text-emerald-400 italic">ainda não chega lá.</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-14 max-w-xl">
                        Não é falta de disciplina. É falta de estratégia. Sem direção, qualquer caminho parece longo demais.
                    </p>

                    <div className="grid md:grid-cols-3 gap-5">
                        {[
                            { idx: "01", Icon: Target,      title: "Caixinha sem direção",    text: "Você vê o saldo, sente que está guardando, mas não sabe se está no caminho certo — ou quando vai chegar." },
                            { idx: "02", Icon: TrendingDown, title: "Ritmo que some",          text: "Os primeiros meses vão bem. Depois a motivação cai, os depósitos diminuem e a meta fica pra depois." },
                            { idx: "03", Icon: Clock,        title: "Meta que parece distante", text: "R$ 10.000 na cabeça soa abstrato. Sem blocos é difícil transformar isso em ação concreta na rotina." },
                        ].map(({ idx, Icon, title, text }) => (
                            <div key={idx} className="bg-slate-900 rounded-2xl p-7 border border-slate-800">
                                <p className="text-emerald-600 text-xs font-mono font-bold mb-5">// {idx}</p>
                                <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-900 flex items-center justify-center mb-5">
                                    <Icon className="h-5 w-5 text-emerald-400" />
                                </div>
                                <h3 className="text-base font-bold text-white mb-3">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Barra de destaque — mais ênfase */}
                    <div className="mt-10 rounded-2xl bg-emerald-950/60 border border-emerald-900/60 px-8 py-5 flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-1 h-8 bg-emerald-500 rounded-full shrink-0" />
                            <p className="text-slate-200 text-base font-semibold">
                                O Juntos na Meta foi feito pra resolver exatamente isso.
                            </p>
                        </div>
                        <p className="text-emerald-500 text-sm font-mono font-bold tracking-widest">
                            — blocos. ritmo. clareza.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── COMO FUNCIONA ── */}
            <section id="como-funciona" className="py-24 bg-slate-50 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionLabel index="02" text="COMO FUNCIONA" />
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
                        Em <span className="text-emerald-600 italic">2 minutos</span> sua primeira<br />
                        meta já tem direção e ritmo.
                    </h2>
                    <p className="text-slate-500 text-lg mb-16 max-w-lg">
                        Crie, escolha a estratégia, marque bloco a bloco. Sem cálculo na cabeça.
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        {STEPS.map(({ label, title, text, Icon }) => (
                            <div key={label}>
                                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4">
                                    <Icon className="h-5 w-5 text-emerald-700" />
                                </div>
                                <span className="inline-block text-emerald-700 text-[11px] font-bold tracking-wider bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full mb-3">
                                    {label}
                                </span>
                                <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                        {videoStarted ? (
                            <div className="relative h-0 pb-[56.25%]">
                                <iframe
                                    src="https://www.youtube.com/embed/y6n-OvlZfGM?autoplay=1"
                                    title="Juntos na Meta — Como funciona"
                                    className="absolute top-0 left-0 w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        ) : (
                            <button
                                onClick={() => setVideoStarted(true)}
                                className="relative w-full block group bg-slate-950"
                                aria-label="Assistir vídeo demonstrativo"
                            >
                                <div className="aspect-video w-full overflow-hidden">
                                    <img
                                        src="https://img.youtube.com/vi/y6n-OvlZfGM/hqdefault.jpg"
                                        alt="Vídeo demonstrativo — Juntos na Meta"
                                        className="w-full h-full object-cover opacity-70"
                                    />
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 group-hover:bg-white/20 transition-colors">
                                        <Play className="h-5 w-5 text-white fill-white" />
                                        <span className="text-white text-sm font-semibold">Ver demonstração</span>
                                    </div>
                                </div>
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* ── SCREENSHOTS / GIFs ── */}
            {/* TODO: substitua cada src por um GIF gravado da tela quando disponível */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-14">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Veja o sistema por dentro</h2>
                        <p className="text-slate-500 text-base">Interface limpa, intuitiva e feita para o dia a dia.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-5">
                        {/* Dashboard — idealmente: gifDashboard */}
                        <img src={imgDashboard} alt="Dashboard — suas caixinhas" className="w-full rounded-2xl shadow-sm border border-slate-200" />
                        {/* Detalhes da meta — idealmente: gifDetalhes */}
                        <img src={imgDetalhes}  alt="Detalhes da meta com blocos" className="w-full rounded-2xl shadow-sm border border-slate-200" />
                        {/* Criar meta — idealmente: gifCriarMeta */}
                        <img src={imgCriarMeta} alt="Criação de nova meta" className="w-full rounded-2xl shadow-sm border border-slate-200" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-5 mt-5">
                        {/* Loja — idealmente: gifLoja */}
                        <img src={imgLoja}   alt="Loja de produtos" className="w-full rounded-2xl shadow-sm border border-slate-200" />
                        {/* Planos — idealmente: gifPlanos */}
                        <img src={imgPlanos} alt="Planos e assinaturas" className="w-full rounded-2xl shadow-sm border border-slate-200" />
                    </div>
                </div>
            </section>

            {/* ── CAIXINHAS ── */}
            <section id="caixinhas" className="py-24 bg-slate-50 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionLabel index="03" text="8 TIPOS DE CAIXINHA" />
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
                        Uma estratégia{" "}
                        <span className="text-emerald-600 italic">pra cada jeito</span><br />
                        de guardar.
                    </h2>
                    <p className="text-slate-500 text-lg mb-14 max-w-xl">
                        Do mais simples ao mais sofisticado. Cada pessoa tem um ritmo — escolha o seu.
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {CAIXINHAS.map(({ name, description, badge, sequence }, idx) => (
                            <div
                                key={name}
                                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-200 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${BADGE_STYLES[badge]}`}>
                                        {badge === "Grátis" ? "GRÁTIS" : badge.toUpperCase()}
                                    </span>
                                    <span className="text-slate-300 text-xs font-mono">_{String(idx + 1).padStart(2, "0")}</span>
                                </div>
                                <CaixinhaBar name={name} />
                                <h3 className="text-sm font-bold text-slate-900 mb-1">{name}</h3>
                                {sequence && (
                                    <span className="inline-block text-[11px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded mb-2">
                                        {sequence}
                                    </span>
                                )}
                                <p className="text-xs text-slate-500 leading-relaxed mt-1">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PLANOS ── */}
            <section id="planos" className="py-24 bg-white scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionLabel index="04" text="PLANOS" />
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
                        Quanto vale ter<br />
                        mais controle{" "}
                        <span className="text-emerald-600 italic">sobre seu dinheiro?</span>
                    </h2>
                    <p className="text-slate-500 text-lg mb-14 max-w-xl">
                        Escolha o plano que combina com seu ritmo. Cancele quando quiser.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
                        {PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative rounded-2xl p-8 flex flex-col border transition-all ${
                                    plan.dark
                                        ? "bg-slate-950 border-slate-800 shadow-xl"
                                        : "bg-white border-slate-200 shadow-sm hover:shadow-md"
                                }`}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-3 left-6 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                                        ★ MAIS POPULAR
                                    </span>
                                )}

                                <div className="mb-6">
                                    <h3 className={`text-xl font-bold mb-1 ${plan.dark ? "text-white" : "text-slate-900"}`}>
                                        {plan.name}
                                    </h3>
                                    <p className={`text-sm ${plan.dark ? "text-slate-400" : "text-slate-500"}`}>
                                        {plan.description}
                                    </p>
                                    <div className="flex flex-col mt-5">
                                        {"originalPrice" in plan && plan.originalPrice && (
                                            <div className="flex items-center gap-2">
                                                <span className={`text-sm line-through ${plan.dark ? "text-slate-500" : "text-slate-400"}`}>
                                                    {plan.originalPrice}
                                                    <span className="text-xs ml-0.5">{plan.priceDetail}</span>
                                                </span>
                                                {"discount" in plan && plan.discount && (
                                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${plan.dark ? "bg-slate-800 text-emerald-400" : "bg-slate-100 text-slate-600"}`}>
                                                        {plan.discount}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                        <div className="flex items-baseline gap-1 mt-1">
                                            <span className={`text-4xl font-extrabold ${plan.dark ? "text-white" : "text-slate-900"}`}>
                                                {plan.price}
                                            </span>
                                            <span className={`text-sm ${plan.dark ? "text-slate-400" : "text-slate-400"}`}>
                                                {plan.priceDetail}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-sm">
                                            <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.dark ? "text-emerald-400" : "text-emerald-500"}`} />
                                            <span className={plan.dark ? "text-slate-300" : "text-slate-600"}>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to="/auth?tab=register"
                                    className={`w-full text-center py-3 rounded-xl font-bold text-sm transition-colors ${
                                        plan.dark
                                            ? "bg-emerald-500 hover:bg-emerald-400 text-white"
                                            : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                                    }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs text-slate-400 mt-8">
                        Pagamento seguro via Stripe · Cancele a qualquer momento sem multa
                    </p>
                </div>
            </section>

            {/* ── BLOG ── */}
            {/* TODO: substitua imgBlog pelo GIF gravado da tela do blog quando disponível */}
            <section className="bg-slate-950 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <SectionLabelDark index="05" text="INCLUÍDO EM TODOS OS PLANOS" />
                            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                                Mais que metas.<br />
                                <span className="text-emerald-400 italic">Conteúdo</span> pra<br />
                                crescer.
                            </h2>
                            <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-sm">
                                Todo usuário cadastrado tem acesso ao blog com artigos sobre educação financeira, renda extra, investimentos e estratégias para construir uma vida financeira sólida.
                            </p>
                            <ul className="space-y-3 mb-10">
                                {[
                                    "Educação financeira descomplicada",
                                    "Estratégias de renda extra",
                                    "Investimentos para iniciantes",
                                    "Como acelerar suas metas",
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-slate-300 text-sm">
                                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/auth?tab=register"
                                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-7 py-3.5 rounded-xl transition-colors"
                            >
                                <BookOpen className="h-4 w-4" /> Criar conta grátis
                            </Link>
                        </div>

                        {/* Blog GIF / screenshot */}
                        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
                            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
                                <span className="text-slate-400 text-xs font-medium">Blog Financeiro</span>
                                <span className="text-slate-600 text-[11px] font-mono">+novo conteúdo toda semana</span>
                            </div>
                            {/* GIF do blog — troque imgBlog por gifBlog quando disponível */}
                            <img
                                src={imgBlog}
                                alt="Blog de educação financeira — Juntos na Meta"
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PDF GRATUITO ── */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-14">
                        <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Download className="h-7 w-7 text-white" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
                            Comece antes mesmo de criar sua conta.
                        </h2>
                        <p className="text-slate-500 text-base max-w-md mx-auto mb-8 leading-relaxed">
                            Baixe grátis um PDF completo com sua primeira meta financeira e veja como os blocos funcionam na prática.
                        </p>
                        {PDF_URL ? (
                            <a
                                href={PDF_URL}
                                download
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-base transition-colors"
                            >
                                <Download className="h-5 w-5" /> Baixar guia grátis
                            </a>
                        ) : (
                            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 font-bold px-10 py-4 rounded-xl text-base cursor-default">
                                <Download className="h-5 w-5" /> Disponível em breve
                            </div>
                        )}
                        <p className="text-xs text-slate-400 mt-4">Sem cadastro · Sem email · Sem enrolação.</p>
                    </div>
                </div>
            </section>

            {/* ── CTA FINAL ── */}
            <section className="py-28 bg-slate-950">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <h2 className="text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1]">
                        Chega de guardar{" "}
                        <span className="text-emerald-400 italic">sem direção.</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
                        Crie sua conta agora e comece sua primeira meta em menos de 2 minutos. Grátis, sem cartão de crédito.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/auth?tab=register"
                            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-10 py-4 rounded-xl text-base transition-colors"
                        >
                            Criar minha conta grátis <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="#planos"
                            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-10 py-4 rounded-xl text-base transition-colors"
                        >
                            Ver planos
                        </a>
                    </div>
                    <p className="text-slate-600 text-sm mt-6">
                        Já tem conta?{" "}
                        <Link to="/auth" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                            Entrar →
                        </Link>
                    </p>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-slate-950 border-t border-slate-800 py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                        <div>
                            <Link to="/" className="flex items-center h-10 mb-4">
                                <img src={logo1} alt="Juntos na Meta" className="h-14 w-auto object-contain" />
                            </Link>
                            <p className="text-slate-500 text-sm leading-relaxed max-w-[200px]">
                                Transforme suas metas financeiras em blocos alcançáveis — e chegue lá antes do que imagina.
                            </p>
                            <div className="mt-5 inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5 text-[10px] text-slate-500 font-mono">
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                                online · 100% br
                            </div>
                        </div>

                        <div>
                            <p className="text-slate-600 text-[11px] font-bold tracking-[0.2em] uppercase mb-5">Produto</p>
                            <ul className="space-y-3 text-sm text-slate-500">
                                <li><a href="#como-funciona" className="hover:text-emerald-400 transition-colors">Como funciona</a></li>
                                <li><a href="#caixinhas"     className="hover:text-emerald-400 transition-colors">Caixinhas</a></li>
                                <li><a href="#planos"        className="hover:text-emerald-400 transition-colors">Planos</a></li>
                                <li><Link to="/auth?tab=register" className="hover:text-emerald-400 transition-colors">Criar conta</Link></li>
                            </ul>
                        </div>

                        <div>
                            <p className="text-slate-600 text-[11px] font-bold tracking-[0.2em] uppercase mb-5">Conteúdo</p>
                            <ul className="space-y-3 text-sm text-slate-500">
                                <li><Link to="/auth" className="hover:text-emerald-400 transition-colors">Blog</Link></li>
                                <li><Link to="/auth" className="hover:text-emerald-400 transition-colors">Educação financeira</Link></li>
                                <li><Link to="/auth" className="hover:text-emerald-400 transition-colors">Renda extra</Link></li>
                                <li><Link to="/auth" className="hover:text-emerald-400 transition-colors">Investimentos</Link></li>
                            </ul>
                        </div>

                        <div>
                            <p className="text-slate-600 text-[11px] font-bold tracking-[0.2em] uppercase mb-5">Empresa</p>
                            <ul className="space-y-3 text-sm text-slate-500">
                                <li><a href="#" className="hover:text-emerald-400 transition-colors">Sobre</a></li>
                                <li><a href="#" className="hover:text-emerald-400 transition-colors">Suporte</a></li>
                                <li><a href="#" className="hover:text-emerald-400 transition-colors">Termos de uso</a></li>
                                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacidade</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-slate-700 text-xs">
                            © {new Date().getFullYear()} Juntos na Meta · Todos os direitos reservados
                        </p>
                        <Link to="/auth" className="text-emerald-600 text-xs font-semibold hover:text-emerald-400 transition-colors">
                            Entrar na conta →
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};
