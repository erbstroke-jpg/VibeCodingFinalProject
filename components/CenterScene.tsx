// components/CenterScene.tsx
"use client";

/**
 * Night scene viewed from outside: a round window glowing warm,
 * cat silhouette inside, plant, rain on the glass, distant stars.
 */
export function CenterScene() {
  return (
    <div className="pointer-events-none relative size-[300px] sm:size-[360px]">
      <svg
        viewBox="0 0 360 360"
        className="size-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Warm interior glow — like a desk lamp inside the room */}
          <radialGradient id="lamplight" cx="50%" cy="55%" r="55%">
            <stop offset="0%"   stopColor="#fff2c8" />
            <stop offset="35%"  stopColor="#f4c87a" />
            <stop offset="70%"  stopColor="#c8804a" />
            <stop offset="100%" stopColor="#5a3a30" />
          </radialGradient>
          {/* Halo around window — light bleeds onto the dark exterior */}
          <radialGradient id="exterior-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#f4c87a" stopOpacity="0.5" />
            <stop offset="60%"  stopColor="#f4c87a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#f4c87a" stopOpacity="0" />
          </radialGradient>
          <clipPath id="window-clip-night">
            <circle cx="180" cy="180" r="125" />
          </clipPath>
        </defs>

        {/* Outer warm halo — bleeds beyond the frame */}
        <circle cx="180" cy="180" r="170" fill="url(#exterior-glow)" />

        {/* Wooden frame */}
        <circle cx="180" cy="180" r="135" fill="#3a2418" />
        <circle cx="180" cy="180" r="128" fill="#5a3826" />

        {/* Interior lit room */}
        <g clipPath="url(#window-clip-night)">
          <rect x="55" y="55" width="250" height="250" fill="url(#lamplight)" className="lamp-flicker" />

          {/* Bookshelf silhouettes on the back wall */}
          <g opacity="0.35" fill="#3a1e10">
            <rect x="70"  y="155" width="6"  height="38" />
            <rect x="78"  y="148" width="5"  height="45" />
            <rect x="85"  y="158" width="6"  height="35" />
            <rect x="93"  y="152" width="4"  height="42" />
            <rect x="100" y="160" width="6"  height="33" />
            <rect x="108" y="150" width="5"  height="44" />
            <rect x="115" y="156" width="6"  height="38" />
          </g>

          {/* Window sill / table */}
          <rect x="55" y="245" width="250" height="60" fill="#3a1e10" />
          <rect x="55" y="240" width="250" height="6"  fill="#5a3220" />

          {/* A book on the sill */}
          <g transform="translate(160, 224)">
            <rect width="44" height="6" rx="1" fill="#7a4030" />
            <rect width="44" height="2" y="6" fill="#5a2a20" />
            <line x1="6" y1="3" x2="38" y2="3" stroke="#f4c87a" strokeWidth="0.4" opacity="0.5" />
          </g>

          {/* Tea cup with steam */}
          <g transform="translate(218, 218)">
            <ellipse cx="10" cy="20" rx="11" ry="3" fill="#3a1e10" opacity="0.4" />
            <path d="M 0 8 L 2 22 Q 2 24 4 24 L 16 24 Q 18 24 18 22 L 20 8 Z" fill="#e8d4b8" />
            <path d="M 18 12 Q 24 12 24 16 Q 24 20 18 20" fill="none" stroke="#e8d4b8" strokeWidth="2" />
            <ellipse cx="10" cy="9" rx="9" ry="2" fill="#6a3826" />
            {/* steam */}
            <path d="M 6 4 Q 8 0 6 -4 Q 4 -8 7 -10" fill="none" stroke="#fff8e0" strokeWidth="0.8" opacity="0.5" />
            <path d="M 14 4 Q 12 0 14 -4 Q 16 -8 13 -10" fill="none" stroke="#fff8e0" strokeWidth="0.8" opacity="0.5" />
          </g>

          {/* Cat silhouette curled on the sill — looking out */}
          <g transform="translate(85, 200)">
            <ellipse cx="28" cy="48" rx="32" ry="13" fill="#1a0e08" />
            <ellipse cx="28" cy="38" rx="26" ry="22" fill="#1a0e08" />
            <circle cx="55" cy="28" r="14" fill="#1a0e08" />
            {/* ears */}
            <path d="M 44 18 L 47 6 L 53 20 Z" fill="#1a0e08" />
            <path d="M 60 18 L 67 8 L 64 22 Z" fill="#1a0e08" />
            {/* tail */}
            <path
              className="cat-tail"
              d="M -4 50 Q -20 36 -14 22 Q -10 28 -8 38"
              fill="#1a0e08"
              stroke="#1a0e08"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* glowing eyes */}
            <circle cx="56" cy="26" r="1.4" fill="#f4c87a" />
            <circle cx="62" cy="26" r="1.4" fill="#f4c87a" />
          </g>

          {/* Houseplant */}
          <g transform="translate(245, 195)">
            <path d="M 0 42 L 6 64 L 38 64 L 44 42 Z" fill="#2a1810" />
            <rect x="-2" y="38" width="48" height="6" rx="1" fill="#3a2418" />
            <g className="leaf-sway" style={{ animationDelay: "0s" }}>
              <ellipse cx="14" cy="22" rx="9" ry="16" fill="#2a4a2a" transform="rotate(-25 14 22)" />
            </g>
            <g className="leaf-sway" style={{ animationDelay: "1.5s" }}>
              <ellipse cx="22" cy="10" rx="8" ry="18" fill="#3a5a3a" />
            </g>
            <g className="leaf-sway" style={{ animationDelay: "3s" }}>
              <ellipse cx="32" cy="22" rx="9" ry="16" fill="#2a4a2a" transform="rotate(25 32 22)" />
            </g>
          </g>

          {/* ---------- Rain on the glass ---------- */}
          {[
            { x: 70,  delay: 0,   dur: 1.6 },
            { x: 95,  delay: 0.8, dur: 2.0 },
            { x: 115, delay: 0.3, dur: 1.4 },
            { x: 145, delay: 1.2, dur: 1.8 },
            { x: 168, delay: 0.6, dur: 1.5 },
            { x: 195, delay: 0.0, dur: 1.7 },
            { x: 220, delay: 1.0, dur: 1.9 },
            { x: 248, delay: 0.4, dur: 1.6 },
            { x: 270, delay: 0.9, dur: 1.4 },
            { x: 295, delay: 0.2, dur: 1.7 },
          ].map((d, i) => (
            <g key={i}>
              <ellipse
                cx={d.x}
                cy="55"
                rx="1.4"
                ry="6"
                fill="#fff8e0"
                opacity="0.55"
                className="rain-drop"
                style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}
              />
              <ellipse
                cx={d.x + 4}
                cy="55"
                rx="1.4"
                ry="6"
                fill="#fff8e0"
                opacity="0.4"
                className="rain-drop"
                style={{ animationDelay: `${d.delay + 0.7}s`, animationDuration: `${d.dur + 0.2}s` }}
              />
            </g>
          ))}
        </g>

        {/* Window mullions */}
        <line x1="180" y1="55"  x2="180" y2="305" stroke="#3a2418" strokeWidth="5" />
        <line x1="55"  y1="180" x2="305" y2="180" stroke="#3a2418" strokeWidth="5" />

        {/* Inner glass shadow */}
        <circle
          cx="180" cy="180" r="125"
          fill="none"
          stroke="rgba(0,0,0,0.4)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
