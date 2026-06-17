import { motion } from "framer-motion";

export default function UniversePanel({
  persona, index, total, color, isRecommended,
  onPrev, onNext, onBack,
}) {
  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "110%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 28 }}
      style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: "min(420px, 92vw)",
        zIndex: 10002,
        background: "linear-gradient(168deg, #00040e 0%, #00091a 55%, #000c20 100%)",
        borderLeft: `1px solid ${color}1e`,
        backdropFilter: "blur(24px)",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Inter, system-ui, sans-serif",
        boxShadow: `-28px 0 90px #00000095, -1px 0 0 ${color}14`,
      }}
    >
      {/* Universe color accent line */}
      <div style={{
        height: 2,
        background: `linear-gradient(90deg, transparent 0%, ${color}70 40%, ${color}90 60%, transparent 100%)`,
        flexShrink: 0,
      }} />

      <div style={{ padding: "24px 28px", flex: 1, display: "flex", flexDirection: "column", gap: 0 }}>

        {/* Counter + recommended badge */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span style={{ color: "#081e30", fontSize: 7.5, letterSpacing: "0.22em", textTransform: "uppercase" }}>
            Universe {index + 1} / {total}
          </span>
          {isRecommended && (
            <span style={{ color: "#10b981", fontSize: 7.5, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>
              ★ Recommended Path
            </span>
          )}
        </div>

        {/* Progress dots */}
        <div style={{ display: "flex", gap: 5, marginBottom: 22 }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{
              height: 3,
              width: i === index ? 28 : 5,
              borderRadius: 2,
              background: i === index ? color : "#060f1c",
              boxShadow: i === index ? `0 0 8px ${color}88` : "none",
              transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
            }} />
          ))}
        </div>

        {/* Universe name */}
        <h2 style={{
          color: color,
          fontSize: 27,
          fontWeight: 800,
          letterSpacing: "0.03em",
          lineHeight: 1.12,
          margin: "0 0 8px",
          textShadow: `0 0 40px ${color}38`,
        }}>
          {persona.universe}
        </h2>

        {/* Role — subtle line + text */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
          <div style={{ width: 14, height: 1, background: `${color}48`, flexShrink: 0 }} />
          <span style={{
            color: `${color}99`,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>
            {persona.role}
          </span>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `linear-gradient(90deg, ${color}22, transparent)`, marginBottom: 24 }} />

        {/* Probability */}
        <div style={{ marginBottom: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 }}>
            <span style={{ color: "#081e30", fontSize: 7.5, letterSpacing: "0.18em", textTransform: "uppercase" }}>
              Probability of this timeline
            </span>
            <span style={{ color: color, fontWeight: 800, fontSize: 30, lineHeight: 1 }}>
              {persona.probability}
              <span style={{ fontSize: 13, color: `${color}77`, fontWeight: 600 }}>%</span>
            </span>
          </div>
          <div style={{ height: 2, background: "#04090f", borderRadius: 1, overflow: "hidden" }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${persona.probability}%` }}
              transition={{ delay: 0.35, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                height: "100%",
                background: `linear-gradient(90deg, ${color}88, ${color})`,
                borderRadius: 1,
                boxShadow: `0 0 6px ${color}88`,
              }}
            />
          </div>
        </div>

        {/* Outcome narrative */}
        <div style={{ flex: 1, marginBottom: 28 }}>
          <p style={{ color: "#081e30", fontSize: 7.5, letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 12px" }}>
            In this timeline
          </p>
          <p style={{ color: "#6a90aa", fontSize: 13.5, lineHeight: 1.88, margin: 0 }}>
            {persona.outcome}
          </p>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          {[["← Prev", onPrev], ["Next →", onNext]].map(([label, handler]) => (
            <button
              key={label}
              onClick={handler}
              style={{
                flex: 1, padding: "10px 0", borderRadius: 6,
                background: "#02060f", border: "1px solid #081828",
                color: "#0e2a40", fontSize: 11, fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.06em",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#3a7aaa"; e.currentTarget.style.borderColor = "#0d2440"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#0e2a40"; e.currentTarget.style.borderColor = "#081828"; }}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={onBack}
          style={{
            width: "100%", padding: "11px 0",
            background: `${color}0c`,
            border: `1px solid ${color}28`,
            borderRadius: 6,
            color: `${color}99`,
            fontWeight: 700, fontSize: 10,
            cursor: "pointer", letterSpacing: "0.12em",
            textTransform: "uppercase",
            transition: "all 0.15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.color = color; }}
          onMouseLeave={e => { e.currentTarget.style.background = `${color}0c`; e.currentTarget.style.color = `${color}99`; }}
        >
          ← Return to Hub
        </button>

      </div>
    </motion.div>
  );
}
