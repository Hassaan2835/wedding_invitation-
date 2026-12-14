import React from 'react';

/**
 * Ornate Mughal Jharokha Scalloped Arch SVG frame overlay
 */
export function MughalArchFrame({ className = '', strokeColor = '#D4AF37' }) {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldGradArch" x1="0" y1="0" x2="400" y2="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8912D" />
          <stop offset="35%" stopColor="#F3E5AB" />
          <stop offset="65%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A721A" />
        </linearGradient>
      </defs>
      {/* Outer hairline rectangle */}
      <rect x="10" y="10" width="380" height="500" rx="4" stroke="url(#goldGradArch)" strokeWidth="1" strokeOpacity="0.45" />
      {/* Scalloped Mughal Cusped Arch */}
      <path
        d="M 32 500 L 32 190
           C 32 162, 52 148, 66 136
           C 58 114, 74 96, 94 90
           C 92 68, 112 52, 134 52
           C 142 32, 168 24, 200 14
           C 232 24, 258 32, 266 52
           C 288 52, 308 68, 306 90
           C 326 96, 342 114, 334 136
           C 348 148, 368 162, 368 190
           L 368 500 Z"
        stroke="url(#goldGradArch)"
        strokeWidth="1.6"
        strokeOpacity="0.8"
      />
      {/* Inner delicate arch echo */}
      <path
        d="M 44 490 L 44 195
           C 44 170, 62 158, 74 146
           C 68 126, 82 110, 102 104
           C 100 84, 118 68, 140 68
           C 148 48, 172 40, 200 30
           C 228 40, 252 48, 260 68
           C 282 68, 300 84, 298 104
           C 318 110, 332 126, 326 146
           C 338 158, 356 170, 356 195
           L 356 490 Z"
        stroke={strokeColor}
        strokeWidth="0.75"
        strokeOpacity="0.4"
        strokeDasharray="3 4"
      />
      {/* Top Finial Kalash */}
      <circle cx="200" cy="12" r="3" fill="#F3E5AB" />
      <path d="M 196 22 L 200 14 L 204 22 Z" fill="url(#goldGradArch)" />
      {/* Corner rosettes */}
      {[
        [24, 24],
        [376, 24],
        [24, 496],
        [376, 496],
      ].map(([cx, cy], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy})`}>
          <circle r="5" stroke="url(#goldGradArch)" strokeWidth="1" fill="none" />
          <circle r="2" fill="#F3E5AB" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Horizontal Ornate Section Divider with Diamond Lotus Motif
 */
export function RoyalDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`} aria-hidden="true">
      <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-[#F3E5AB]" />
      <svg width="38" height="20" viewBox="0 0 38 20" fill="none">
        <path
          d="M19 1L23.5 10L19 19L14.5 10L19 1Z"
          stroke="#F3E5AB"
          strokeWidth="1.2"
          fill="#D4AF37"
          fillOpacity="0.25"
        />
        <circle cx="7" cy="10" r="2" fill="#D4AF37" />
        <circle cx="31" cy="10" r="2" fill="#D4AF37" />
        <path d="M11 10H14.5M23.5 10H27" stroke="#D4AF37" strokeWidth="1" />
      </svg>
      <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-[#F3E5AB]" />
    </div>
  );
}

/**
 * Hanging Moroccan/Mughal Brass Lantern SVG
 */
export function HangingLantern({ className = '', size = 56 }) {
  return (
    <svg
      width={size}
      height={size * 2.2}
      viewBox="0 0 60 132"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F3C65F" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Chain */}
      <line x1="30" y1="0" x2="30" y2="42" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="30" cy="45" r="3" stroke="#F3E5AB" strokeWidth="1.2" />
      {/* Dome */}
      <path d="M22 56 C22 49, 38 49, 38 56 Z" fill="#B8912D" stroke="#F3E5AB" strokeWidth="1" />
      {/* Body */}
      <path
        d="M17 56 L43 56 L47 78 L39 98 L21 98 L13 78 Z"
        fill="rgba(212,175,55,0.14)"
        stroke="#F3E5AB"
        strokeWidth="1.3"
      />
      {/* Warm inner glow */}
      <circle cx="30" cy="77" r="22" fill="url(#lanternGlow)" />
      {/* Lattice lines */}
      <path d="M30 56 V98 M22 56 L26 98 M38 56 L34 98" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.7" />
      {/* Bottom finial */}
      <path d="M26 98 L30 110 L34 98 Z" fill="#D4AF37" />
      <circle cx="30" cy="113" r="2" fill="#F3E5AB" />
    </svg>
  );
}

/**
 * Corner Botanical Floral Filigree SVG
 */
export function BotanicalCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 134 C 6 72, 26 24, 134 6"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeOpacity="0.7"
      />
      <path
        d="M14 114 C 18 70, 46 34, 112 18"
        stroke="#F3E5AB"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeDasharray="2 3"
      />
      {/* Leaves */}
      <path d="M28 84 C 14 72, 18 54, 34 64 C 38 72, 34 80, 28 84 Z" fill="#185C48" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M52 52 C 42 36, 52 24, 64 38 C 64 46, 58 50, 52 52 Z" fill="#185C48" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M84 28 C 82 14, 98 10, 102 24 C 98 30, 90 30, 84 28 Z" fill="#185C48" stroke="#D4AF37" strokeWidth="0.9" />
      {/* Ivory/Gold Blossom */}
      <g transform="translate(36, 36)">
        <circle cx="0" cy="-8" r="5" fill="#FBF8F1" fillOpacity="0.85" />
        <circle cx="8" cy="0" r="5" fill="#FBF8F1" fillOpacity="0.85" />
        <circle cx="0" cy="8" r="5" fill="#FBF8F1" fillOpacity="0.85" />
        <circle cx="-8" cy="0" r="5" fill="#FBF8F1" fillOpacity="0.85" />
        <circle cx="0" cy="0" r="4" fill="#D4AF37" />
      </g>
    </svg>
  );
}

