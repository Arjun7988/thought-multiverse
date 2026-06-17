import { motion } from "framer-motion";

const SOURCE_CONFIG = {
  "AI-Generated": {
    icon: "🤖",
    label: "AI-Generated Content",
    color: "text-red-400",
    borderColor: "border-red-500/30",
    bgColor: "bg-red-500/10",
    barColor: "bg-red-500",
    message:
      "This text was likely written by an AI assistant, not a human. Paste something you genuinely thought, felt, or searched to unlock your Multiverse Profile.",
  },
  LinkedIn: {
    icon: "💼",
    label: "LinkedIn Content",
    color: "text-blue-400",
    borderColor: "border-blue-500/30",
    bgColor: "bg-blue-500/10",
    barColor: "bg-blue-500",
    message:
      "This looks like a LinkedIn post or bio — crafted for an audience, not a raw personal thought. Share something unfiltered to reveal your true cognitive profile.",
  },
  "Web-Copy": {
    icon: "🌐",
    label: "Web / Article Copy",
    color: "text-orange-400",
    borderColor: "border-orange-500/30",
    bgColor: "bg-orange-500/10",
    barColor: "bg-orange-500",
    message:
      "This reads like copied content from a website or article. Paste your own words — even a rough idea or a question you've been sitting with.",
  },
  Other: {
    icon: "📋",
    label: "External Content",
    color: "text-gray-400",
    borderColor: "border-gray-500/30",
    bgColor: "bg-gray-500/10",
    barColor: "bg-gray-500",
    message:
      "This appears to be external content rather than your own original thought. Share something personal to unlock the full analysis.",
  },
};

export default function SourceDetectedScreen({ result, onReset }) {
  const config = SOURCE_CONFIG[result.source_type] || SOURCE_CONFIG.Other;
  const confidencePct = Math.round(result.source_confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 max-w-2xl mx-auto"
    >
      <div className={`bg-gray-900 border ${config.borderColor} rounded-2xl p-8`}>
        {/* Icon + type */}
        <div className="flex flex-col items-center text-center gap-4 mb-8">
          <div className={`text-6xl`}>{config.icon}</div>
          <div>
            <h2 className={`text-2xl font-bold ${config.color}`}>{config.label}</h2>
            <p className="text-gray-500 text-sm mt-1">Detected</p>
          </div>
        </div>

        {/* Explanation */}
        <div className={`${config.bgColor} border ${config.borderColor} rounded-xl p-4 mb-6`}>
          <p className="text-gray-300 text-sm leading-relaxed">{result.source_explanation}</p>
        </div>

        {/* Confidence */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Detection confidence</span>
            <span className={`font-semibold ${config.color}`}>{confidencePct}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${config.barColor}`}
              initial={{ width: 0 }}
              animate={{ width: `${confidencePct}%` }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Signals */}
        {result.source_signals?.length > 0 && (
          <div className="mb-8">
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">
              Signals detected
            </p>
            <div className="flex flex-wrap gap-2">
              {result.source_signals.map((signal, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="text-xs bg-gray-800 text-gray-400 border border-gray-700 px-3 py-1 rounded-full"
                >
                  {signal}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center border-t border-gray-800 pt-6">
          <p className="text-gray-400 text-sm mb-4">{config.message}</p>
          <button
            onClick={onReset}
            className="bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors duration-150"
          >
            Try with your own thought →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
