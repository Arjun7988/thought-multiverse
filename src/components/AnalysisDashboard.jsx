import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RadarChartComponent from "./RadarChartComponent";
import MultiverseExplorer from "./multiverse/MultiverseExplorer";

const PATTERN_STYLES = {
  Visionary:  { bg: "bg-indigo-500/20", text: "text-indigo-300", border: "border-indigo-500/30" },
  Builder:    { bg: "bg-amber-500/20",  text: "text-amber-300",  border: "border-amber-500/30" },
  Connector:  { bg: "bg-emerald-500/20",text: "text-emerald-300",border: "border-emerald-500/30" },
  Disruptor:  { bg: "bg-red-500/20",    text: "text-red-300",    border: "border-red-500/30" },
  Guardian:   { bg: "bg-blue-500/20",   text: "text-blue-300",   border: "border-blue-500/30" },
  Creator:    { bg: "bg-pink-500/20",   text: "text-pink-300",   border: "border-pink-500/30" },
  Analyst:    { bg: "bg-cyan-500/20",   text: "text-cyan-300",   border: "border-cyan-500/30" },
  Catalyst:   { bg: "bg-orange-500/20", text: "text-orange-300", border: "border-orange-500/30" },
};

const ORB_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const section = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const SCORE_LABELS = [
  { key: "vision_score",     label: "Vision" },
  { key: "execution_score",  label: "Execution" },
  { key: "empathy_score",    label: "Empathy" },
  { key: "innovation_score", label: "Innovation" },
  { key: "leadership_score", label: "Leadership" },
];

export default function AnalysisDashboard({ result, onReset }) {
  const [showExplorer, setShowExplorer] = useState(false);
  const patternStyle = PATTERN_STYLES[result.dominant_thought_pattern] || PATTERN_STYLES.Visionary;

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="mt-8 space-y-5"
      >
        {/* ── Persona Header ── */}
        <motion.div variants={section} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${patternStyle.bg} ${patternStyle.text} ${patternStyle.border} uppercase tracking-wider`}>
              {result.dominant_thought_pattern}
            </span>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full">
              ✓ Personal Thought
            </span>
            <span className="text-xs bg-gray-800 text-gray-400 border border-gray-700 px-3 py-1 rounded-full">
              {Math.round(result.source_confidence * 100)}% authentic
            </span>
          </div>
          <p className="text-white text-xl font-semibold leading-snug mb-2">
            {result.one_line_summary}
          </p>
          <p className="text-gray-500 text-sm">
            Thinks like{" "}
            <span className="text-indigo-400 font-medium">{result.famous_parallel}</span>
          </p>
        </motion.div>

        {/* ── Radar + Score Bars ── */}
        <motion.div variants={section} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-5">
            Cognitive Dimensions
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <RadarChartComponent scores={result} />
            <div className="space-y-4">
              {SCORE_LABELS.map(({ key, label }) => {
                const value = result[key];
                return (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-300">{label}</span>
                      <span className="text-indigo-400 font-semibold tabular-nums">{value}</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-indigo-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ── Core Belief / Superpower / Blind Spot ── */}
        <motion.div variants={section} className="grid sm:grid-cols-3 gap-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Core Belief</p>
            <p className="text-indigo-300 font-semibold text-sm leading-relaxed">
              "{result.core_belief}"
            </p>
          </div>
          <div className="bg-gray-900 border border-emerald-500/20 rounded-2xl p-5">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Superpower ⚡</p>
            <p className="text-emerald-300 font-semibold text-sm leading-relaxed">
              {result.superpower}
            </p>
          </div>
          <div className="bg-gray-900 border border-orange-500/20 rounded-2xl p-5">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Blind Spot ⚠️</p>
            <p className="text-orange-300 font-semibold text-sm leading-relaxed">
              {result.blind_spot}
            </p>
          </div>
        </motion.div>

        {/* ── Multiverse — 3D Explorer Entry ── */}
        <motion.div variants={section} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              Parallel Universes
            </h2>
            <span className="text-xs text-gray-700">{result.multiverse_personas.length} realities</span>
          </div>

          {/* Universe preview orbs */}
          <div className="flex items-center gap-4 mb-6">
            {result.multiverse_personas.map((persona, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: ORB_COLORS[i],
                    boxShadow: `0 0 16px ${ORB_COLORS[i]}70`,
                  }}
                />
                <p
                  className="text-center leading-tight hidden sm:block"
                  style={{ color: ORB_COLORS[i], fontSize: 9, fontWeight: 600, letterSpacing: "0.05em" }}
                >
                  {persona.universe.split(" ").slice(0, 3).join(" ")}
                </p>
                <p className="text-gray-700 text-xs">{persona.probability}%</p>
              </div>
            ))}
          </div>

          {/* Big explore button */}
          <button
            onClick={() => setShowExplorer(true)}
            className="w-full relative overflow-hidden group py-5 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
              border: "1px solid rgba(99,102,241,0.3)",
              color: "#a5b4fc",
              letterSpacing: "0.15em",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(99,102,241,0.7)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(99,102,241,0.25)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Shimmer overlay */}
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.1) 50%, transparent 100%)",
              }}
            />
            <span className="relative flex items-center justify-center gap-3">
              <span style={{ fontSize: 16 }}>✦</span>
              Explore Your Multiverse
              <span style={{ fontSize: 16 }}>✦</span>
            </span>
            <span className="relative block text-xs mt-1 font-normal tracking-normal opacity-50">
              3D interactive universe map
            </span>
          </button>
        </motion.div>

        {/* ── Success Domains ── */}
        <motion.div variants={section} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Where You Thrive
          </h2>
          <div className="flex flex-wrap gap-3">
            {result.success_domains.map((domain, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="px-4 py-2 bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 rounded-full text-sm font-medium"
              >
                {domain}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ── Risk Warning ── */}
        <motion.div
          variants={section}
          className="border border-amber-500/30 bg-amber-500/8 rounded-2xl p-5"
        >
          <div className="flex gap-3 items-start">
            <span className="text-amber-400 text-lg shrink-0 mt-0.5">⚠</span>
            <div>
              <p className="text-xs text-amber-500/80 uppercase tracking-widest mb-1 font-semibold">
                Risk to Watch
              </p>
              <p className="text-amber-200/80 text-sm leading-relaxed">{result.failure_risk}</p>
            </div>
          </div>
        </motion.div>

        {/* ── Try Another ── */}
        <motion.div variants={section} className="flex justify-center pt-2 pb-8">
          <button
            onClick={onReset}
            className="text-gray-500 hover:text-gray-300 text-sm border border-gray-800 hover:border-gray-700 px-6 py-2.5 rounded-xl transition-colors duration-150"
          >
            ← Analyze another thought
          </button>
        </motion.div>
      </motion.div>

      {/* 3D Multiverse Explorer — rendered as full-screen portal */}
      <AnimatePresence>
        {showExplorer && (
          <MultiverseExplorer
            personas={result.multiverse_personas}
            identity={{
              pattern: result.dominant_thought_pattern,
              summary: result.one_line_summary,
            }}
            onClose={() => setShowExplorer(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
