import React from 'react';

/**
 * Hand-layered SVG rose bloom in pink, peach, or white.
 */
export function RoseSvg({ variant = 'pink', size = 84, className = '' }) {
  const palettes = {
    pink: {
      outer: '#E79AAA',
      mid: '#D87289',
      inner: '#B94964',
      center: '#8E1F2C',
      highlight: '#F8D2D9',
      leaf: '#6F8B68',
    },
    peach: {
      outer: '#F2BEA4',
      mid: '#E79B7C',
      inner: '#CF7458',
      center: '#A64D3C',
      highlight: '#FDE4D3',
      leaf: '#7D926B',
    },
    white: {
      outer: '#F5E7DB',
      mid: '#FBF3EC',
      inner: '#EED6C9',
      center: '#D9AE9E',
      highlight: '#FFFFFF',
      leaf: '#7A916E',
    },
  };

  const c = palettes[variant] || palettes.pink;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle leaves tucked behind */}
      <path
        d="M24 68 C10 66, 6 52, 18 46 C26 52, 28 60, 24 68 Z"
        fill={c.leaf}
        opacity="0.88"
      />
      <path
        d="M74 30 C88 26, 94 40, 82 48 C74 44, 72 36, 74 30 Z"
        fill={c.leaf}
        opacity="0.85"
      />
      {/* Outer petals */}
      <circle cx="50" cy="24" r="19" fill={c.outer} />
      <circle cx="74" cy="40" r="19" fill={c.outer} />
      <circle cx="67" cy="69" r="19" fill={c.outer} />
      <circle cx="33" cy="69" r="19" fill={c.outer} />
      <circle cx="26" cy="40" r="19" fill={c.outer} />
      {/* Soft edge highlights */}
      <path
        d="M36 16 C45 8, 56 8, 64 16"
        stroke={c.highlight}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M15 44 C12 34, 18 25, 28 24"
        stroke={c.highlight}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Mid petals */}
      <circle cx="50" cy="34" r="14.5" fill={c.mid} />
      <circle cx="64" cy="48" r="14" fill={c.mid} />
      <circle cx="56" cy="63" r="14" fill={c.mid} />
      <circle cx="40" cy="61" r="14" fill={c.mid} />
      <circle cx="36" cy="46" r="14" fill={c.mid} />
      {/* Inner petals */}
      <circle cx="50" cy="48" r="16" fill={c.inner} />
      <path
        d="M40 46 C42 36, 58 35, 61 46 C63 54, 54 62, 46 59 C38 56, 36 47, 42 42"
        stroke={c.highlight}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="50" cy="49" r="9.5" fill={c.center} />
      {/* Spiral bud heart */}
      <path
        d="M47 49 C47 46, 53 45, 54 49 C55 53, 49 56, 45 53 C42 50, 44 43, 50 42 C56 41, 59 46, 57 52"
        stroke={c.highlight}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.72"
      />
    </svg>
  );
}

/**
 * Vintage dried rose corner illustration for Stage 2.
 */
