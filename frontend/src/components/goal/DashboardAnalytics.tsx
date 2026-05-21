import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";
import { format, subMonths, isAfter, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ArrowDownCircle, ArrowUpCircle, TrendingUp } from "lucide-react";
import type { GoalAnalytics } from "../../hooks/goal/useGoalAnalytics";
import { useEffectiveTier } from "../../hooks/useEffectiveTier";

const GOAL_COLORS = [
    "#10b981", "#6366f1", "#f59e0b", "#3b82f6", "#ef4444",
    "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#84cc16",
];

type TimeRange = "3m" | "6m" | "12m" | "all";

const formatBRL = (value: number) =>
    new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);

const formatBRLCompact = (value: number) => {
    if (value >= 1000) return `R$ ${(value / 1000).toFixed(0)}k`;
    return `R$ ${value}`;
};

export function EvolutionChart({ transactions, goals }: Pick<GoalAnalytics, "transactions" | "goals">) {
    const [range, setRange] = useState<TimeRange>("12m");

    const chartData = useMemo(() => {
        const cutoff = range === "all" ? null : subMonths(new Date(), parseInt(range));

        const filtered = transactions.filter(t =>
            cutoff ? isAfter(parseISO(t.createdAt), cutoff) : true
        );

        if (filtered.length === 0) return [];

        const byMonth: Record<string, number> = {};
        let running = 0;

        // start running total from transactions before cutoff
        if (cutoff) {
            transactions
                .filter(t => !isAfter(parseISO(t.createdAt), cutoff))
                .forEach(t => { running += t.type === "DEPOSIT" ? t.amount : -t.amount; });
        }

        filtered.forEach(t => {
            running += t.type === "DEPOSIT" ? t.amount : -t.amount;
            const key = format(parseISO(t.createdAt), "MMM/yy", { locale: ptBR });
            byMonth[key] = running;
        });

        return Object.entries(byMonth).map(([month, total]) => ({ month, total: Math.max(0, total) }));
    }, [transactions, range]);

    const totalSaved = goals.reduce((s, g) => s + g.savedAmount, 0);
    const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);

    return (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h2 className="text-base font-semibold text-slate-900">Evolução do guardado</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Acumulado em todas as caixinhas</p>
                </div>
                <div className="flex gap-1 self-start">
                    {(["3m", "6m", "12m", "all"] as TimeRange[]).map(r => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                                range === r
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "text-slate-400 hover:text-slate-700"
                            }`}
                        >
                            {r === "all" ? "Tudo" : r}
                        </button>
                    ))}
                </div>
            </div>

            {chartData.length === 0 ? (
                <div className="flex items-center justify-center h-40 text-sm text-slate-400">
                    Nenhuma movimentação no período
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="gradSaved" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                        <YAxis tickFormatter={formatBRLCompact} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={56} />
                        <Tooltip
                            formatter={(v) => [formatBRL(Number(v)), "Guardado"]}
                            contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12 }}
                        />
                        <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2.5} fill="url(#gradSaved)" dot={false} activeDot={{ r: 5, fill: "#10b981" }} />
                    </AreaChart>
                </ResponsiveContainer>
            )}

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-50">
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Guardado total</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{formatBRL(totalSaved)}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Meta total</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{formatBRL(totalTarget)}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Restante</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{formatBRL(Math.max(0, totalTarget - totalSaved))}</p>
                </div>
            </div>
        </div>
    );
}

export function OverallProgress({ goals }: Pick<GoalAnalytics, "goals">) {
    const totalSaved = goals.reduce((s, g) => s + g.savedAmount, 0);
    const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
    const pct = totalTarget > 0 ? Math.min(100, (totalSaved / totalTarget) * 100) : 0;
    const onTrack = goals.filter(g => g.progress > 0).length;

    const radius = 60;
    const stroke = 12;
    const normalizedR = radius - stroke / 2;
    const circumference = 2 * Math.PI * normalizedR;
    const dash = (pct / 100) * circumference;

    return (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 flex flex-col gap-4">
            <div>
                <h2 className="text-base font-semibold text-slate-900">Você está aqui</h2>
                <p className="text-xs text-slate-400 mt-0.5">Soma de todas as caixinhas ativas</p>
            </div>

            <div className="flex items-center justify-center">
                <div className="relative flex items-center justify-center" style={{ width: radius * 2, height: radius * 2 }}>
                    <svg width={radius * 2} height={radius * 2} style={{ transform: "rotate(-90deg)" }}>
                        <circle cx={radius} cy={radius} r={normalizedR} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
                        <circle
                            cx={radius} cy={radius} r={normalizedR} fill="none"
                            stroke="#10b981" strokeWidth={stroke}
                            strokeDasharray={`${dash} ${circumference}`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-2xl font-bold text-slate-900">{pct.toFixed(0)}%</span>
                        <span className="text-xs text-slate-400">{goals.length} metas</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-50">
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Guardado</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{formatBRL(totalSaved)}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Restante</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{formatBRL(Math.max(0, totalTarget - totalSaved))}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Total de metas</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{goals.length}</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wide">Com progresso</p>
                    <p className="text-sm font-bold text-emerald-600 mt-0.5">{onTrack} de {goals.length}</p>
                </div>
            </div>
        </div>
    );
}

const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload?.length) {
        return (
            <div className="bg-slate-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
                <p className="font-medium">{payload[0].name}</p>
                <p>{formatBRL(payload[0].value)}</p>
            </div>
        );
    }
    return null;
};

const RADIAN = Math.PI / 180;
const renderSliceLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    if (percent < 0.05) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
        <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

export function DistributionChart({ goals }: Pick<GoalAnalytics, "goals">) {
    const data = goals
        .filter(g => g.savedAmount > 0)
        .map((g, i) => ({
            name: g.title.length > 14 ? g.title.slice(0, 13) + "…" : g.title,
            fullName: g.title,
            value: g.savedAmount,
            color: GOAL_COLORS[i % GOAL_COLORS.length],
        }));

    return (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 flex flex-col gap-4">
            <div>
                <h2 className="text-base font-semibold text-slate-900">Distribuição</h2>
                <p className="text-xs text-slate-400 mt-0.5">Como o total guardado está dividido</p>
            </div>

            {data.length === 0 ? (
                <div className="flex items-center justify-center h-40 text-sm text-slate-400">
                    Nenhum valor guardado ainda
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%" cy="50%"
                            innerRadius={50} outerRadius={80}
                            dataKey="value"
                            paddingAngle={3}
                            label={renderSliceLabel}
                            labelLine={false}
                        >
                            {data.map((entry, idx) => (
                                <Cell key={idx} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomPieTooltip />} />
                        <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => <span className="text-xs text-slate-600">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}

export function ProgressComparison({ goals }: Pick<GoalAnalytics, "goals">) {
    const sorted = [...goals].sort((a, b) => b.progress - a.progress);

    return (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 flex flex-col gap-4">
            <div>
                <h2 className="text-base font-semibold text-slate-900">Comparação de progresso</h2>
                <p className="text-xs text-slate-400 mt-0.5">% do alvo de cada caixinha</p>
            </div>

            <div className="flex flex-col gap-3">
                {sorted.map((goal) => (
                    <div key={goal.id} className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: GOAL_COLORS[goals.indexOf(goal) % GOAL_COLORS.length] }}
                                />
                                <span className="text-sm text-slate-700 truncate">{goal.title}</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 ml-2">
                                <span className="text-xs text-slate-400">{formatBRL(goal.savedAmount)} / {formatBRL(goal.targetAmount)}</span>
                                <span className="text-sm font-semibold text-slate-900 w-10 text-right">{goal.progress.toFixed(0)}%</span>
                            </div>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                    width: `${goal.progress}%`,
                                    backgroundColor: GOAL_COLORS[goals.indexOf(goal) % GOAL_COLORS.length]
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function RecentTransactions({ recentTransactions }: Pick<GoalAnalytics, "recentTransactions">) {
    const recent = recentTransactions;

    return (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-base font-semibold text-slate-900">Últimas movimentações</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Movimentações recentes em todas as caixinhas</p>
                </div>
                <TrendingUp className="h-4 w-4 text-slate-300" />
            </div>

            {recent.length === 0 ? (
                <div className="flex items-center justify-center h-24 text-sm text-slate-400">
                    Nenhuma movimentação registrada
                </div>
            ) : (
                <div className="flex flex-col divide-y divide-slate-50">
                    {recent.map(t => {
                        const isDeposit = t.type === "DEPOSIT";
                        const date = parseISO(t.createdAt);
                        const dateStr = format(date, "dd 'de' MMM", { locale: ptBR });
                        const timeStr = format(date, "HH:mm");

                        return (
                            <div key={t.id} className="flex items-center gap-3 py-3">
                                <div className={`p-2 rounded-xl shrink-0 ${isDeposit ? "bg-emerald-50" : "bg-red-50"}`}>
                                    {isDeposit
                                        ? <ArrowDownCircle className="h-4 w-4 text-emerald-500" />
                                        : <ArrowUpCircle className="h-4 w-4 text-red-400" />
                                    }
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-800 truncate">{t.goalTitle}</p>
                                    <p className="text-xs text-slate-400">{isDeposit ? "Depósito" : "Resgate"} · {dateStr}, {timeStr}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className={`text-sm font-semibold ${isDeposit ? "text-emerald-600" : "text-red-500"}`}>
                                        {isDeposit ? "+" : "−"} {formatBRL(t.amount)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

type Props = {
    analytics: GoalAnalytics;
};

export function DashboardAnalytics({ analytics }: Props) {
    const { goals, transactions } = analytics;
    const tier = useEffectiveTier();

    if (goals.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 px-4 sm:px-8 pt-6 pb-8 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <h2 className="text-xl font-semibold text-slate-900">Análise das caixinhas</h2>
                <Link
                    to="/analytics"
                    className="text-sm text-emerald-600 hover:text-emerald-700 hover:underline transition-colors"
                >
                    Ver mais detalhes →
                </Link>
            </div>

            <div className={`grid gap-4 ${tier === "FREE" ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1"}`}>
                <div className={tier === "FREE" ? "lg:col-span-2" : ""}>
                    <EvolutionChart transactions={transactions} goals={goals} />
                </div>
                {tier === "FREE" && (
                    <div>
                        <OverallProgress goals={goals} />
                    </div>
                )}
            </div>
        </div>
    );
}
