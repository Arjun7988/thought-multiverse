import { useState } from "react";
import { motion } from "framer-motion";
import { QUICK_DEMO_SAMPLES } from "../lib/samplePersonas";

const MAX_CHARS = 600;

export default function InputPanel({ onAnalyze, loading }) {
  const [text, setText] = useState("");

  function handleDemo(sample) {
    setText(sample.text);
    setTimeout(() => onAnalyze(sample.text), 120);
  }

  const charCount = text.length;
  const overLimit = charCount > MAX_CHARS;
  const canSubmit = text.trim().length > 0 && !overLimit && !loading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5"
    >
      {/* Main textarea — the only input that matters */}
      <div>
        <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">
          Paste anything you wrote, typed, or are thinking
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            "Drop any text here — a raw thought, a LinkedIn post, a caption, a bio, something you Googled…\n\nWe'll detect whether it's your authentic voice or something generated/copied, then reveal your cognitive profile."
          }
          disabled={loading}
          rows={7}
          autoFocus
          className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-gray-200 placeholder-gray-600 text-sm leading-relaxed resize-none focus:outline-none focus:ring-1 transition-colors duration-150 disabled:opacity-50
            ${overLimit
              ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/30"
              : "border-gray-700 focus:border-indigo-500 focus:ring-indigo-500/30"
            }`}
        />
        <div className={`flex justify-end text-xs mt-1.5 ${overLimit ? "text-red-400" : "text-gray-600"}`}>
          {charCount} / {MAX_CHARS}
        </div>
      </div>

      {/* Detect button */}
      <button
        onClick={() => onAnalyze(text)}
        disabled={!canSubmit}
        className="w-full bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors duration-150 text-sm tracking-wide"
      >
        {loading ? "Detecting…" : "Detect →"}
      </button>

      {/* Demo buttons — clearly secondary, for showing how detection works */}
      <div className="border-t border-gray-800 pt-4">
        <p className="text-xs text-gray-700 mb-3 text-center uppercase tracking-widest">
          See how detection works
        </p>
        <div className="grid grid-cols-2 gap-2">
          {QUICK_DEMO_SAMPLES.map((sample, i) => (
            <button
              key={i}
              onClick={() => handleDemo(sample)}
              disabled={loading}
              className="text-xs bg-gray-800/60 hover:bg-gray-800 disabled:opacity-40 text-gray-500 hover:text-gray-300 border border-gray-800 hover:border-gray-700 px-3 py-2 rounded-lg transition-all duration-150 text-left"
            >
              <span className="block font-medium text-gray-400 mb-0.5">{sample.label}</span>
              <span className="block text-gray-600 truncate">{sample.text.slice(0, 48)}…</span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-gray-700">
        Analyzed by Claude AI · never stored
      </p>
    </motion.div>
  );
}
