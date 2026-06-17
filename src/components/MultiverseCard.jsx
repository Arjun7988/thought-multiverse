import { motion } from "framer-motion";

const UNIVERSE_PALETTES = [
  { border: "border-indigo-500/40", bar: "bg-indigo-500", text: "text-indigo-400", glow: "shadow-indigo-500/10" },
  { border: "border-purple-500/40", bar: "bg-purple-500", text: "text-purple-400", glow: "shadow-purple-500/10" },
  { border: "border-cyan-500/40",   bar: "bg-cyan-500",   text: "text-cyan-400",   glow: "shadow-cyan-500/10" },
  { border: "border-emerald-500/40",bar: "bg-emerald-500",text: "text-emerald-400",glow: "shadow-emerald-500/10" },
  { border: "border-pink-500/40",   bar: "bg-pink-500",   text: "text-pink-400",   glow: "shadow-pink-500/10" },
];

export default function MultiverseCard({ persona, index }) {
  const palette = UNIVERSE_PALETTES[index % UNIVERSE_PALETTES.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`bg-gray-900 border ${palette.border} rounded-xl p-5 flex flex-col gap-4 shadow-lg ${palette.glow}`}
    >
      {/* Universe label */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Universe</p>
          <h3 className={`font-semibold ${palette.text} text-sm leading-tight`}>
            {persona.universe}
          </h3>
        </div>
        <div className="text-right shrink-0">
          <p className={`text-xl font-bold ${palette.text}`}>{persona.probability}%</p>
          <p className="text-xs text-gray-600">likely</p>
        </div>
      </div>

      {/* Role */}
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Role</p>
        <p className="text-white font-medium text-sm">{persona.role}</p>
      </div>

      {/* Outcome */}
      <div className="flex-1">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Outcome</p>
        <p className="text-gray-400 text-sm leading-relaxed">{persona.outcome}</p>
      </div>

      {/* Probability bar */}
      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${palette.bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${persona.probability}%` }}
          transition={{ delay: index * 0.1 + 0.35, duration: 0.7, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
