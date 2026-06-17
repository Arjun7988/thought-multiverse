export default function LoadingBrain() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-8">
      {/* Neural node animation */}
      <div className="relative w-28 h-28">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-spin-slow" />

        {/* SVG brain/neural icon */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full brain-pulse text-indigo-500"
          fill="none"
        >
          {/* Outer glow circle */}
          <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
          {/* Inner neural network pattern */}
          <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.9" />
          <circle cx="30" cy="35" r="4" fill="currentColor" fillOpacity="0.7" />
          <circle cx="70" cy="35" r="4" fill="currentColor" fillOpacity="0.7" />
          <circle cx="25" cy="60" r="3.5" fill="currentColor" fillOpacity="0.6" />
          <circle cx="75" cy="60" r="3.5" fill="currentColor" fillOpacity="0.6" />
          <circle cx="50" cy="75" r="4" fill="currentColor" fillOpacity="0.7" />
          {/* Connections */}
          <line x1="50" y1="50" x2="30" y2="35" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="50" y1="50" x2="70" y2="35" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="50" y1="50" x2="25" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="50" y1="50" x2="75" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="50" y1="50" x2="50" y2="75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="30" y1="35" x2="25" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" />
          <line x1="70" y1="35" x2="75" y2="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" />
          <line x1="25" y1="60" x2="50" y2="75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" />
          <line x1="75" y1="60" x2="50" y2="75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" />
        </svg>

        {/* Orbiting dots */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="orbit-dot-1 w-2.5 h-2.5 rounded-full bg-indigo-400" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="orbit-dot-2 w-2 h-2 rounded-full bg-purple-400" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="orbit-dot-3 w-1.5 h-1.5 rounded-full bg-indigo-300" />
        </div>
      </div>

      {/* Text */}
      <div className="text-center space-y-2">
        <p className="text-indigo-400 font-semibold text-lg tracking-wide">
          Scanning the multiverse…
        </p>
        <div className="flex flex-col gap-1 text-gray-500 text-sm">
          <span>Authenticating thought origin</span>
          <span>Mapping cognitive dimensions</span>
          <span>Generating parallel universes</span>
        </div>
      </div>
    </div>
  );
}
