import { useState } from "react";
import { Link } from "react-router-dom";
import type { ComponentType } from "react";
import {
    Activity,
    AlignJustify,
    ArrowRight,
    BookOpen,
    Check,
    Clock,
    Download,
    Hash,
    Menu,
    Play,
    Repeat,
    Shuffle,
    Star,
    Target,
    TrendingDown,
    TrendingUp,
    X,
} from "lucide-react";
import logo1        from "../../assets/logo1.png";
import imgDashboard from "../../assets/dashboard.png";
import imgDetalhes  from "../../assets/detalhes da meta.png";
import imgCriarMeta from "../../assets/criar meta.png";
import imgLoja      from "../../assets/loja de produtos.png";
import imgPlanos    from "../../assets/planos.png";
import imgBlog      from "../../assets/blog.png";
import planejadorFin from "../../assets/docs/PlanejadorFinanceiro.pdf"

// ─── data ────────────────────────────────────────────────────────────────────
const PDF_URL = planejadorFin;

type CaixinhaType = {
    name: string;
    description: string;
    badge: "Grátis" | "Pro" | "Premium";
    Icon: ComponentType<{ className?: string }>;
    sequence?: string;
};

const CAIXINHAS: CaixinhaType[] = [
    {
        name: "Clássico",
        description: "Liberdade total. Você define o valor de cada depósito na hora, sem seguir nenhuma sequência.",
        badge: "Grátis",
        Icon: Star,
    },
    {
        name: "Crescente",
        description: "Começa pequeno e termina forte. Os valores sobem progressivamente — ideal pra construir o hábito.",
        badge: "Grátis",
        Icon: TrendingUp,
        sequence: "1 → 2 → 3 → 4...",
    },
    {
        name: "Decrescente",
        description: "O mais difícil vem primeiro. Os blocos diminuem conforme você avança — e isso parece um alívio.",
        badge: "Grátis",
        Icon: TrendingDown,
        sequence: "10 → 8 → 6 → 4...",
    },
    {
        name: "Ímpar",
        description: "Crescimento de dois em dois, começando pelo 1. Simples, constante e fácil de acompanhar.",
        badge: "Pro",
        Icon: Hash,
        sequence: "1 → 3 → 5 → 7...",
    },
    {
        name: "Par",
        description: "Só números pares. Previsível, organizado e fácil de calcular na cabeça.",
        badge: "Pro",
        Icon: AlignJustify,
        sequence: "2 → 4 → 6 → 8...",
    },
    {
        name: "Fixo",
        description: "Mesmo valor em todos os blocos. Perfeito pra quem tem renda fixa e quer automatizar o hábito.",
        badge: "Premium",
        Icon: Repeat,
        sequence: "50 → 50 → 50 → 50...",
    },
    {
        name: "Fibonacci",
        description: "A progressão da natureza aplicada às suas finanças. Crescimento orgânico, sem saltos bruscos.",
        badge: "Premium",
        Icon: Activity,
        sequence: "1 → 1 → 2 → 3 → 5 → 8...",
    },
    {
        name: "Aleatório",
        description: "Blocos embaralhados. Cada depósito é uma surpresa — ideal pra quem se entedia com rotina.",
        badge: "Premium",
        Icon: Shuffle,
    },
];

