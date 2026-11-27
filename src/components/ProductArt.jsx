import { memo, useId, useMemo } from 'react'

/* ------------------------------------------------------------------
   ProductArt — cricket gear rendered as layered SVG.
   The selected colour is painted on the ITEM (shirt, trouser, shoe,
   bat, ball, gloves). The backdrop never changes.
   ------------------------------------------------------------------ */

const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)))
const toRgb = (hex) => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const toHex = (r, g, b) => '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('')
const mix = (a, b, t) => {
  const A = toRgb(a)
  const B = toRgb(b)
  return toHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t)
}
const lighten = (c, t) => mix(c, '#ffffff', t)
const darken = (c, t) => mix(c, '#000000', t)
const lum = (hex) => {
  const [r, g, b] = toRgb(hex)
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

function palette(hex) {
  const l = lum(hex)
  const dark = l < 0.4
  return {
    base: hex,
    hi: lighten(hex, dark ? 0.24 : 0.38),
    lo: darken(hex, 0.3),
    deep: darken(hex, 0.55),
    trim: l > 0.6 ? '#1c1c20' : '#f6f2ea',
    trim2: dark ? lighten(hex, 0.5) : darken(hex, 0.32),
    rim: dark ? 'rgba(255,255,255,.2)' : 'rgba(0,0,0,.2)',
    dark,
  }
}

/* ---------- shared defs ---------- */
function Defs({ id }) {
  return (
    <defs>
      <radialGradient id={`${id}-floor`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#000" stopOpacity=".38" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".17" />
        <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".3" />
      </linearGradient>
      <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".34" />
        <stop offset=".2" stopColor="#000" stopOpacity="0" />
        <stop offset=".42" stopColor="#fff" stopOpacity=".08" />
        <stop offset=".8" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".34" />
      </linearGradient>
      <linearGradient id={`${id}-leg`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".3" />
        <stop offset=".3" stopColor="#000" stopOpacity="0" />
        <stop offset=".55" stopColor="#fff" stopOpacity=".1" />
        <stop offset=".8" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".38" />
      </linearGradient>
      <pattern id={`${id}-knit`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <rect width="5" height="2.5" fill="#fff" opacity=".035" />
        <rect y="2.5" width="5" height="2.5" fill="#000" opacity=".045" />
      </pattern>
      <pattern id={`${id}-weave`} width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="2" height="2" fill="#fff" opacity=".06" />
        <rect x="2" y="2" width="2" height="2" fill="#000" opacity=".07" />
      </pattern>
      <pattern id={`${id}-grip`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="3" fill="#000" opacity=".28" />
        <rect y="3" width="8" height="1.2" fill="#fff" opacity=".16" />
      </pattern>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a9099" />
        <stop offset=".5" stopColor="#eef0f3" />
        <stop offset="1" stopColor="#6c727b" />
      </linearGradient>
      <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#a87a4b" />
        <stop offset=".5" stopColor="#e6c796" />
        <stop offset="1" stopColor="#9a6c3f" />
      </linearGradient>
      <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".42" />
        <stop offset=".16" stopColor="#000" stopOpacity=".1" />
        <stop offset=".42" stopColor="#fff" stopOpacity=".2" />
        <stop offset=".6" stopColor="#fff" stopOpacity=".06" />
        <stop offset=".86" stopColor="#000" stopOpacity=".16" />
        <stop offset="1" stopColor="#000" stopOpacity=".46" />
      </linearGradient>
    </defs>
  )
}

const Floor = ({ id, y = 372, rx = 120 }) => (
  <ellipse cx="200" cy={y} rx={rx} ry="10" fill={`url(#${id}-floor)`} />
)

/* soft fold shadows shared by the garments */
const Folds = () => (
  <g fill="none" strokeLinecap="round">
    <path d="M150 252 Q178 294 160 346" stroke="#000" strokeOpacity=".1" strokeWidth="14" />
    <path d="M250 240 Q226 284 246 340" stroke="#000" strokeOpacity=".09" strokeWidth="12" />
    <path d="M176 162 Q198 204 188 244" stroke="#fff" strokeOpacity=".08" strokeWidth="18" />
    <path d="M128 168 Q142 192 136 216" stroke="#000" strokeOpacity=".12" strokeWidth="9" />
    <path d="M272 168 Q258 192 264 216" stroke="#000" strokeOpacity=".12" strokeWidth="9" />
  </g>
)

/* ================================================================
   SHIRTS
   ================================================================ */
const NECK_CREW = 'C238 106 162 106 160 68'
const NECK_V = 'L200 124 L160 68'
const shortTee = (neck) =>
  `M160 68 C148 72 126 82 108 92 L46 148 Q43 152 47 156 L80 190 L117 158 L121 346 Q121 353 129 353 L271 353 Q279 353 279 346 L283 158 L320 190 L353 156 Q357 152 354 148 L292 92 C274 82 252 72 240 68 ${neck} Z`
const LONG =
  'M160 68 C148 72 126 82 108 92 L34 262 Q31 270 39 273 L72 285 Q80 287 83 279 L118 168 L121 346 Q121 353 129 353 L271 353 Q279 353 279 346 L282 168 L317 279 Q320 287 328 285 L361 273 Q369 270 366 262 L292 92 C274 82 252 72 240 68 C238 106 162 106 160 68 Z'
const HOODIE =
  'M152 80 C136 86 118 96 106 110 L48 262 Q45 272 55 275 L94 287 Q103 289 106 280 L126 196 L122 336 Q122 348 134 348 L266 348 Q278 348 278 336 L274 196 L294 280 Q297 289 306 287 L345 275 Q355 272 352 262 L294 110 C282 96 264 86 248 80 C232 118 168 118 152 80 Z'
const BACK_CREW = 'M158 68 C168 54 232 54 242 68 C238 106 162 106 158 68Z'
const BACK_V = 'M160 68 C172 56 228 56 240 68 L200 124Z'
const HOOD_BACK = 'M146 96 C124 42 160 16 200 16 C240 16 276 42 254 96 C238 74 162 74 146 96Z'

function Shirt({ id, pal, kind }) {
  const hoodie = kind === 'hoodie'
  const whites = kind === 'whites'
  const jersey = kind === 'jersey'
  const d = hoodie ? HOODIE : whites ? LONG : shortTee(jersey ? NECK_V : NECK_CREW)

  return (
    <g>
      <Floor id={id} />
      {hoodie && <path d={HOOD_BACK} fill={pal.lo} stroke={pal.rim} strokeWidth="1.2" />}
      {hoodie && <path d="M152 80 C168 64 232 64 248 80 C232 118 168 118 152 80Z" fill="#141416" />}
      {!hoodie && <path d={jersey ? BACK_V : BACK_CREW} fill={pal.deep} />}
      <path d={d} fill={pal.base} />
      <defs>
        <clipPath id={`${id}-clip`}><path d={d} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {jersey && (
          <>
            <path d="M110 150 L162 150 Q150 255 158 362 L100 362Z" fill={pal.lo} />
            <path d="M290 150 L238 150 Q250 255 242 362 L300 362Z" fill={pal.lo} />
            <path d="M162 150 Q150 255 158 358" stroke={pal.trim} strokeOpacity=".6" strokeWidth="1.6" strokeDasharray="4 3" fill="none" />
            <path d="M238 150 Q250 255 242 358" stroke={pal.trim} strokeOpacity=".6" strokeWidth="1.6" strokeDasharray="4 3" fill="none" />
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M112 ${100 + i * 30} L200 ${154 + i * 30} L288 ${100 + i * 30} L288 ${118 + i * 30} L200 ${172 + i * 30} L112 ${118 + i * 30}Z`}
                fill="#fff"
                opacity={0.11 - i * 0.03}
              />
            ))}
            <polygon points="43,152 84,194 94,185 53,143" fill={pal.trim} />
            <polygon points="53,143 94,185 100,179 59,137" fill={pal.trim2} />
            <polygon points="357,152 316,194 306,185 347,143" fill={pal.trim} />
            <polygon points="347,143 306,185 300,179 341,137" fill={pal.trim2} />
            <rect x="100" y="336" width="200" height="30" fill={pal.lo} />
            <rect x="100" y="336" width="200" height="3" fill={pal.trim} />
          </>
        )}
        {kind === 'tee' && (
          <>
            <path d="M46 152 L82 192" stroke={pal.lo} strokeWidth="10" />
            <path d="M354 152 L318 192" stroke={pal.lo} strokeWidth="10" />
            <path d="M121 338 L279 338" stroke={pal.trim} strokeOpacity=".4" strokeWidth="1.4" strokeDasharray="3 3" />
          </>
        )}
        {whites && (
          <>
            <polygon points="26,268 76,292 88,262 40,238" fill={pal.lo} />
            <polygon points="40,238 88,262 92,254 44,230" fill={pal.trim} opacity=".9" />
            <polygon points="374,268 324,292 312,262 360,238" fill={pal.lo} />
            <polygon points="360,238 312,262 308,254 356,230" fill={pal.trim} opacity=".9" />
            <rect x="194" y="104" width="12" height="260" fill={pal.lo} opacity=".5" />
            <path d="M121 338 L279 338" stroke={pal.trim} strokeOpacity=".4" strokeWidth="1.4" strokeDasharray="3 3" />
          </>
        )}
        {hoodie && (
          <>
            <polygon points="40,262 100,292 108,266 52,236" fill={pal.lo} />
            <polygon points="360,262 300,292 292,266 348,236" fill={pal.lo} />
            <rect x="100" y="326" width="200" height="40" fill={pal.lo} />
            <path d="M140 252 L260 252 L274 322 L126 322Z" fill={pal.hi} opacity=".16" />
            <path d="M140 252 L260 252 L274 322 L126 322Z" fill="none" stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.6" />
            <path d="M140 252 L126 322 M260 252 L274 322" stroke={pal.deep} strokeOpacity=".6" strokeWidth="2" />
            <path d="M104 328 H296 M104 340 H296" stroke={pal.deep} strokeOpacity=".35" strokeWidth="1" />
          </>
        )}
        <path d={d} fill={`url(#${id}-knit)`} />
        <path d={d} fill={`url(#${id}-h)`} />
        <path d={d} fill={`url(#${id}-v)`} />
        <Folds />
      </g>
      <path d={d} fill="none" stroke={pal.rim} strokeWidth="1.4" strokeLinejoin="round" />

      {/* collars + hardware drawn on top (not clipped) */}
      {jersey && (
        <>
          <path d="M158 66 L200 126 L242 66" stroke={pal.trim} strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M168 72 L200 118 L232 72" stroke={pal.deep} strokeOpacity=".4" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
          <text x="208" y="186" fontSize="21" fontWeight="800" fontFamily="Syne, sans-serif" fill={pal.trim}>MN</text>
          <text x="209" y="199" fontSize="7.5" fontWeight="700" letterSpacing="1.8" fontFamily="Manrope, sans-serif" fill={pal.trim} opacity=".85">SPORTS</text>
        </>
      )}
      {kind === 'tee' && (
        <>
          <path d="M160 68 C162 108 238 108 240 68" stroke={pal.lo} strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M165 72 C168 102 232 102 235 72" stroke={pal.trim} strokeOpacity=".5" strokeWidth="1.4" fill="none" />
          <circle cx="200" cy="196" r="27" fill="none" stroke={pal.trim} strokeWidth="3" />
          <circle cx="200" cy="196" r="21" fill="none" stroke={pal.trim} strokeOpacity=".4" strokeWidth="1" />
          <text x="200" y="204" textAnchor="middle" fontSize="22" fontWeight="800" fontFamily="Syne, sans-serif" fill={pal.trim}>MN</text>
          <text x="200" y="250" textAnchor="middle" fontSize="9" fontWeight="800" letterSpacing="3" fontFamily="Manrope, sans-serif" fill={pal.trim} opacity=".85">PRO TRAINING</text>
        </>
      )}
      {whites && (
        <>
          <path d="M150 64 L200 66 L200 120 L174 102 Z" fill={pal.hi} stroke={pal.deep} strokeOpacity=".45" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M250 64 L200 66 L200 120 L226 102 Z" fill={pal.hi} stroke={pal.deep} strokeOpacity=".45" strokeWidth="1.2" strokeLinejoin="round" />
          {[130, 154, 178].map((y) => (
            <circle key={y} cx="200" cy={y} r="2.8" fill={pal.trim} stroke={pal.deep} strokeOpacity=".5" strokeWidth=".8" />
          ))}
          <text x="236" y="188" fontSize="15" fontWeight="800" fontFamily="Syne, sans-serif" fill={pal.trim} opacity=".9">MN</text>
        </>
      )}
      {hoodie && (
        <>
          <path d="M152 80 C168 64 232 64 248 80" fill="none" stroke={pal.hi} strokeWidth="5" strokeLinecap="round" />
          <path d="M152 80 C168 118 232 118 248 80" fill="none" stroke={pal.lo} strokeWidth="6" strokeLinecap="round" />
          <path d="M184 108 Q180 142 186 178 M216 108 Q220 142 214 178" stroke={pal.trim} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <rect x="182" y="176" width="7" height="12" rx="3" fill={`url(#${id}-metal)`} />
          <rect x="211" y="176" width="7" height="12" rx="3" fill={`url(#${id}-metal)`} />
          <text x="200" y="232" textAnchor="middle" fontSize="15" fontWeight="800" fontFamily="Syne, sans-serif" fill={pal.trim} opacity=".92">MN SPORTS</text>
        </>
      )}
    </g>
  )
}

/* ================================================================
   TROUSERS / SHORTS
   ================================================================ */
const TROUSER =
  'M132 40 L268 40 Q281 82 284 132 Q279 252 272 372 L208 372 Q205 270 200 180 Q195 270 192 372 L128 372 Q121 252 116 132 Q119 82 132 40 Z'
const TRACK =
  'M132 40 L268 40 Q282 84 285 132 Q272 252 252 372 L206 372 Q204 270 200 182 Q196 270 194 372 L148 372 Q128 252 115 132 Q118 84 132 40 Z'
const SHORTS =
  'M130 70 L270 70 Q283 110 288 150 Q290 200 294 262 L212 262 Q205 215 200 178 Q195 215 188 262 L106 262 Q110 200 112 150 Q117 110 130 70 Z'

function Pants({ id, pal, kind, variant }) {
  const track = kind === 'track'
  const shorts = kind === 'shorts'
  const whites = kind === 'trouser' && variant === 1
  const d = shorts ? SHORTS : track ? TRACK : TROUSER
  const top = shorts ? 70 : 40
  const wbH = shorts ? 28 : 28
  const hemY = shorts ? 262 : 372

  return (
    <g transform={shorts ? 'translate(0 36)' : undefined}>
      <Floor id={id} y={hemY + 4} rx={shorts ? 124 : 112} />
      <path d={d} fill={pal.base} />
      <defs>
        <clipPath id={`${id}-clip`}><path d={d} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="104" y={top - 6} width="96" height="400" fill={`url(#${id}-leg)`} />
        <rect x="200" y={top - 6} width="96" height="400" fill={`url(#${id}-leg)`} />
        <rect x="100" y={top - 6} width="200" height={wbH + 6} fill={pal.lo} />
        <rect x="100" y={top + wbH - 2} width="200" height="2" fill="#000" opacity=".25" />
        {!shorts && (
          <>
            {[146, 177, 223, 254].map((x) => (
              <rect key={x} x={x} y={top - 6} width="7" height={wbH + 4} rx="2" fill={pal.deep} opacity=".85" />
            ))}
            <path d="M200 68 L200 124 Q200 134 190 134" stroke={pal.deep} strokeOpacity=".7" strokeWidth="2.4" fill="none" />
            <path d="M200 68 L200 124 Q200 134 190 134" stroke={pal.trim} strokeOpacity=".28" strokeWidth="1" strokeDasharray="3 2.5" fill="none" transform="translate(2.6 0)" />
          </>
        )}
        {!shorts && !track && !whites && (
          <>
            <path d="M120 252 Q158 262 196 252 M204 252 Q242 262 280 252" stroke={pal.deep} strokeOpacity=".6" strokeWidth="2" fill="none" />
            <path d="M133 84 Q150 94 155 134 M267 84 Q250 94 245 134" stroke={pal.deep} strokeOpacity=".7" strokeWidth="2.2" fill="none" />
            <rect x="150.5" y="116" width="5" height="9" rx="2" fill={`url(#${id}-metal)`} />
            <rect x="244.5" y="116" width="5" height="9" rx="2" fill={`url(#${id}-metal)`} />
          </>
        )}
        {whites && (
          <>
            <path d="M154 64 Q152 96 152 128 M246 64 Q248 96 248 128" stroke={pal.deep} strokeOpacity=".5" strokeWidth="2" fill="none" />
            <path d="M163 130 Q161 250 163 372 M237 130 Q239 250 237 372" stroke="#fff" strokeOpacity=".14" strokeWidth="2" fill="none" />
          </>
        )}
        {!shorts && (
          <>
            {/* side piping */}
            <path d={track ? 'M137 64 Q128 100 127 134 Q138 252 158 372' : 'M137 64 Q127 100 126 134 Q131 252 137 372'} stroke={pal.trim} strokeWidth={whites ? 6 : 4.6} fill="none" />
            <path d={track ? 'M263 64 Q272 100 273 134 Q262 252 242 372' : 'M263 64 Q273 100 274 134 Q269 252 263 372'} stroke={pal.trim} strokeWidth={whites ? 6 : 4.6} fill="none" />
            {whites && (
              <>
                <path d="M146 64 Q136 100 135 134 Q140 252 146 372" stroke={pal.trim2} strokeWidth="2" fill="none" />
                <path d="M254 64 Q264 100 265 134 Q260 252 254 372" stroke={pal.trim2} strokeWidth="2" fill="none" />
              </>
            )}
          </>
        )}
        {track && (
          <>
            <rect x="110" y="334" width="100" height="40" fill={pal.lo} />
            <rect x="190" y="334" width="100" height="40" fill={pal.lo} />
            <path d="M110 334 H290" stroke={pal.trim} strokeOpacity=".6" strokeWidth="1.6" />
            <path d="M188 40 Q186 70 180 94 M212 40 Q214 70 220 94" stroke={pal.trim} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9" />
          </>
        )}
        {shorts && (
          <>
            <path d="M188 70 Q184 100 180 122 M212 70 Q216 100 220 122" stroke={pal.trim} strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d="M118 112 Q114 190 108 262 M282 112 Q286 190 292 262" stroke={pal.trim} strokeWidth="4.4" fill="none" />
            <rect x="90" y="242" width="220" height="24" fill={pal.lo} opacity=".7" />
            <path d="M90 242 H310" stroke={pal.trim} strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="3 3" />
          </>
        )}
        {!shorts && !track && <rect x="100" y="360" width="200" height="14" fill={pal.lo} opacity=".6" />}
        <path d={d} fill={`url(#${id}-weave)`} />
        <path d={d} fill={`url(#${id}-v)`} />
        <path d="M144 170 Q164 200 156 236 M256 170 Q238 200 246 236" stroke="#000" strokeOpacity=".1" strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
      <path d={d} fill="none" stroke={pal.rim} strokeWidth="1.4" strokeLinejoin="round" />
      {shorts && <circle cx="200" cy="126" r="5" fill={pal.trim} opacity=".9" />}
      {!shorts && (
        <>
          <circle cx="200" cy={top + 14} r="4.2" fill={`url(#${id}-metal)`} />
          <text x="236" y="86" fontSize="9" fontWeight="800" fontFamily="Syne, sans-serif" fill={pal.trim} opacity=".8">MN</text>
        </>
      )}
    </g>
  )
}

/* ================================================================
   SHOES (side profile, toe to the right)
   ================================================================ */
const UPPER =
  'M66 270 C58 236 60 196 76 172 C84 162 108 158 124 166 C140 172 152 168 160 148 L178 126 C188 122 198 126 202 134 L214 160 C240 176 270 190 306 206 C336 218 358 236 362 256 L362 270 Z'
const SOLE = 'M60 266 L366 266 L369 284 Q367 297 352 298 L82 298 Q62 298 60 282 Z'
const LACES = [
  [206, 158], [228, 169], [250, 180], [272, 191], [294, 202],
]

function Shoe({ id, pal, kind, variant }) {
  const spike = kind === 'spike'
  const classic = kind === 'shoe' && variant === 1
  const midsole = classic ? '#f1ede4' : '#ece8df'
  const spikeXs = [92, 124, 216, 252, 288, 322, 350]

  return (
    <g transform="translate(-21 -21) scale(1.04)">
      <ellipse cx="214" cy={spike ? 318 : 304} rx="156" ry="10" fill={`url(#${id}-floor)`} />
      {spike &&
        spikeXs.map((x) => (
          <path key={x} d={`M${x - 6} 298 L${x} 314 L${x + 6} 298Z`} fill={`url(#${id}-metal)`} stroke="#4a4f57" strokeWidth=".6" />
        ))}
      <path d={UPPER} fill={pal.base} />
      <defs>
        <clipPath id={`${id}-clip`}><path d={UPPER} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {/* collar lining */}
        <path d="M70 176 C84 160 108 156 124 164 C140 171 152 166 160 146 L150 182 C130 194 92 192 70 186Z" fill="#17171a" />
        {/* tongue */}
        <path d="M158 150 L178 124 C190 120 200 124 204 134 L218 168 L168 172Z" fill={pal.hi} />
        <path d="M180 128 L206 168" stroke={pal.deep} strokeOpacity=".3" strokeWidth="2" />
        {/* toe cap + heel counter */}
        <path d="M296 198 C332 212 358 234 366 258 L366 274 L294 274 C306 246 304 220 296 198Z" fill={pal.lo} />
        <path d="M296 198 C306 220 308 246 296 274" stroke={pal.trim} strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
        <path d="M56 160 L108 170 C98 200 98 242 106 274 L52 274Z" fill={pal.lo} />
        <path d="M108 170 C98 200 98 242 106 274" stroke={pal.trim} strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
        {/* eyestay */}
        <path d="M188 152 C228 170 268 188 306 208" stroke={pal.lo} strokeWidth="30" fill="none" />
        {/* brand stripes */}
        {variant === 1 && spike ? (
          <path d="M122 262 L150 214 L176 262 M150 262 L176 218 L204 262" stroke={pal.trim} strokeWidth="6" fill="none" strokeLinejoin="round" />
        ) : (
          <>
            <path d="M118 262 C168 262 216 242 256 208" stroke={pal.trim} strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M118 247 C160 247 200 230 236 201" stroke={pal.trim2} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        )}
        {spike && [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <circle key={`${r}-${c}`} cx={296 + c * 10 + (r % 2) * 5} cy={228 + r * 9 - c * 3} r="1.9" fill={pal.deep} opacity=".55" />
        )))}
        <path d={UPPER} fill={`url(#${id}-knit)`} />
        <path d={UPPER} fill={`url(#${id}-h)`} />
        <path d={UPPER} fill={`url(#${id}-v)`} />
        <path d="M112 168 C170 170 252 196 326 228" stroke="#fff" strokeOpacity=".16" strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
      <path d={UPPER} fill="none" stroke={pal.rim} strokeWidth="1.4" strokeLinejoin="round" />
      {/* padded collar rim */}
      <path d="M76 172 C84 162 108 158 124 166 C140 172 152 168 160 148" fill="none" stroke={pal.hi} strokeWidth="5" strokeLinecap="round" />
      {/* laces */}
      {LACES.map(([x, y]) => (
        <g key={x}>
          <path d={`M${x + 8} ${y - 12} L${x - 8} ${y + 12}`} stroke="#f8f6f1" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx={x + 8} cy={y - 12} r="1.8" fill="#9aa0a8" />
          <circle cx={x - 8} cy={y + 12} r="1.8" fill="#9aa0a8" />
        </g>
      ))}
      <path d="M196 150 Q178 128 166 142 Q176 156 196 150 M196 150 Q214 130 226 142 Q214 156 196 150" fill="none" stroke="#f8f6f1" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* sole */}
      <path d={SOLE} fill={midsole} />
      <path d="M58 286 Q60 298 82 298 L352 298 Q368 297 370 286 Z" fill="#202024" />
      <path d="M62 266 L366 266" stroke="#000" strokeOpacity=".16" strokeWidth="2" />
      {!spike && (
        <path d="M96 292 H346" stroke="#fff" strokeOpacity=".22" strokeWidth="1.4" strokeDasharray="2 5" />
      )}
      {classic && <path d="M64 276 H364" stroke={pal.base} strokeWidth="3" />}
      <path d="M64 270 L366 270" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
    </g>
  )
}

/* ================================================================
   BAT
   ================================================================ */
const BAT_HW = [27, 30, 24, 21]

const bladePath = (hw, top = 150) => {
  const L = 200 - hw
  const R = 200 + hw
  return `M190 ${top - 18} C190 ${top + 2} ${L + 3} ${top + 10} ${L} ${top + 52} L${L} 330 Q${L} 351 ${L + 12} 352 L${R - 12} 352 Q${R} 351 ${R} 330 L${R} ${top + 52} C${R - 3} ${top + 10} 210 ${top + 2} 210 ${top - 18} Z`
}

function Bat({ id, pal, variant }) {
  const hw = BAT_HW[variant] ?? 27
  const L = 200 - hw
  const R = 200 + hw
  const wood = bladePath(hw)
  const face = bladePath(hw - 5, 156)
  const sTop = [228, 222, 232, 236][variant] ?? 228
  const sBot = [300, 306, 296, 292][variant] ?? 300
  const label = variant === 3 ? 'JUNIOR' : variant === 1 ? 'ELITE' : variant === 2 ? 'CLASSIC' : 'POWER'

  return (
    <g>
      <ellipse cx="150" cy="358" rx="108" ry="9" fill={`url(#${id}-floor)`} transform="rotate(-6 150 358)" />
      <g transform="translate(200 205) rotate(31) scale(1.1) translate(-200 -205)">
        {/* handle */}
        <rect x="190" y="36" width="20" height="120" rx="7" fill={`url(#${id}-wood)`} />
        <rect x="188.5" y="36" width="23" height="9" rx="4" fill={pal.deep} />
        <rect x="190" y="46" width="20" height="82" fill={pal.lo} />
        <rect x="190" y="46" width="20" height="82" fill={`url(#${id}-grip)`} />
        <rect x="190" y="46" width="20" height="82" fill={`url(#${id}-cyl)`} />
        <rect x="189" y="46" width="22" height="4" fill={pal.trim} />
        <rect x="189" y="124" width="22" height="4" fill={pal.trim} />
        {/* willow blade (natural edges) */}
        <path d={wood} fill={`url(#${id}-wood)`} />
        <path d={wood} fill="none" stroke="#6b4723" strokeOpacity=".5" strokeWidth="1.2" />
        {/* coloured face */}
        <path d={face} fill={pal.base} />
        <defs>
          <clipPath id={`${id}-clip`}><path d={face} /></clipPath>
        </defs>
        <g clipPath={`url(#${id}-clip)`}>
          {Array.from({ length: 9 }, (_, i) => {
            const x = L + 8 + i * ((hw * 2 - 16) / 8)
            return <path key={i} d={`M${x} 190 C${x + 3} 240 ${x - 3} 300 ${x + 1} 352`} stroke={i % 2 ? '#fff' : '#000'} strokeOpacity={i % 2 ? 0.1 : 0.12} strokeWidth="1.1" fill="none" />
          })}
          <path d={`M${L - 2} 322 Q200 334 ${R + 2} 322 L${R + 2} 356 L${L - 2} 356Z`} fill={pal.deep} />
          <path d={`M${L - 2} 322 Q200 334 ${R + 2} 322`} stroke={pal.trim} strokeWidth="2.4" fill="none" />
          <rect x={L + 4} y={sTop} width={hw * 2 - 8} height={sBot - sTop} rx="5" fill={pal.trim} opacity=".95" />
          {variant === 1 && <rect x={L + 4} y={sTop + 5} width={hw * 2 - 8} height="3.5" fill={pal.base} opacity=".9" />}
          {variant === 2 && [0, 1, 2].map((i) => {
            const x0 = L + 8 + i * 12
            return <polygon key={i} points={`${x0 + 7},${sTop + 3} ${x0 + 12},${sTop + 3} ${x0 + 5},${sBot - 3} ${x0},${sBot - 3}`} fill={pal.base} opacity=".22" />
          })}
          <path d={face} fill={`url(#${id}-cyl)`} />
          <path d={`M${L} 190 L${R} 330`} stroke="#fff" strokeOpacity=".07" strokeWidth="18" />
        </g>
        <path d={face} fill="none" stroke={pal.rim} strokeWidth="1" />
        {/* splice */}
        <path d="M190 138 L200 188 L210 138Z" fill="#e3c18f" />
        <path d="M200 148 L200 184 M195 144 L199 178 M205 144 L201 178" stroke="#8a5f33" strokeOpacity=".5" strokeWidth="1" fill="none" />
        <text x="200" y={sTop + 30} textAnchor="middle" fontSize={Math.round(hw * 0.74)} fontWeight="800" fontFamily="Syne, sans-serif" style={{ fill: pal.dark ? pal.base : pal.deep }}>MN</text>
        <text x="200" y={sTop + 43} textAnchor="middle" fontSize="6.4" fontWeight="800" letterSpacing="1.4" fontFamily="Manrope, sans-serif" style={{ fill: pal.dark ? pal.lo : pal.deep }}>{label}</text>
      </g>
    </g>
  )
}

/* ================================================================
   BALL
   ================================================================ */
function Ball({ id, pal }) {
  const seam = (dy, dash) => (
    <path d={`M70 ${200 + dy} Q200 ${308 + dy} 330 ${200 + dy}`} stroke="#f4eadb" strokeWidth="3.2" strokeDasharray={dash ? '8 6' : undefined} strokeLinecap="round" fill="none" />
  )
  return (
    <g>
      <ellipse cx="200" cy="350" rx="104" ry="11" fill={`url(#${id}-floor)`} />
      <defs>
        <radialGradient id={`${id}-ball`} cx="36%" cy="30%" r="82%">
          <stop offset="0" stopColor={pal.hi} />
          <stop offset=".5" stopColor={pal.base} />
          <stop offset="1" stopColor={pal.deep} />
        </radialGradient>
        <clipPath id={`${id}-clip`}><circle cx="200" cy="196" r="130" /></clipPath>
      </defs>
      <circle cx="200" cy="196" r="130" fill={`url(#${id}-ball)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d="M70 212 Q200 320 330 212" stroke="#000" strokeOpacity=".28" strokeWidth="13" fill="none" />
        <path d="M70 200 Q200 308 330 200" stroke={pal.lo} strokeWidth="10" fill="none" />
        {seam(-11, true)}
        {seam(-5, true)}
        {seam(13, true)}
        {seam(19, true)}
        <path d="M70 200 Q200 308 330 200" stroke="#fff" strokeOpacity=".22" strokeWidth="2" fill="none" />
        <circle cx="200" cy="196" r="130" fill={`url(#${id}-weave)`} />
        <ellipse cx="146" cy="116" rx="52" ry="26" fill="#fff" opacity=".2" transform="rotate(-28 146 116)" />
      </g>
      <circle cx="200" cy="196" r="130" fill="none" stroke={pal.rim} strokeWidth="1.4" />
    </g>
  )
}

/* ================================================================
   BATTING GLOVES
   ================================================================ */
const FINGERS = [
  { x: 124, top: 108, h: 104, w: 36 },
  { x: 160, top: 84, h: 128, w: 37 },
  { x: 197, top: 96, h: 116, w: 36 },
  { x: 233, top: 124, h: 88, w: 31 },
]

function Gloves({ id, pal }) {
  const roll = (x, top, h, w, key) => {
    const seg = (h - 6) / 3
    return [0, 1, 2].map((i) => (
      <rect key={`${key}-${i}`} x={x} y={top + i * (seg + 3)} width={w} height={seg} rx="11" fill={i === 1 ? pal.hi : pal.base} stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.3" />
    ))
  }
  const hand = 'M116 206 Q116 190 134 190 L270 190 Q284 190 284 206 L278 298 Q200 322 122 298 Z'
  return (
    <g transform="translate(0 -8)">
      <Floor id={id} y={372} rx={108} />
      {/* thumb */}
      <g transform="rotate(-30 146 262)">
        {roll(114, 156, 90, 38, 'th')}
        <rect x="112" y="208" width="46" height="70" rx="18" fill={pal.base} stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.3" />
      </g>
      {FINGERS.map((f, i) => roll(f.x, f.top, f.h, f.w, `f${i}`))}
      {/* hand */}
      <path d={hand} fill={pal.base} stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.3" />
      <defs>
        <clipPath id={`${id}-clip`}><path d={hand} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {[222, 248, 274].map((y) => (
          <g key={y}>
            <rect x="136" y={y} width="130" height="18" rx="9" fill={pal.hi} opacity=".55" />
            <rect x="136" y={y} width="130" height="18" rx="9" fill="none" stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.3" />
          </g>
        ))}
        <path d="M116 212 H284" stroke={pal.trim} strokeWidth="3.4" />
        <rect x="116" y="188" width="170" height="140" fill={`url(#${id}-h)`} />
        <rect x="116" y="188" width="170" height="140" fill={`url(#${id}-v)`} />
        <rect x="116" y="188" width="170" height="140" fill={`url(#${id}-weave)`} />
      </g>
      {/* cuff */}
      <path d="M130 298 Q200 320 272 298 L284 362 Q200 380 116 362 Z" fill={pal.lo} stroke={pal.deep} strokeOpacity=".5" strokeWidth="1.3" />
      <path d="M124 326 Q200 346 278 326 L281 346 Q200 366 121 346 Z" fill={pal.trim} opacity=".92" />
      <text x="200" y="342" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2" fontFamily="Syne, sans-serif" fill={pal.deep}>MN PRO</text>
      <path d="M120 194 Q154 188 178 194" stroke="#fff" strokeOpacity=".2" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  )
}

/* ================================================================ */
const SHIRT_KINDS = ['jersey', 'tee', 'whites', 'hoodie']
const PANT_KINDS = ['trouser', 'track', 'shorts']
const SHOE_KINDS = ['spike', 'shoe']

function ProductArt({ kind = 'jersey', variant = 0, color = '#2563EB', className = '', label = '' }) {
  const id = `pa${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const pal = useMemo(() => palette(color), [color])

  let art = null
  if (SHIRT_KINDS.includes(kind)) art = <Shirt id={id} pal={pal} kind={kind} />
  else if (PANT_KINDS.includes(kind)) art = <Pants id={id} pal={pal} kind={kind} variant={variant} />
  else if (SHOE_KINDS.includes(kind)) art = <Shoe id={id} pal={pal} kind={kind} variant={variant} />
  else if (kind === 'bat') art = <Bat id={id} pal={pal} variant={variant} />
  else if (kind === 'ball') art = <Ball id={id} pal={pal} />
  else if (kind === 'gloves') art = <Gloves id={id} pal={pal} />

  return (
    <svg
      className={`product-art ${className}`}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      role={label ? 'img' : 'presentation'}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
    >
      <Defs id={id} />
      {art}
    </svg>
  )
}

export default memo(ProductArt)
