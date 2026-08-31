import React, { useState, useEffect } from 'react';

export const AnimatedBmwRoad: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const currentScroll = window.scrollY;
      // Calculate progress ratio (0 at top, 1 at bottom of page)
      const progress = Math.min(1, Math.max(0, currentScroll / totalHeight));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth exponential fade-in:
  // At the top/middle: almost invisible (0.02 - 0.08)
  // Reaching the bottom: smoothly reveals clean, ambient neon road graphics (up to ~0.85)
  const roadOpacity = Math.max(0.02, Math.pow(scrollProgress, 2.2) * 0.88);
  const glowIntensity = Math.pow(scrollProgress, 1.8);

  return (
    <div
      className="relative w-full overflow-hidden transition-opacity duration-700 pointer-events-none select-none border-t border-[#00dfbf]/15"
      style={{
        opacity: roadOpacity,
        height: '190px',
        background: 'linear-gradient(180deg, rgba(2, 16, 13, 0.4) 0%, rgba(1, 10, 8, 0.95) 100%)',
      }}
    >
      {/* Ambient Horizon Emerald Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-24 bg-gradient-to-b from-[#00dfbf]/20 via-[#04635c]/10 to-transparent blur-2xl rounded-full transition-transform duration-700"
        style={{ transform: `translateX(-50%) scale(${0.8 + glowIntensity * 0.4})` }}
      />

      {/* Side Ambient Light Trails */}
      <div className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[#00dfbf]/10 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-[#00dfbf]/10 to-transparent" />

      {/* SVG Modern Perspective Highway Graphics */}
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Subtle Road Bed Gradient */}
          <linearGradient id="roadSurfaceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#04635c" stopOpacity="0.05" />
            <stop offset="40%" stopColor="#052822" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#011410" stopOpacity="0.85" />
          </linearGradient>

          {/* Neon Track Border Gradient */}
          <linearGradient id="trackBorderGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00dfbf" stopOpacity="0.1" />
            <stop offset="60%" stopColor="#00dfbf" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#38ef7d" stopOpacity="0.9" />
          </linearGradient>

          {/* Speed Light Streak Gradients */}
          <linearGradient id="speedBeamLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00dfbf" stopOpacity="0" />
            <stop offset="70%" stopColor="#00dfbf" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#38ef7d" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="speedBeamRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38ef7d" stopOpacity="0" />
            <stop offset="70%" stopColor="#38ef7d" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00dfbf" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Perspective Road Polygon */}
        <polygon
          points="480,0 720,0 1120,200 80,200"
          fill="url(#roadSurfaceGrad)"
          stroke="#00dfbf"
          strokeOpacity={0.15 + scrollProgress * 0.2}
          strokeWidth="1"
        />

        {/* Outer Left Neon Highway Edge */}
        <line
          x1="480"
          y1="0"
          x2="80"
          y2="200"
          stroke="url(#trackBorderGlow)"
          strokeWidth="2.5"
          className="filter drop-shadow-[0_0_6px_#00dfbf]"
        />

        {/* Outer Right Neon Highway Edge */}
        <line
          x1="720"
          y1="0"
          x2="1120"
          y2="200"
          stroke="url(#trackBorderGlow)"
          strokeWidth="2.5"
          className="filter drop-shadow-[0_0_6px_#00dfbf]"
        />

        {/* Horizontal Perspective Distance Rings/Rungs */}
        {[18, 45, 80, 130, 190].map((y, idx) => {
          const ratio = y / 200;
          const leftX = 480 - (480 - 80) * ratio;
          const rightX = 720 + (1120 - 720) * ratio;
          return (
            <line
              key={idx}
              x1={leftX}
              y1={y}
              x2={rightX}
              y2={y}
              stroke="#00dfbf"
              strokeOpacity={0.05 + ratio * 0.18}
              strokeWidth={1 + ratio * 0.8}
            />
          );
        })}

        {/* Center Animated Dashed Highway Dividers */}
        <line
          x1="600"
          y1="0"
          x2="600"
          y2="200"
          stroke="#00dfbf"
          strokeWidth="3.5"
          strokeDasharray="14 18"
          className="filter drop-shadow-[0_0_8px_#00dfbf]"
          style={{ animation: 'highwayMotion 0.6s linear infinite' }}
        />

        {/* Left Perspective Lane Divider */}
        <line
          x1="540"
          y1="0"
          x2="340"
          y2="200"
          stroke="url(#speedBeamLeft)"
          strokeWidth="2"
          strokeDasharray="10 16"
          style={{ animation: 'highwayMotion 0.6s linear infinite' }}
        />

        {/* Right Perspective Lane Divider */}
        <line
          x1="660"
          y1="0"
          x2="860"
          y2="200"
          stroke="url(#speedBeamRight)"
          strokeWidth="2"
          strokeDasharray="10 16"
          style={{ animation: 'highwayMotion 0.6s linear infinite' }}
        />

        {/* Speed Light Ray Flares emerging towards bottom */}
        <line
          x1="590"
          y1="90"
          x2="480"
          y2="195"
          stroke="#00dfbf"
          strokeOpacity={0.4}
          strokeWidth="1.5"
        />
        <line
          x1="610"
          y1="90"
          x2="720"
          y2="195"
          stroke="#38ef7d"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
      </svg>

      <style>{`
        @keyframes highwayMotion {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -32;
          }
        }
      `}</style>
    </div>
  );
};
