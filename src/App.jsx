import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InputPanel from "./components/InputPanel";
import AnalysisDashboard from "./components/AnalysisDashboard";
import SourceDetectedScreen from "./components/SourceDetectedScreen";
import LoadingBrain from "./components/LoadingBrain";
import { analyzeThought } from "./lib/claude";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAnalyze(text) {
    if (!text?.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeThought(text);
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setResult(null);
    setError(null);
  }

  const showInput = !result && !loading;
  const showLoading = loading;
  const showPersonal = result?.is_personal === true;
  const showNonPersonal = result?.is_personal === false;

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Header */}
      <header className="border-b border-gray-900">
        <div className="max-w-4xl mx-auto px-4 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Thought Multiverse Detector
            </h1>
            <p className="text-gray-600 text-xs mt-0.5">
              Cognitive authenticity engine powered by Claude AI
            </p>
          </div>
          {result && (
            <button
              onClick={handleReset}
              className="text-xs text-gray-500 hover:text-gray-300 border border-gray-800 hover:border-gray-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              ← New analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero — only shown on input screen */}
        <AnimatePresence mode="wait">
          {showInput && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                Is it really{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  your thought?
                </span>
              </h2>
              <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
                Paste anything — a raw idea, a LinkedIn post, something you Googled, a caption, or a bio.
                Claude will first authenticate the source, then map your cognitive multiverse across parallel realities.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input panel */}
        <AnimatePresence mode="wait">
          {showInput && (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <InputPanel onAnalyze={handleAnalyze} loading={loading} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading */}
        <AnimatePresence>
          {showLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <LoadingBrain />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 bg-red-500/10 border border-red-500/30 rounded-xl p-5 text-center"
            >
              <p className="text-red-400 font-medium mb-1">Analysis failed</p>
              <p className="text-red-300/70 text-sm">{error}</p>
              <button
                onClick={handleReset}
                className="mt-4 text-sm text-red-400 hover:text-red-300 underline underline-offset-2"
              >
                Try again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Personal: full dashboard */}
        {showPersonal && (
          <AnalysisDashboard result={result} onReset={handleReset} />
        )}

        {/* Non-personal: source detected */}
        {showNonPersonal && (
          <SourceDetectedScreen result={result} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 mt-16 py-6">
        <p className="text-center text-gray-700 text-xs">
          Built with Claude claude-sonnet-4-6 · Vite · React · TailwindCSS · Framer Motion · Recharts
        </p>
      </footer>
    </div>
  );
}
