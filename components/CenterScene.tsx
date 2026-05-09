// components/CenterScene.tsx
"use client";

/**
 * Hand-drawn SVG scene: a window at sunset, rain on the glass,
 * a cat silhouette on the sill, a houseplant beside it.
 * All animated with CSS — no external assets.
 */
export function CenterScene() {
  return (
    <div className="pointer-events-none relative size-[300px] sm:size-[360px]">
      <svg
        viewBox="0 0 360 360"
        className="size-full drop-shadow-[0_8px_32px_rgba(61,40,23,0.18)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Window frame circle backdrop */}
        <defs>
          <radialGradient id="sunset" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffd9b3" />
            <stop offset="40%" stopColor="#f6c8a0" />
            <stop offset="75%" stopColor="#e89a85" />
            <stop offset="100%" stopColor="#c08fa8" />
          </radialGradient>
          <linearGradient id="distant-hills" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a7caa" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6b5478" stopOpacity="0.7" />
          </linearGradient>
          <clipPath id="window-clip">
            <circle cx="180" cy="170" r="130" />
          </clipPath>
        </defs>

        {/* Outer round window frame — wooden */}
        <circle cx="180" cy="170" r="138" fill="#8b6243" />
        <circle cx="180" cy="170" r="132" fill="#a07650" />

        {/* Sky inside window */}
        <g clipPath="url(#window-clip)">
          <rect x="50" y="40" width="260" height="260" fill="url(#sunset)" />

          {/* Sun */}
          <circle cx="220" cy="155" r="30" fill="#fff2d6" opacity="0.9" />
          <circle cx="220" cy="155" r="22" fill="#fff8e8" />

          {/* Distant clouds */}
          <ellipse cx="115" cy="120" rx="32" ry="8" fill="#fff" opacity="0.5" />
          <ellipse cx="245" cy="105" rx="28" ry="6" fill="#fff" opacity="0.45" />
          <ellipse cx="160" cy="95"  rx="20" ry="5" fill="#fff" opacity="0.4" />

          {/* Distant hills */}
          <path
            d="M 50 220 Q 90 180 130 200 T 210 195 T 290 205 T 360 220 L 360 300 L 50 300 Z"
            fill="url(#distant-hills)"
          />
          <path
            d="M 50 240 Q 110 215 170 230 T 280 235 T 360 240 L 360 300 L 50 300 Z"
            fill="#7a5d8c"
            opacity="0.55"
          />

          {/* Window sill foreground */}
          <rect x="50" y="252" width="260" height="48" fill="#5d4030" />
          <rect x="50" y="248" width="260" height="6"  fill="#7a5440" />

          {/* ---------- Rain droplets running down the glass ---------- */}
          {[
            { x: 70,  delay: 0,   dur: 1.6 },
            { x: 95,  delay: 0.8, dur: 2.0 },
            { x: 115, delay: 0.3, dur: 1.4 },
            { x: 140, delay: 1.2, dur: 1.8 },
            { x: 165, delay: 0.6, dur: 1.5 },
            { x: 195, delay: 0.0, dur: 1.7 },
            { x: 215, delay: 1.0, dur: 1.9 },
            { x: 245, delay: 0.4, dur: 1.6 },
            { x: 265, delay: 0.9, dur: 1.4 },
            { x: 290, delay: 0.2, dur: 1.7 },
          ].map((d, i) => (
            <g key={i}>
              {/* repeat each drop with two phase offsets for continuous rain */}
              <ellipse
                cx={d.x}
                cy="40"
                rx="1.5"
                ry="6"
                fill="#ffffff"
                opacity="0.5"
                className="rain-drop"
                style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}
              />
              <ellipse
                cx={d.x + 4}
                cy="40"
                rx="1.5"
                ry="6"
                fill="#ffffff"
                opacity="0.4"
                className="rain-drop"
                style={{ animationDelay: `${d.delay + 0.7}s`, animationDuration: `${d.dur + 0.2}s` }}
              />
            </g>
          ))}

          {/* ---------- Cat on the windowsill (silhouette) ---------- */}
          <g transform="translate(115, 200)">
            {/* body */}
            <ellipse cx="22" cy="48" rx="26" ry="12" fill="#2a1a14" />
            <ellipse cx="22" cy="40" rx="22" ry="20" fill="#2a1a14" />
            {/* head */}
            <circle cx="46" cy="32" r="13" fill="#2a1a14" />
            {/* ears */}
            <path d="M 36 22 L 39 12 L 44 24 Z" fill="#2a1a14" />
            <path d="M 50 22 L 56 14 L 53 26 Z" fill="#2a1a14" />
            {/* tail */}
            <path
              className="cat-tail"
              d="M -2 50 Q -16 36 -10 22 Q -6 28 -4 38"
              fill="#2a1a14"
              stroke="#2a1a14"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* eye glint */}
            <circle cx="48" cy="30" r="1.4" fill="#fff8c8" opacity="0.9" />
          </g>

          {/* ---------- Houseplant in pot ---------- */}
          <g transform="translate(238, 196)">
            {/* pot */}
            <path d="M 0 38 L 6 60 L 38 60 L 44 38 Z" fill="#a85f3e" />
            <rect x="-2" y="34" width="48" height="6" rx="1" fill="#c47a52" />
            {/* leaves — three leaf-sway groups for organic movement */}
            <g className="leaf-sway" style={{ animationDelay: "0s" }}>
              <ellipse cx="14" cy="20" rx="8" ry="14" fill="#5d8a4a" transform="rotate(-25 14 20)" />
            </g>
            <g className="leaf-sway" style={{ animationDelay: "1.5s" }}>
              <ellipse cx="22" cy="10" rx="7" ry="16" fill="#6b9a52" />
            </g>
            <g className="leaf-sway" style={{ animationDelay: "3s" }}>
              <ellipse cx="32" cy="22" rx="8" ry="14" fill="#5d8a4a" transform="rotate(25 32 22)" />
            </g>
          </g>
        </g>

        {/* Cross-shaped window mullions (frame divider) */}
        <line x1="180" y1="40" x2="180" y2="300" stroke="#5d4030" strokeWidth="4" />
        <line x1="50"  y1="170" x2="310" y2="170" stroke="#5d4030" strokeWidth="4" />

        {/* Outer rim shadow */}
        <circle
          cx="180"
          cy="170"
          r="132"
          fill="none"
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