export function DriedRoseSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Curved dry stems */}
      <path
        d="M12 10 C42 46, 78 92, 118 148"
        stroke="#6B4D3B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M54 64 C40 94, 34 118, 38 144"
        stroke="#6B4D3B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M78 92 C110 88, 134 94, 156 108"
        stroke="#6B4D3B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Dried muted leaves */}
      <path
        d="M36 96 C18 102, 16 122, 34 134 C46 120, 46 106, 36 96 Z"
        fill="#A49576"
        stroke="#6B4D3B"
        strokeWidth="1.2"
        opacity="0.82"
      />
      <path
        d="M114 90 C130 74, 154 78, 162 96 C142 106, 126 102, 114 90 Z"
        fill="#998A6D"
        stroke="#6B4D3B"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <path
        d="M74 114 C64 134, 70 156, 86 164 C96 146, 90 126, 74 114 Z"
        fill="#B29F80"
        stroke="#6B4D3B"
        strokeWidth="1.2"
        opacity="0.78"
      />
      {/* Tiny dried buds */}
      <ellipse cx="38" cy="146" rx="7" ry="10" transform="rotate(-14 38 146)" fill="#B87A76" stroke="#6B4D3B" strokeWidth="1.2" />
      <ellipse cx="158" cy="110" rx="8" ry="10" transform="rotate(52 158 110)" fill="#C98F82" stroke="#6B4D3B" strokeWidth="1.2" />
      {/* Main dried rose head */}
      <g transform="translate(88, 62) rotate(-28)">
        <path d="M-24 -12 C-30 -32, -8 -44, 6 -30 C18 -40, 36 -24, 24 -6 C34 10, 14 28, 0 18 C-14 28, -32 10, -24 -12 Z" fill="#C4837E" stroke="#6B4D3B" strokeWidth="1.3" />
        <path d="M-16 -8 C-18 -22, 0 -28, 10 -18 C20 -10, 18 8, 2 10 C-10 12, -18 2, -16 -8 Z" fill="#A95F5D" stroke="#6B4D3B" strokeWidth="1.1" />
        <path d="M-7 -4 C-5 -14, 10 -12, 9 -2 C8 6, -4 6, -4 -1 C-4 -6, 3 -6, 4 -1" stroke="#F0D7C9" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </g>
      {/* Twine bow tying stem */}
      <path
        d="M50 62 C36 52, 26 64, 42 70 C54 74, 66 56, 76 62 C82 66, 70 76, 56 70"
        stroke="#A97C50"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M56 72 L48 92" stroke="#A97C50" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M56 72 L68 88" stroke="#A97C50" strokeWidth="1.5" strokeLinecap="round" />
      {/* Second smaller pressed rose */}
      <g transform="translate(122, 150) rotate(35) scale(0.68)">
        <path d="M-24 -12 C-30 -32, -8 -44, 6 -30 C18 -40, 36 -24, 24 -6 C34 10, 14 28, 0 18 C-14 28, -32 10, -24 -12 Z" fill="#D5A092" stroke="#6B4D3B" strokeWidth="1.5" />
        <path d="M-14 -6 C-14 -18, 2 -24, 10 -14 C18 -6, 14 8, 2 10 C-8 10, -14 2, -14 -6 Z" fill="#BA7B6E" stroke="#6B4D3B" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/**
 * Vintage sepia sketch-style illustration of a couple sitting close together.
 */
