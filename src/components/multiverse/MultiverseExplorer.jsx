import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import SceneContent from "./SceneContent";
import UniversePanel from "./UniversePanel";

const NODE_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

const STORY_STEPS = [
  "Current Self",
  "Decision",
  "Alternate Futures",
  "Probability Scores",
  "Select Path",
];

// Minimal JARVIS-style chip
function HudChip({ children, style }) {
  return (
    <div style={{
      background: "rgba(0,6,16,0.80)",
      border: "1px solid #07182a",
      backdropFilter: "blur(14px)",
      borderRadius: 8,
      ...style,
    }}>
      {children}
    </div>
  );
}

export default function MultiverseExplorer({ personas, identity, onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Find highest-probability persona index
  const recommendedIndex = personas.reduce(
    (best, p, i) => (p.probability > personas[best].probability ? i : best),
    0
  );

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleNodeClick = useCallback((idx) => {
    setSelectedIndex((prev) => (prev === idx ? null : idx));
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((i) => i === null ? null : (i - 1 + personas.length) % personas.length);
  }, [personas.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((i) => i === null ? null : (i + 1) % personas.length);
  }, [personas.length]);

  const handleBack = useCallback(() => setSelectedIndex(null), []);

  const selectedColor = selectedIndex !== null ? NODE_COLORS[selectedIndex] : "#6366f1";

  return createPortal(
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#00000c",
      fontFamily: "Inter, system-ui, sans-serif",
    }}>
      {/* ── THREE.JS CANVAS ── */}
      <Canvas
        camera={{ position: [0, 2, 11], fov: 58 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
        style={{ position: "absolute", inset: 0 }}
      >
        <SceneContent
          personas={personas}
          selectedIndex={selectedIndex}
          onNodeClick={handleNodeClick}
          recommendedIndex={recommendedIndex}
        />
      </Canvas>

      {/* ── IDENTITY STRIP — top-left ── */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        style={{ position: "absolute", top: 20, left: 20, zIndex: 10001 }}
      >
        <HudChip style={{ padding: "12px 16px", minWidth: 176 }}>
          <p style={{ color: "#0b3050", fontSize: 7.5, letterSpacing: "0.22em", textTransform: "uppercase", margin: "0 0 6px" }}>
            ◈ Current Self
          </p>
          {identity?.pattern && (
            <p style={{ color: "#3a7aaa", fontSize: 12, fontWeight: 700, margin: "0 0 3px", letterSpacing: "0.04em" }}>
              {identity.pattern}
            </p>
          )}
          {identity?.summary && (
            <p style={{ color: "#10293c", fontSize: 9, margin: 0, lineHeight: 1.55, maxWidth: 180 }}>
              {identity.summary}
            </p>
          )}
        </HudChip>
      </motion.div>

      {/* ── UNIVERSE COUNT — top-center ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        style={{
          position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)",
          zIndex: 10001, textAlign: "center", pointerEvents: "none",
        }}
      >
        <p style={{ color: "#07182a", fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", margin: 0 }}>
          {personas.length} Alternate Universes
        </p>
      </motion.div>

      {/* ── CLOSE — top-right ── */}
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: 20, right: 20, zIndex: 10003,
          background: "rgba(0,6,16,0.80)", border: "1px solid #07182a",
          color: "#112840", fontSize: 10, fontWeight: 600,
          padding: "8px 14px", borderRadius: 8, cursor: "pointer",
          backdropFilter: "blur(14px)", letterSpacing: "0.08em",
          transition: "all 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.color = "#3a7aaa"; e.currentTarget.style.borderColor = "#0d2a44"; }}
        onMouseLeave={e => { e.currentTarget.style.color = "#112840"; e.currentTarget.style.borderColor = "#07182a"; }}
      >
        ESC ✕
      </button>

      {/* ── STORY FLOW STRIP — bottom ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        style={{
          position: "absolute", bottom: 22, left: "50%",
          transform: "translateX(-50%)", zIndex: 10001,
          display: "flex", alignItems: "center",
        }}
      >
        <HudChip style={{ display: "flex", alignItems: "center", padding: "8px 18px", gap: 0 }}>
          {STORY_STEPS.map((step, i) => {
            const isPath = i === 4;
            const isActive = selectedIndex !== null || i < 4;
            return (
              <div key={step} style={{ display: "flex", alignItems: "center" }}>
                <span style={{
                  color: isPath && selectedIndex !== null
                    ? selectedColor
                    : isActive ? "#1a5070" : "#071828",
                  fontSize: 8.5,
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0 10px",
                  transition: "color 0.3s",
                  textShadow: isPath && selectedIndex !== null ? `0 0 10px ${selectedColor}55` : "none",
                  whiteSpace: "nowrap",
                }}>
                  {step}
                </span>
                {i < 4 && (
                  <span style={{ color: "#061420", fontSize: 8, flexShrink: 0 }}>→</span>
                )}
              </div>
            );
          })}
        </HudChip>
      </motion.div>

      {/* ── HUB HINT — fades once a node is selected ── */}
      <AnimatePresence>
        {selectedIndex === null && (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            style={{
              position: "absolute", bottom: 66, left: "50%",
              transform: "translateX(-50%)",
              zIndex: 10001, color: "#081a28", fontSize: 9,
              letterSpacing: "0.14em", textAlign: "center",
              pointerEvents: "none", textTransform: "uppercase", margin: 0,
            }}
          >
            Select a universe to explore your alternate future
          </motion.p>
        )}
      </AnimatePresence>

      {/* ── UNIVERSE DETAIL PANEL ── */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <UniversePanel
            key={`panel-${selectedIndex}`}
            persona={personas[selectedIndex]}
            index={selectedIndex}
            total={personas.length}
            color={selectedColor}
            isRecommended={selectedIndex === recommendedIndex}
            onPrev={handlePrev}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}
