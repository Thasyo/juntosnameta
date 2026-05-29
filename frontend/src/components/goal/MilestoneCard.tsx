import * as React from "react";
import logo from "../../assets/logo1.png";

interface MilestoneCardProps {
    userName: string;
    goalTitle: string;
    milestone: 25 | 50 | 75 | 100;
}

const MONTHS = ["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"];

const MILESTONE_CONFIG = {
    25:  { message: "Você deu o primeiro grande passo.\nContinue firme nessa jornada!" },
    50:  { message: "Você está exatamente na metade.\nCada aporte te aproxima mais." },
    75:  { message: "Está quase lá. Mantenha o ritmo —\ncada aporte conta." },
    100: { message: "Meta conquistada! Você chegou\naté o fim. Incrível dedicação!" },
};

// 9:16 — exports at 1080×1920 with pixelRatio 2
const CARD_W = 540;
const CARD_H = 960;

const RADIUS = 90;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SVG_SIZE = 220;
const SVG_CENTER = SVG_SIZE / 2;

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
                    background: "radial-gradient(ellipse at 55% 30%, #1a5c38 0%, #0d3d24 55%, #072b18 100%)",
                    borderRadius: 28,
                    display: "flex",
                    flexDirection: "column",
                    padding: "48px 44px 44px",
                    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* decorative diamonds — spread across 9:16 canvas */}
                <Diamond x={18}  y={90}  size={8}  opacity={0.30} />
                <Diamond x={490} y={70}  size={10} opacity={0.22} />
                <Diamond x={50}  y={240} size={6}  opacity={0.20} />
                <Diamond x={475} y={210} size={7}  opacity={0.25} />
                <Diamond x={22}  y={460} size={9}  opacity={0.28} />
                <Diamond x={490} y={420} size={6}  opacity={0.20} />
                <Diamond x={200} y={40}  size={5}  opacity={0.18} />
                <Diamond x={310} y={55}  size={6}  opacity={0.15} />
                <Diamond x={30}  y={680} size={7}  opacity={0.25} />
                <Diamond x={488} y={650} size={9}  opacity={0.20} />
                <Diamond x={60}  y={840} size={8}  opacity={0.28} />
                <Diamond x={465} y={820} size={6}  opacity={0.18} />
                <Diamond x={250} y={900} size={5}  opacity={0.15} />

                {/* subtle large circle in background */}
                <div style={{
                    position: "absolute",
                    top: -80,
                    right: -80,
                    width: 320,
                    height: 320,
                    borderRadius: "50%",
                    border: "1px solid rgba(167,243,208,0.06)",
                }} />
                <div style={{
                    position: "absolute",
                    bottom: -60,
                    left: -60,
                    width: 240,
                    height: 240,
                    borderRadius: "50%",
                    border: "1px solid rgba(167,243,208,0.06)",
                }} />

                {/* ── HEADER ── */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 44 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12L12 4l9 8" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <img
                            src={logo}
                            alt="Juntos na Meta"
                            crossOrigin="anonymous"
                            style={{ height: 26, objectFit: "contain" }}
                        />
                    </div>
                    <div style={{
                        border: "1px solid rgba(167,243,208,0.35)",
                        borderRadius: 999,
                        padding: "5px 14px",
                        color: "#a7f3d0",
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                    }}>
                        {dateStr}
                    </div>
                </div>

                {/* ── CIRCULAR PROGRESS ── */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}>
                    <div style={{ position: "relative", width: SVG_SIZE, height: SVG_SIZE }}>
                        <svg width={SVG_SIZE} height={SVG_SIZE} viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`} style={{ transform: "rotate(-90deg)" }}>
                            <circle
                                cx={SVG_CENTER} cy={SVG_CENTER} r={RADIUS}
                                fill="rgba(0,0,0,0.25)"
                                stroke="rgba(255,255,255,0.08)"
                                strokeWidth={12}
                            />
                            <circle
                                cx={SVG_CENTER} cy={SVG_CENTER} r={RADIUS}
                                fill="none"
                                stroke="url(#ringGrad)"
                                strokeWidth={12}
                                strokeLinecap="round"
                                strokeDasharray={CIRCUMFERENCE}
                                strokeDashoffset={dashOffset}
                            />
                            <defs>
                                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#10b981" />
                                    <stop offset="100%" stopColor="#6ee7b7" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <span style={{ color: "#fff", fontSize: 52, fontWeight: 800, lineHeight: 1 }}>
                                {milestone}<span style={{ fontSize: 26 }}>%</span>
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", marginTop: 4 }}>
                                ATINGIDO
                            </span>
                        </div>
                    </div>
                </div>

                {/* ── MILESTONE BADGE ── */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
                    <div style={{
                        border: "1px solid rgba(167,243,208,0.4)",
                        background: "rgba(52,211,153,0.12)",
                        borderRadius: 999,
                        padding: "8px 22px",
                        color: "#a7f3d0",
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                    }}>
                        + MARCO {milestone}% ATINGIDO
                    </div>
                </div>

                {/* ── NAME ── */}
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                    <p style={{ color: "#fff", fontSize: 38, fontWeight: 800, margin: 0, lineHeight: 1.15 }}>
                        Parabéns,
                    </p>
                    <p style={{
                        color: "#6ee7b7",
                        fontSize: 36,
                        fontStyle: "italic",
                        fontWeight: 600,
                        fontFamily: "Georgia, 'Times New Roman', serif",
                        margin: "6px 0 0",
                        lineHeight: 1.2,
                    }}>
                        {userName}
                    </p>
                </div>

                {/* ── MESSAGE ── */}
                <p style={{
                    color: "rgba(255,255,255,0.65)",
                    fontSize: 15,
                    textAlign: "center",
                    lineHeight: 1.7,
                    margin: "0 0 28px",
                    whiteSpace: "pre-line",
                }}>
                    {config.message}
                </p>

                {/* ── QUOTE BOX ── */}
                <div style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 16,
                    padding: "18px 22px 18px",
                    marginBottom: 30,
                    position: "relative",
                }}>
                    <span style={{
                        position: "absolute",
                        top: 10,
                        left: 18,
                        color: "#6ee7b7",
                        fontSize: 26,
                        fontWeight: 800,
                        lineHeight: 1,
                        fontFamily: "Georgia, serif",
                    }}>
                        "
                    </span>
                    <p style={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: 18,
                        fontStyle: "italic",
                        fontWeight: 700,
                        margin: "12px 0 0",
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
                <div style={{ marginBottom: 28 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                            Progresso da Meta
                        </span>
                        <span style={{ color: "#34d399", fontSize: 22, fontWeight: 800, lineHeight: 1 }}>
                            {milestone}<span style={{ fontSize: 12 }}>%</span>
                        </span>
                    </div>

                    <div style={{ position: "relative", height: 28, display: "flex", alignItems: "center" }}>
                        <div style={{
                            position: "absolute",
                            left: 0, right: 0,
                            height: 5,
                            background: "rgba(255,255,255,0.12)",
                            borderRadius: 3,
                        }}>
                            <div style={{
                                width: `${milestone}%`,
                                height: "100%",
                                background: "linear-gradient(90deg, #10b981, #6ee7b7)",
                                borderRadius: 3,
                            }}/>
                        </div>
                        {([25, 50, 75, 100] as const).map(m => (
                            <div key={m} style={{
                                position: "absolute",
                                left: `${m}%`,
                                transform: "translateX(-50%)",
                                width: 14,
                                height: 14,
                                borderRadius: "50%",
                                background: m <= milestone ? "#34d399" : "rgba(255,255,255,0.2)",
                                border: `2px solid ${m <= milestone ? "#0d3d24" : "rgba(255,255,255,0.1)"}`,
                                zIndex: 1,
                            }}/>
                        ))}
                    </div>

                    <div style={{ position: "relative", height: 18, marginTop: 6 }}>
                        {([25, 50, 75, 100] as const).map(m => (
                            <span key={m} style={{
                                position: "absolute",
                                left: `${m}%`,
                                transform: "translateX(-50%)",
                                fontSize: 11,
                                color: m <= milestone ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)",
                                fontWeight: 500,
                            }}>
                                {m}%
                            </span>
                        ))}
                    </div>
                </div>

                {/* spacer to push footer to bottom */}
                <div style={{ flex: 1 }} />

                {/* ── FOOTER ── */}
                <div style={{
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    paddingTop: 18,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                }}>
                    <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>
                        www.juntosnameta.com
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>•</span>
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, fontStyle: "italic" }}>
                        compartilhe sua conquista
                    </span>
                </div>
            </div>
        );
    }
);

MilestoneCard.displayName = "MilestoneCard";
