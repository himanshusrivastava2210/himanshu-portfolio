/** Developer at a rooftop desk, seen from behind. Screen light and sun give the rim light. */
const code: [number, number, number, string][] = [
  // x, y, width, tone
  [172, 122, 46, 'b'], [224, 122, 70, 'w'],
  [186, 136, 34, 'o'], [226, 136, 52, 'w'],
  [200, 150, 60, 'b'], [200, 164, 28, 'o'], [234, 164, 22, 'w'],
  [186, 178, 40, 'w'], [172, 192, 20, 'b'],
  [404, 122, 58, 'w'], [404, 136, 30, 'o'], [440, 136, 40, 'b'],
  [418, 150, 52, 'w'], [418, 164, 36, 'b'], [404, 178, 62, 'w'], [404, 192, 24, 'o'],
]

export default function Developer({ className = '' }: { className?: string }) {
  return (
    <svg className={`developer ${className}`} viewBox="0 0 640 440" aria-hidden="true">
      <defs>
        <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24455f" />
          <stop offset="1" stopColor="#16293a" />
        </linearGradient>
        <linearGradient id="figure" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#101b26" />
          <stop offset="1" stopColor="#070c12" />
        </linearGradient>
      </defs>

      {/* ultrawide monitor */}
      <rect x="146" y="98" width="348" height="142" rx="10" fill="#080e14" />
      <rect x="153" y="105" width="334" height="126" rx="5" fill="url(#screen)" />
      {code.map(([x, y, w, tone]) => (
        <rect key={`${x}-${y}`} className={`code-${tone}`} x={x} y={y} width={w} height="5" rx="2.5" />
      ))}
      <path d="M296 240h48l6 32h-60z" fill="#080e14" />

      {/* desk and the things on it */}
      <g fill="#080e14">
        <path d="M30 270h580a5 5 0 0 1 5 5v9H25v-9a5 5 0 0 1 5-5z" />
        <path d="M58 284h16l-8 156H52zM566 284h16l6 156h-14z" />
        {/* mug */}
        <path d="M522 240h30v24a6 6 0 0 1-6 6h-18a6 6 0 0 1-6-6z" />
        <path d="M552 246h5a8 8 0 0 1 0 16h-5" fill="none" stroke="#080e14" strokeWidth="4" />
        {/* plant */}
        <path d="M78 244h36l-5 26H83z" />
        <path d="M94 246C90 218 76 206 60 204c2 20 14 34 32 42zM97 246c-3-30 2-50 14-62 8 20 4 44-10 62zM100 246c4-20 16-30 34-32-2 18-14 30-32 34z" />
      </g>
      <g className="steam" fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M531 230c-6-9 6-13 0-24" />
        <path d="M543 228c-6-9 6-13 0-24" />
      </g>

      {/* chair base */}
      <path d="M313 384h14v36h52a6 6 0 0 1 6 6v5H255v-5a6 6 0 0 1 6-6h52z" fill="#05090e" />
      <g fill="#05090e"><circle cx="262" cy="434" r="6" /><circle cx="320" cy="434" r="6" /><circle cx="378" cy="434" r="6" /></g>

      {/* figure */}
      <g className="figure">
        <path
          fill="url(#figure)"
          d="M303 158c1 14-2 21-12 26-20 9-42 12-53 28-10 15-17 38-22 60-1 7 3 12 10 13l22 2c4 0 6-2 7-6l7-24c3 24 3 60 0 96h116c-3-36-3-72 0-96l7 24c1 4 3 6 7 6l22-2c7-1 11-6 10-13-5-22-12-45-22-60-11-16-33-19-53-28-10-5-13-12-12-26z"
        />
        {/* head with short hair and ears */}
        <path
          fill="url(#figure)"
          d="M320 78c-24 0-38 17-38 41 0 6 0 10 1 14-4 0-5 5-3 11 1 5 4 8 7 7 5 16 18 27 33 27s28-11 33-27c3 1 6-2 7-7 2-6 1-11-3-11 1-4 1-8 1-14 0-24-14-41-38-41z"
        />
        {/* headphones */}
        <path d="M279 134c-4-40 14-64 41-64s45 24 41 64" fill="none" stroke="#05090e" strokeWidth="8" strokeLinecap="round" />
        <rect x="270" y="122" width="16" height="34" rx="8" fill="#05090e" />
        <rect x="354" y="122" width="16" height="34" rx="8" fill="#05090e" />
        <path className="rim" d="M274 128c-3-36 14-63 46-63s49 27 46 63" />
        <path className="rim" d="M288 184c-20 9-41 12-52 28-10 15-17 37-22 58M352 184c20 9 41 12 52 28 10 15 17 37 22 58" />
      </g>

      {/* chair back */}
      <path d="M276 240h88a16 16 0 0 1 16 17l-6 104a22 22 0 0 1-22 21h-64a22 22 0 0 1-22-21l-6-104a16 16 0 0 1 16-17z" fill="#0b131b" />
      <path className="rim rim-soft" d="M262 252a15 15 0 0 1 14-11h88a15 15 0 0 1 14 11" />
    </svg>
  )
}
