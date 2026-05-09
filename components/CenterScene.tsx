// components/CenterScene.tsx
"use client";

/**
 * A large round window. Cool blue night, rain on the glass.
 * No characters or details — just the window itself.
 */
export function CenterScene() {
  return (
    <div className="pointer-events-none relative size-[420px] sm:size-[520px]">
      <svg
        viewBox="0 0 520 520"
        className="size-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Cool blue night view through the glass */}
          <radialGradient id="night-view" cx="50%" cy="40%" r="60%">
            <stop offset="0%"   stopColor="#3a5878" />
            <stop offset="55%"  stopColor="#1f3a5c" />
            <stop offset="100%" stopColor="#0e1f3a" />
          </radialGradient>
          {/* Subtle outer halo so the window sits in the page warmly */}
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#6080a8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#6080a8" stopOpacity="0" />
          </radialGradient>
          <clipPath id="glass-clip">
            <circle cx="260" cy="260" r="220" />
          </clipPath>
        </defs>

        {/* Outer subtle halo */}
        <circle cx="260" cy="260" r="260" fill="url(#halo)" />

        {/* Wooden frame, thicker outer */}
        <circle cx="260" cy="260" r="232" fill="#2a1a12" />
        <circle cx="260" cy="260" r="225" fill="#3a2418" />

        {/* Glass area */}
        <g clipPath="url(#glass-clip)">
          {/* Sky/view */}
          <rect x="40" y="40" width="440" height="440" fill="url(#night-view)" />

          {/* A few distant lights / window dots in the city */}
          <circle cx="120" cy="350" r="1.5" fill="#f4c87a" opacity="0.6" />
          <circle cx="145" cy="365" r="1.2" fill="#f4c87a" opacity="0.5" />
          <circle cx="180" cy="340" r="1.5" fill="#f4c87a" opacity="0.7" />
          <circle cx="220" cy="370" r="1.2" fill="#f4c87a" opacity="0.55" />
          <circle cx="320" cy="360" r="1.5" fill="#f4c87a" opacity="0.6" />
          <circle cx="360" cy="345" r="1.2" fill="#f4c87a" opacity="0.5" />
          <circle cx="395" cy="365" r="1.5" fill="#f4c87a" opacity="0.65" />

          {/* Distant city skyline silhouette */}
          <path
            d="M 40 400 L 80 380 L 80 360 L 110 360 L 110 390 L 150 390 L 150 350 L 200 350 L 200 380 L 240 380 L 240 340 L 290 340 L 290 380 L 340 380 L 340 360 L 390 360 L 390 380 L 440 380 L 480 400 L 480 480 L 40 480 Z"
            fill="#0a1828"
            opacity="0.85"
          />

          {/* Many rain streaks running down the glass */}
          {Array.from({ length: 26 }).map((_, i) => {
            const x = 60 + (i * 17) % 420;
            const delay = (i * 0.27) % 2;
            const dur = 1.4 + (i % 5) * 0.18;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={50}
                rx="1.4"
                ry="9"
                fill="#a8c8e8"
                opacity="0.55"
                className="rain-drop"
                style={{
                  animationDelay: `${delay}s`,
                  animationDuration: `${dur}s`,
                }}
              />
            );
          })}
          {Array.from({ length: 22 }).map((_, i) => {
            const x = 70 + (i * 19 + 11) % 410;
            const delay = (i * 0.31 + 0.5) % 2;
            const dur = 1.6 + (i % 4) * 0.2;
            return (
              <ellipse
                key={`b-${i}`}
                cx={x}
                cy={50}
                rx="1.2"
                ry="7"
                fill="#a8c8e8"
                opacity="0.4"
                className="rain-drop"
                style={{
                  animationDelay: `${delay}s`,
                  animationDuration: `${dur}s`,
                }}
              />
            );
          })}

          {/* Static water beads on the glass — they don't move, just shine */}
          <circle cx="120" cy="180" r="3" fill="#cce0f5" opacity="0.5" />
          <circle cx="130" cy="178" r="1.5" fill="#fff" opacity="0.7" />
          <circle cx="280" cy="220" r="2.5" fill="#cce0f5" opacity="0.5" />
          <circle cx="287" cy="218" r="1.2" fill="#fff" opacity="0.7" />
          <circle cx="380" cy="160" r="3.5" fill="#cce0f5" opacity="0.5" />
          <circle cx="389" cy="156" r="1.6" fill="#fff" opacity="0.7" />
          <circle cx="200" cy="290" r="2.2" fill="#cce0f5" opacity="0.5" />
          <circle cx="206" cy="287" r="1" fill="#fff" opacity="0.7" />
          <circle cx="350" cy="280" r="2.8" fill="#cce0f5" opacity="0.5" />
          <circle cx="358" cy="276" r="1.4" fill="#fff" opacity="0.7" />
        </g>

        {/* Window mullions (cross divider) */}
        <line x1="260" y1="40"  x2="260" y2="480" stroke="#2a1a12" strokeWidth="6" />
        <line x1="40"  y1="260" x2="480" y2="260" stroke="#2a1a12" strokeWidth="6" />

        {/* Inner glass shadow ring */}
        <circle cx="260" cy="260" r="220" fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="2" />
      </svg>
    </div>
  );
}