export function CoupleSketchSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 380 280"
      fill="none"
      role="img"
      aria-label="A sketch illustration of a couple sitting close together"
      className={className}
    >
      {/* Soft warm paper halo behind sketch */}
      <ellipse cx="190" cy="148" rx="146" ry="104" fill="#FFF5E8" opacity="0.62" />

      {/* Tiny sketched hearts floating softly above */}
      <path
        d="M188 52 C188 46, 179 44, 177 50 C175 56, 188 64, 188 64 C188 64, 201 56, 199 50 C197 44, 188 46, 188 52 Z"
        stroke="#8E1F2C"
        strokeWidth="1.8"
        fill="#F3C4CB"
        strokeLinejoin="round"
      />
      <path
        d="M214 38 C214 34, 208 33, 207 37 C206 41, 214 46, 214 46 C214 46, 222 41, 221 37 C220 33, 214 34, 214 38 Z"
        stroke="#8E1F2C"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Ground / bench sketch lines */}
      <path
        d="M52 232 C126 226, 248 225, 328 232"
        stroke="#5A3E36"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M78 240 C150 237, 232 236, 304 241"
        stroke="#5A3E36"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.32"
      />

      {/* Little sketched flowers on the sides */}
      <path d="M78 230 C76 218, 72 208, 70 198" stroke="#6E7F5E" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="70" cy="196" r="4.5" fill="#E8A2AE" stroke="#5A3E36" strokeWidth="1" />
      <path d="M302 230 C304 218, 308 210, 312 200" stroke="#6E7F5E" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="312" cy="198" r="4.5" fill="#F0C1A2" stroke="#5A3E36" strokeWidth="1" />

      {/* Left figure (partner leaning gently) */}
      {/* Hair back */}
      <path
        d="M140 96 C128 100, 122 118, 126 138 C128 148, 134 152, 138 148"
        stroke="#5A3E36"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="152" cy="106" r="21" fill="#FBF0E4" stroke="#5A3E36" strokeWidth="2.2" />
      {/* Soft blush */}
      <ellipse cx="144" cy="112" rx="4" ry="2.2" fill="#E8A2AE" opacity="0.55" />
      {/* Hair top */}
      <path
        d="M132 104 C132 86, 152 78, 168 88 C174 92, 174 98, 170 100 C158 94, 144 96, 134 106"
        fill="#6B4A3E"
        stroke="#5A3E36"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Closed serene eyes */}
      <path d="M146 106 C148 108.5, 151 108.5, 153 106" stroke="#5A3E36" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M158 105 C160 107.5, 163 107.5, 165 105" stroke="#5A3E36" strokeWidth="1.6" strokeLinecap="round" />
      {/* Gentle smile */}
      <path d="M152 115 C155 118, 160 118, 162 115" stroke="#8E1F2C" strokeWidth="1.6" strokeLinecap="round" />
      {/* Sweater / coat body */}
      <path
        d="M134 134 C120 156, 114 192, 114 228 L194 228 C192 192, 186 154, 172 134 Z"
        fill="#F2D9D4"
        stroke="#5A3E36"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Scarf sketch */}
      <path
        d="M140 128 C150 134, 164 134, 172 128 C170 138, 150 140, 138 134 Z"
        fill="#C9737E"
        stroke="#5A3E36"
        strokeWidth="1.5"
      />

      {/* Right figure (leaning head close) */}
      {/* Head tilted gently toward left */}
      <g transform="rotate(-14 218 112)">
        <circle cx="218" cy="112" r="20" fill="#FBF0E4" stroke="#5A3E36" strokeWidth="2.2" />
        {/* Hair flowing over shoulder */}
        <path
          d="M198 110 C198 88, 224 82, 238 98 C246 110, 248 136, 238 158 C230 152, 226 138, 224 126"
          fill="#5A3E36"
          stroke="#5A3E36"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Blush */}
        <ellipse cx="222" cy="118" rx="4" ry="2.2" fill="#E8A2AE" opacity="0.6" />
        {/* Closed peaceful eyes */}
        <path d="M206 112 C208 114.5, 211 114.5, 213 112" stroke="#5A3E36" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M218 111 C220 113.5, 223 113.5, 225 111" stroke="#5A3E36" strokeWidth="1.6" strokeLinecap="round" />
        {/* Tiny smile */}
        <path d="M210 120 C213 123, 217 123, 219 120" stroke="#8E1F2C" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      {/* Dress / cardigan body */}
      <path
        d="M194 142 C188 164, 186 196, 188 228 L264 228 C262 194, 250 156, 232 138 Z"
        fill="#EED7BD"
        stroke="#5A3E36"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Arms wrapped gently close */}
      <path
        d="M174 152 C194 168, 212 178, 230 176"
        stroke="#5A3E36"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M214 156 C204 176, 190 186, 174 188"
        stroke="#5A3E36"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Small sketched collar / knit texture lines */}
      <path d="M132 164 C130 184, 128 202, 128 218" stroke="#5A3E36" strokeWidth="1" opacity="0.28" strokeLinecap="round" />
      <path d="M240 166 C244 186, 248 202, 248 218" stroke="#5A3E36" strokeWidth="1" opacity="0.28" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Vintage brass/rose-gold padlock SVG for Stage 3.
 */
export function VintagePadlockSvg({ size = 86, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Shackle */}
      <path
        d="M28 48 V32 C28 16, 72 16, 72 32 V48"
        stroke="#8E1F2C"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M28 48 V32 C28 18, 72 18, 72 32 V48"
        stroke="#C58A7E"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Lock body */}
      <rect
        x="18"
        y="46"
        width="64"
        height="54"
        rx="14"
        fill="#FFF5E8"
        stroke="#8E1F2C"
        strokeWidth="3.2"
      />
      {/* Inner decorative stitch line */}
      <rect
        x="25"
        y="53"
        width="50"
        height="40"
        rx="9"
        stroke="#8E1F2C"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.4"
      />
      {/* Heart keyhole */}
      <path
        d="M50 67 C50 62, 42 61, 41 67 C40 73, 50 80, 50 80 C50 80, 60 73, 59 67 C58 61, 50 62, 50 67 Z"
        fill="#8E1F2C"
      />
      <path d="M50 78 V86" stroke="#8E1F2C" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}