const BADGE_STYLES: Record<CaixinhaType["badge"], string> = {
    "Grátis":  "bg-slate-100 text-slate-600",
    "Pro":     "bg-blue-100 text-blue-700",
    "Premium": "bg-emerald-100 text-emerald-700",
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
            "Dashboard básico (Evolução e Você está aqui)",
            "PDF da meta",
        ],
        cta: "Criar conta grátis",
        highlighted: false,
        ctaStyle: "border border-slate-300 text-slate-800 hover:bg-slate-50",
        priceStyle: "text-slate-900",
    },
    {
        name: "Pro",
        price: "R$ 7,99",
        originalPrice: "R$ 19,99",
        discount: "60% OFF",
        priceDetail: "/mês",
        description: "Mais controle sobre como você guarda.",
        features: [
            "Tudo do Freemium",
            "Tipos Ímpar e Par desbloqueados",
            "Dashboard Completo com todos os gráficos de análise",
            "Suporte prioritário",
        ],
        cta: "Assinar o Pro",
        highlighted: false,
        ctaStyle: "bg-slate-800 text-white hover:bg-slate-900",
        priceStyle: "text-slate-900",
    },
    {
        name: "Premium",
        price: "R$ 10,99",
        originalPrice: "R$ 29,99",
        discount: "63% OFF",
        priceDetail: "/mês",
        description: "A experiência completa para chegar mais rápido.",
        features: [
            "Tudo do Pro",
            "Tipos Fixo, Fibonacci e Aleatório",
            "Blog exclusivo de educação financeira",
            "Suporte VIP 24h",
        ],
        cta: "Quero o Premium",
        highlighted: true,
        ctaStyle: "bg-emerald-600 text-white hover:bg-emerald-700",
        priceStyle: "text-emerald-700",
    },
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
            <section className="relative bg-white pt-20 pb-28 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/70 via-white to-white pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full mb-8 tracking-widest uppercase">
                                Planejamento financeiro sem complicação
                            </span>
                            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                                Suas metas financeiras merecem mais do que uma{" "}
                                <span className="text-emerald-600 italic">caixinha.</span>
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-lg">
                                O Juntos na Meta transforma qualquer objetivo em blocos alcançáveis — pra você saber exatamente o que guardar, quando guardar e quanto falta.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/auth?tab=register"
                                    className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl text-base transition-colors shadow-lg shadow-emerald-200"
                                >
                                    Criar minha conta grátis <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a href="#como-funciona"
                                    className="inline-flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-700 font-semibold px-8 py-4 rounded-xl text-base transition-colors"
                                >
                                    <Play className="h-4 w-4" /> Ver como funciona
                                </a>
                            </div>

                            <div className="flex items-center gap-8 mt-12 pt-10 border-t border-slate-100">
                                {[
                                    { value: "8",      label: "tipos de caixinha" },
                                    { value: "100%",   label: "gratuito pra começar" },
                                    { value: "< 2min", label: "pra criar a primeira meta" },
                                ].map((stat) => (
                                    <div key={stat.label} className="text-center">
                                        <p className="text-2xl font-extrabold text-slate-900">{stat.value}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src={imgDashboard}
                                alt="Dashboard do Juntos na Meta"
                                className="w-full rounded-2xl shadow-2xl shadow-slate-900/20 border border-slate-200"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PAIN ── */}
            <section className="bg-slate-900 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-white mb-4">
                            Você guarda dinheiro.<br />
                            <span className="text-emerald-400">Mas ainda não chega lá.</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            O problema não é falta de disciplina. É falta de estratégia.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                Icon: Target,
                                title: "Caixinha sem direção",
                                text: "Você vê o saldo, sente que está guardando, mas não sabe se está no caminho certo — ou quando vai chegar.",
                            },
                            {
                                Icon: TrendingDown,
                                title: "Ritmo que some",
                                text: "Nos primeiros meses vai bem. Depois a motivação cai, os depósitos diminuem e a meta fica pra depois.",
                            },
                            {
                                Icon: Clock,
                                title: "Meta que parece distante",
                                text: "R$ 10.000 na cabeça soa como um número abstrato. Sem blocos, é difícil transformar isso em ação concreta.",
                            },
                        ].map(({ Icon, title, text }) => (
                            <div key={title} className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                                <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center mb-5">
                                    <Icon className="h-6 w-6 text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                                <p className="text-slate-400 leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-emerald-400 font-semibold text-lg mt-14">
                        O Juntos na Meta foi feito pra resolver exatamente isso.
                    </p>
                </div>
            </section>

            {/* ── COMO FUNCIONA + VÍDEO ── */}
            <section id="como-funciona" className="py-24 bg-white scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
                            Como funciona o{" "}
                            <span className="text-emerald-600">Juntos na Meta</span>
                        </h2>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            Em menos de 2 minutos você cria sua primeira meta e já sabe exatamente o próximo passo.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        {[
                            { step: "01", title: "Crie sua meta",        text: "Defina um título, o valor que quer alcançar e o prazo. Simples assim." },
                            { step: "02", title: "Escolha a caixinha",   text: "Selecione o tipo de estratégia que combina com o seu jeito de guardar." },
                            { step: "03", title: "Marque cada bloco",    text: "Registre o que você guardou, bloco a bloco. Sem planilha, sem cálculo." },
                            { step: "04", title: "Acompanhe o progresso",text: "Veja exatamente quanto falta, qual o próximo bloco e quando vai chegar lá." },
                        ].map(({ step, title, text }) => (
                            <div key={step}>
                                <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center mb-5">
                                    <span className="text-white font-extrabold text-sm">{step}</span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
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
                                className="relative w-full block group bg-slate-900"
                                aria-label="Assistir vídeo demonstrativo"
                            >
                                <div className="aspect-video w-full overflow-hidden">
                                    <img
                                        src="https://img.youtube.com/vi/y6n-OvlZfGM/hqdefault.jpg"
                                        alt="Vídeo demonstrativo — Juntos na Meta"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                    <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                                        <Play className="h-8 w-8 text-white ml-1" />
                                    </div>
                                </div>
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* ── SCREENSHOTS ── */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
                            Veja o sistema por dentro
                        </h2>
                        <p className="text-slate-500 text-lg">
                            Interface limpa, intuitiva e feita para o dia a dia.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <img src={imgDashboard} alt="Dashboard — lista de metas"  className="w-full rounded-2xl shadow-md border border-slate-200" />
                        <img src={imgDetalhes}  alt="Detalhe de meta com blocos"  className="w-full rounded-2xl shadow-md border border-slate-200" />
                        <img src={imgCriarMeta} alt="Criação de nova meta"        className="w-full rounded-2xl shadow-md border border-slate-200" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <img src={imgLoja}   alt="Loja de produtos"    className="w-full rounded-2xl shadow-md border border-slate-200" />
                        <img src={imgPlanos} alt="Planos e assinaturas" className="w-full rounded-2xl shadow-md border border-slate-200" />
                    </div>
                </div>
            </section>

            {/* ── CAIXINHAS ── */}
            <section id="caixinhas" className="py-24 bg-white scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
                            8 tipos de caixinha.{" "}
                            <span className="text-emerald-600">Uma pra cada jeito de guardar.</span>
                        </h2>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            Cada pessoa tem um ritmo diferente. Por isso o sistema oferece estratégias variadas — do mais simples ao mais sofisticado.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {CAIXINHAS.map(({ name, description, badge, Icon, sequence }) => (
                            <div
                                key={name}
                                className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-50 transition-all"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                        <Icon className="h-5 w-5 text-emerald-600" />
                                    </div>
                                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_STYLES[badge]}`}>
                                        {badge}
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-slate-900 mb-1">{name}</h3>
                                {sequence && (
                                    <p className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded mb-3 inline-block">
                                        {sequence}
                                    </p>
                                )}
                                <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PLANOS ── */}
            <section id="planos" className="py-24 bg-slate-50 scroll-mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
                            Quanto vale turbinar seu progresso{" "}
                            <span className="text-emerald-600">3 meses antes?</span>
                        </h2>
                        <p className="text-slate-500 text-lg max-w-xl mx-auto">
                            Escolha o plano que combina com o seu ritmo. Cancele quando quiser.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative bg-white rounded-2xl p-8 flex flex-col border-2 transition-all ${
                                    plan.highlighted
                                        ? "border-emerald-500 shadow-xl shadow-emerald-100"
                                        : "border-slate-200 shadow-sm"
                                }`}
                            >
                                {plan.highlighted && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                                        MAIS POPULAR
                                    </span>
                                )}

                                <div className="mb-6">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                                        {"discount" in plan && plan.discount && (
                                            <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                                                {plan.discount as string}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-slate-500 text-sm mt-1">{plan.description}</p>
                                    <div className="flex flex-col mt-4">
                                        {"originalPrice" in plan && plan.originalPrice && (
                                            <span className="text-slate-400 text-base line-through">
                                                {plan.originalPrice as string}
                                                <span className="text-xs ml-1">{plan.priceDetail}</span>
                                            </span>
                                        )}
                                        <div className="flex items-baseline gap-1">
                                            <span className={`text-4xl font-extrabold ${plan.priceStyle}`}>
                                                {plan.price}
                                            </span>
                                            <span className="text-slate-400 text-sm">{plan.priceDetail}</span>
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                                            <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to="/auth?tab=register"
                                    className={`w-full text-center py-3 rounded-xl font-bold text-sm transition-colors ${plan.ctaStyle}`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-xs text-slate-400 mt-10">
                        Pagamento seguro via Stripe · Cancele a qualquer momento sem multa
                    </p>
                </div>
            </section>

            {/* ── BLOG PREMIUM ── */}
            <section className="py-24 bg-emerald-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="inline-block bg-emerald-700 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-full mb-6 tracking-widest uppercase">
                                Exclusivo Premium
                            </span>
                            <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
                                Mais do que metas.{" "}
                                <span className="text-emerald-400">Conteúdo que te ajuda a crescer.</span>
                            </h2>
                            <p className="text-emerald-200 text-lg leading-relaxed mb-8">
                                Assinantes Premium têm acesso ao blog exclusivo com artigos sobre educação financeira, renda extra, investimentos e estratégias para construir uma vida financeira sólida — novo conteúdo toda semana.
                            </p>
                            <ul className="space-y-3 mb-10">
                                {[
                                    "Educação financeira descomplicada",
                                    "Estratégias de renda extra",
                                    "Investimentos para iniciantes",
                                    "Como acelerar suas metas",
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-3 text-emerald-100 text-sm">
                                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/auth?tab=register"
                                className="inline-flex items-center gap-2 bg-white text-emerald-900 font-bold px-8 py-4 rounded-xl hover:bg-emerald-50 transition-colors shadow-lg"
                            >
                                <BookOpen className="h-4 w-4" /> Quero o Premium
                            </Link>
                        </div>

                        <div>
                            <img
                                src={imgBlog}
                                alt="Blog exclusivo Premium — Juntos na Meta"
                                className="w-full rounded-2xl shadow-xl border border-emerald-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PDF GRATUITO ── */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-14">
                        <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Download className="h-8 w-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
                            Comece antes mesmo de criar sua conta.
                        </h2>
                        <p className="text-slate-600 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                            Baixe grátis um PDF completo com sua primeira meta financeira — e entenda de primeira mão como os blocos vão transformar o seu jeito de guardar dinheiro.
                        </p>
                        {PDF_URL ? (
                            <a
                                href={PDF_URL}
                                download
                                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-base transition-colors shadow-lg shadow-emerald-200"
                            >
                                <Download className="h-5 w-5" /> Baixar guia grátis
                            </a>
                        ) : (
                            <div className="inline-flex items-center gap-2 bg-emerald-200 text-emerald-700 font-bold px-10 py-4 rounded-xl text-base cursor-default">
                                <Download className="h-5 w-5" /> Disponível em breve
                            </div>
                        )}
                        <p className="text-xs text-slate-400 mt-4">Sem cadastro · Sem email · Sem enrolação.</p>
                    </div>
                </div>
            </section>

            {/* ── CTA FINAL ── */}
            <section className="py-28 bg-slate-900">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-5xl font-extrabold text-white mb-6 leading-tight">
                        Chega de guardar<br />sem direção.
                    </h2>
                    <p className="text-slate-400 text-xl max-w-xl mx-auto mb-10 leading-relaxed">
                        Crie sua conta agora e comece com sua primeira meta em menos de 2 minutos. Grátis, sem cartão de crédito.
                    </p>
                    <Link
                        to="/auth?tab=register"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-14 py-5 rounded-xl text-lg transition-colors shadow-xl"
                    >
                        Criar minha conta grátis <ArrowRight className="h-5 w-5" />
                    </Link>
                    <p className="text-slate-500 text-sm mt-6">
                        Já tem conta?{" "}
                        <Link to="/auth" className="text-emerald-400 hover:underline">
                            Entrar
                        </Link>
                    </p>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="bg-white border-t border-slate-100 py-8">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <Link to="/" className="flex items-center h-10">
                        <img src={logo1} alt="Juntos na Meta" className="h-14 w-auto object-contain" />
                    </Link>
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} Juntos na Meta · Todos os direitos reservados
                    </p>
                    <div className="flex items-center gap-6 text-sm text-slate-500">
                        <a href="#" className="hover:text-emerald-600 transition-colors">Termos de uso</a>
                        <a href="#" className="hover:text-emerald-600 transition-colors">Privacidade</a>
                        <Link to="/auth" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                            Entrar
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};