/**
 * Bespoke Event Scene Vector Backdrop (zero external dependencies, 4K crisp!)
 */
export function EventArtworkBanner({ eventId }) {
  if (eventId === 'mehndi') {
    return (
      <svg viewBox="0 0 600 320" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="mehndiSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05211A" />
            <stop offset="60%" stopColor="#124231" />
            <stop offset="100%" stopColor="#264D2B" />
          </linearGradient>
          <radialGradient id="marigoldGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#06231D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="320" fill="url(#mehndiSky)" />
        <rect width="600" height="320" fill="url(#marigoldGlow)" />
        {/* Marigold & Jasmine Hanging Garlands */}
        {[50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={95 + (i % 3) * 28} stroke="#FBF8F1" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="3 4" />
            {[20, 42, 64, 86].map((y, j) => (
              <circle
                key={y}
                cx={x}
                cy={y + (i % 3) * 8}
                r={j === 3 ? 8 : 5.5}
                fill={j % 2 === 0 ? '#F59E0B' : '#FDE68A'}
                opacity="0.9"
              />
            ))}
          </g>
        ))}
        {/* Mughal Archway Silhouette */}
        <path
          d="M 80 320 L 80 150 C 80 95, 190 70, 300 40 C 410 70, 520 95, 520 150 L 520 320 Z"
          fill="rgba(6,35,29,0.55)"
          stroke="#D4AF37"
          strokeWidth="1.8"
        />
        {/* Glowing Brass Diyas */}
        {[170, 235, 300, 365, 430].map((x) => (
          <g key={x} transform={`translate(${x}, 270)`}>
            <ellipse cx="0" cy="0" rx="18" ry="6" fill="#B8912D" />
            <path d="M-8 -8 Q0 -26 8 -8 Q0 -2 -8 -8Z" fill="#FEF08A" />
            <circle cx="0" cy="-12" r="22" fill="#F59E0B" fillOpacity="0.18" />
          </g>
        ))}
      </svg>
    );
  }

  if (eventId === 'nikah') {
    return (
      <svg viewBox="0 0 600 320" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="nikahSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082820" />
            <stop offset="65%" stopColor="#124738" />
            <stop offset="100%" stopColor="#1E5D4A" />
          </linearGradient>
          <radialGradient id="sunBeam" cx="50%" cy="25%" r="55%">
            <stop offset="0%" stopColor="#FDF6E2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06231D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="320" fill="url(#nikahSky)" />
        <rect width="600" height="320" fill="url(#sunBeam)" />
        {/* Crescent Moon & Stars */}
        <path d="M 300 46 A 22 22 0 1 0 324 72 A 17 17 0 1 1 300 46 Z" fill="#F3E5AB" opacity="0.9" />
        {/* Triple Marble Domes */}
        <path d="M 180 280 L 180 185 C 180 140, 230 120, 300 92 C 370 120, 420 140, 420 185 L 420 280 Z" fill="rgba(251,248,241,0.08)" stroke="#F3E5AB" strokeWidth="1.5" />
        <path d="M 90 290 L 90 215 C 90 188, 125 174, 150 158 C 175 174, 210 188, 210 215 L 210 290 Z" fill="rgba(251,248,241,0.05)" stroke="#D4AF37" strokeWidth="1" />
        <path d="M 390 290 L 390 215 C 390 188, 425 174, 450 158 C 475 174, 510 188, 510 215 L 510 290 Z" fill="rgba(251,248,241,0.05)" stroke="#D4AF37" strokeWidth="1" />
        {/* White Jasmine Curtain */}
        {[220, 260, 300, 340, 380].map((x) => (
          <g key={x}>
            <line x1={x} y1="115" x2={x} y2="225" stroke="#FBF8F1" strokeWidth="1" strokeOpacity="0.4" />
            <circle cx={x} cy="225" r="5" fill="#FBF8F1" opacity="0.85" />
          </g>
        ))}
      </svg>
    );
  }

  if (eventId === 'barat') {
    return (
      <svg viewBox="0 0 600 320" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="baratBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B0A0E" />
            <stop offset="50%" stopColor="#08241D" />
            <stop offset="100%" stopColor="#2A0B12" />
          </linearGradient>
          <radialGradient id="chandelierLight" cx="50%" cy="30%" r="55%">
            <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="320" fill="url(#baratBg)" />
        <rect width="600" height="320" fill="url(#chandelierLight)" />
        {/* Royal Chandelier */}
        <line x1="300" y1="0" x2="300" y2="55" stroke="#D4AF37" strokeWidth="2" />
        <path d="M 225 90 Q 300 130 375 90 Q 300 65 225 90 Z" fill="none" stroke="#F3E5AB" strokeWidth="1.5" />
        <path d="M 255 68 Q 300 96 345 68" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
        {[240, 270, 300, 330, 360].map((x) => (
          <circle key={x} cx={x} cy="92" r="4" fill="#FFF7D6" />
        ))}
        {/* Crimson Velvet Drapes */}
        <path d="M 0 0 Q 120 120 40 320 L 0 320 Z" fill="#7A1C24" fillOpacity="0.65" />
        <path d="M 600 0 Q 480 120 560 320 L 600 320 Z" fill="#7A1C24" fillOpacity="0.65" />
        {/* Palace reflection pool */}
        <rect x="0" y="265" width="600" height="55" fill="rgba(212,175,55,0.08)" />
        <line x1="120" y1="265" x2="480" y2="265" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
    );
  }

  // Walima
  return (
    <svg viewBox="0 0 600 320" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="walimaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#041914" />
          <stop offset="55%" stopColor="#0B3B2E" />
          <stop offset="100%" stopColor="#124F3E" />
        </linearGradient>
        <radialGradient id="starlightGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#A3BFA8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#041914" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="320" fill="url(#walimaBg)" />
      <rect width="600" height="320" fill="url(#starlightGlow)" />
      {/* Starry Twilight Canopy */}
      {[
        [90, 42], [145, 76], [210, 34], [275, 58], [340, 28], [415, 65], [490, 40], [530, 88],
        [120, 120], [465, 118],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 2 : 1.3} fill="#F3E5AB" opacity="0.85" />
      ))}
      {/* Grand Banquet Arch */}
      <path
        d="M 100 320 L 100 165 C 100 110, 195 85, 300 56 C 405 85, 500 110, 500 165 L 500 320"
        fill="none"
        stroke="#F3E5AB"
        strokeWidth="1.4"
        strokeOpacity="0.65"
      />
      {/* Candelabra Silhouettes */}
      {[200, 300, 400].map((x) => (
        <g key={x} transform={`translate(${x}, 255)`}>
          <line x1="0" y1="0" x2="0" y2="65" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="-12" cy="-6" r="3" fill="#FEF08A" />
          <circle cx="0" cy="-12" r="3.5" fill="#FEF08A" />
          <circle cx="12" cy="-6" r="3" fill="#FEF08A" />
        </g>
      ))}
    </svg>
  );
}
