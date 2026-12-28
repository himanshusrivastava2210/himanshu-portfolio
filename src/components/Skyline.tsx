import { useMemo } from 'react'

type Props = {
  seed: number
  /** Typical building height, in viewBox units out of 400. */
  rise: number
  /** Typical building width. */
  width: number
  /** Share of windows lit, 0 for a plain silhouette. */
  lights?: number
  className: string
}

const W = 2000
const H = 400

/** Small seeded generator, so the city is identical on every visit. */
function random(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

function buildCity(seed: number, rise: number, width: number, lights: number) {
  const rnd = random(seed)
  let d = `M0 ${H}`
  let windows = ''
  let x = 0
  while (x < W) {
    const w = Math.round(width * (0.6 + rnd() * 0.9))
    const h = Math.round(rise * (0.45 + rnd() * rnd() * 1.1))
    const top = H - h
    const r = x + w
    const mid = x + w / 2
    const roof = rnd()
    if (roof < 0.3) {
      d += `V${top}H${r}`
    } else if (roof < 0.48) {
      // stepped crown
      d += `V${top + 18}H${x + w * 0.18}V${top}H${r - w * 0.18}V${top + 18}H${r}`
    } else if (roof < 0.62) {
      // slanted roof
      d += `V${top + w * 0.35}L${r} ${top}`
    } else if (roof < 0.74) {
      // mast
      d += `V${top}H${mid - 2}V${top - 34}H${mid + 2}V${top}H${r}`
    } else if (roof < 0.92) {
      // tapered spire
      d += `V${top + 26}Q${mid - 5} ${top + 10} ${mid - 2} ${top - 58}H${mid + 2}Q${mid + 5} ${top + 10} ${r} ${top + 26}`
    } else {
      // barrel roof
      d += `V${top + 14}Q${mid} ${top - 14} ${r} ${top + 14}`
    }
    if (lights) {
      for (let wy = top + 40; wy < H - 10; wy += 15) {
        for (let wx = x + 9; wx < r - 11; wx += 12) {
          if (rnd() < lights) windows += `M${wx} ${wy}h5v7h-5z`
        }
      }
    }
    const gap = rnd() < 0.25 ? Math.round(rnd() * 16) : 0
    d += `V${H - rise * 0.22}h${gap}`
    x = r + gap
  }
  return { city: `${d}V${H}Z`, windows }
}

export default function Skyline({ seed, rise, width, lights = 0, className }: Props) {
  const { city, windows } = useMemo(() => buildCity(seed, rise, width, lights), [seed, rise, width, lights])
  return (
    <svg className={`skyline ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={city} fill="currentColor" />
      {windows && <path className="skyline-windows" d={windows} />}
    </svg>
  )
}
