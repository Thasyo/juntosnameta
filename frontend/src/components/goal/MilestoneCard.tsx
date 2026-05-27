import * as React from "react";
import logo from "../../assets/logo1.png";

interface MilestoneCardProps {
    userName: string;
    goalTitle: string;
    milestone: 25 | 50 | 75 | 100;
}

const MONTHS = ["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"];

const MILESTONE_CONFIG = {
    25:  { message: "Você deu o primeiro grande passo. Continue firme nessa jornada!" },
    50:  { message: "Você está exatamente na metade. Cada aporte te aproxima mais." },
    75:  { message: "Está quase lá. Mantenha o ritmo — cada aporte conta." },
    100: { message: "Meta conquistada! Você chegou até o fim. Incrível dedicação!" },
};

const CARD_W = 420;
const CARD_H = 620;

const RADIUS = 58;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function Diamond({ x, y, size = 8, opacity = 0.25 }: { x: number; y: number; size?: number; opacity?: number }) {
    return (
        <div style={{
            position: "absolute",
            left: x,
            top: y,
            width: size,
            height: size,
            background: `rgba(167, 243, 208, ${opacity})`,
            transform: "rotate(45deg)",
        }} />
    );
}

export const MilestoneCard = React.forwardRef<HTMLDivElement, MilestoneCardProps>(
    ({ userName, goalTitle, milestone }, ref) => {
        const config = MILESTONE_CONFIG[milestone];
        const today = new Date();
        const dateStr = `${String(today.getDate()).padStart(2, "0")} ${MONTHS[today.getMonth()]} ${today.getFullYear()}`;
        const dashOffset = CIRCUMFERENCE * (1 - milestone / 100);

        return (
            <div
                ref={ref}
                style={{
                    width: CARD_W,
                    height: CARD_H,
                    background: "radial-gradient(ellipse at 55% 35%, #1a5c38 0%, #0d3d24 60%, #072b18 100%)",
                    borderRadius: 24,
                    display: "flex",
                    flexDirection: "column",
                    padding: "28px 32px 24px",
                    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    gap: 0,
                }}
            >
                {/* decorative diamonds */}
                <Diamond x={22}  y={110} size={7}  opacity={0.3} />
                <Diamond x={380} y={80}  size={9}  opacity={0.25} />
                <Diamond x={55}  y={340} size={6}  opacity={0.2} />
                <Diamond x={370} y={310} size={7}  opacity={0.25} />
                <Diamond x={30}  y={520} size={8}  opacity={0.3} />
                <Diamond x={390} y={480} size={6}  opacity={0.2} />
                <Diamond x={200} y={50}  size={5}  opacity={0.2} />

                {/* ── HEADER ── */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {/* house icon (inline SVG) */}
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12L12 4l9 8" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <img
                            src={logo}
                            alt="Juntos na Meta"
                            crossOrigin="anonymous"
                            style={{ height: 22, objectFit: "contain" }}
                        />
                    </div>
                    <div style={{
                        border: "1px solid rgba(167,243,208,0.35)",
                        borderRadius: 999,
                        padding: "4px 12px",
                        color: "#a7f3d0",
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                    }}>
                        {dateStr}
                    </div>
                </div>

                {/* ── CIRCULAR PROGRESS ── */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                    <div style={{ position: "relative", width: 140, height: 140 }}>
                        <svg width={140} height={140} viewBox="0 0 140 140" style={{ transform: "rotate(-90deg)" }}>
                            <circle cx={70} cy={70} r={RADIUS} fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.08)" strokeWidth={10}/>
                            <circle
                                cx={70} cy={70} r={RADIUS}
                                fill="none"
                                stroke="#34d399"
                                strokeWidth={10}
                                strokeLinecap="round"
                                strokeDasharray={CIRCUMFERENCE}
                                strokeDashoffset={dashOffset}
                            />
                        </svg>
                        <div style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <span style={{ color: "#fff", fontSize: 38, fontWeight: 800, lineHeight: 1 }}>
                                {milestone}<span style={{ fontSize: 20 }}>%</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* ── MILESTONE BADGE ── */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                    <div style={{
                        border: "1px solid rgba(167,243,208,0.4)",
                        background: "rgba(52,211,153,0.1)",
                        borderRadius: 999,
                        padding: "6px 18px",
                        color: "#a7f3d0",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                    }}>
                        + MARCO {milestone}% ATINGIDO
                    </div>
                </div>

                {/* ── NAME ── */}
                <div style={{ textAlign: "center", marginBottom: 10 }}>
                    <p style={{ color: "#fff", fontSize: 30, fontWeight: 800, margin: 0, lineHeight: 1.15 }}>
                        Parabéns,
                    </p>
                    <p style={{
                        color: "#6ee7b7",
                        fontSize: 28,
                        fontStyle: "italic",
                        fontWeight: 600,
                        fontFamily: "Georgia, 'Times New Roman', serif",
                        margin: "4px 0 0",
                        lineHeight: 1.2,
                    }}>
                        {userName}
                    </p>
                </div>

                {/* ── MESSAGE ── */}
                <p style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 13,
                    textAlign: "center",
                    lineHeight: 1.6,
                    margin: "0 0 18px",
                }}>
                    {config.message}
                </p>

                {/* ── QUOTE BOX ── */}
                <div style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    padding: "14px 18px",
                    marginBottom: 22,
                    position: "relative",
                }}>
                    <span style={{
                        position: "absolute",
                        top: 8,
                        left: 14,
                        color: "#6ee7b7",
                        fontSize: 20,
                        fontWeight: 800,
                        lineHeight: 1,
                        fontFamily: "Georgia, serif",
                    }}>
                        "
                    </span>
                    <p style={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: 16,
                        fontStyle: "italic",
                        fontWeight: 700,
                        margin: "8px 0 0",
                        lineHeight: 1.5,
                        paddingLeft: 4,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                    } as React.CSSProperties}>
                        {goalTitle}
                    </p>
                </div>

                {/* ── PROGRESS BAR ── */}
                <div style={{ marginBottom: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                            Progresso da Meta
                        </span>
                        <span style={{ color: "#34d399", fontSize: 20, fontWeight: 800, lineHeight: 1 }}>
                            {milestone}<span style={{ fontSize: 11 }}>%</span>
                        </span>
                    </div>

                    {/* track */}
                    <div style={{ position: "relative", height: 24, display: "flex", alignItems: "center" }}>
                        <div style={{
                            position: "absolute",
                            left: 0, right: 0,
                            height: 4,
                            background: "rgba(255,255,255,0.15)",
                            borderRadius: 2,
                        }}>
                            <div style={{
                                width: `${milestone}%`,
                                height: "100%",
                                background: "linear-gradient(90deg, #10b981, #34d399)",
                                borderRadius: 2,
                            }}/>
                        </div>
                        {([25, 50, 75, 100] as const).map(m => (
                            <div key={m} style={{
                                position: "absolute",
                                left: `${m}%`,
                                transform: "translateX(-50%)",
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                background: m <= milestone ? "#34d399" : "rgba(255,255,255,0.2)",
                                border: `2px solid ${m <= milestone ? "#0d3d24" : "rgba(255,255,255,0.1)"}`,
                                zIndex: 1,
                            }}/>
                        ))}
                    </div>

                    {/* labels */}
                    <div style={{ position: "relative", height: 16, marginTop: 4 }}>
                        {([25, 50, 75, 100] as const).map(m => (
                            <span key={m} style={{
                                position: "absolute",
                                left: `${m}%`,
                                transform: "translateX(-50%)",
                                fontSize: 10,
                                color: m <= milestone ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)",
                                fontWeight: 500,
                            }}>
                                {m}%
                            </span>
                        ))}
                    </div>
                </div>

                {/* ── FOOTER ── */}
                <div style={{
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    paddingTop: 14,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 8,
                }}>
                    <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 500 }}>
                        www.juntosnameta.com
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 11 }}>•</span>
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontStyle: "italic" }}>
                        compartilhe sua conquista
                    </span>
                </div>
            </div>
        );
    }
);

MilestoneCard.displayName = "MilestoneCard";
