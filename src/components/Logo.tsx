/** Company mark on a white tile (or its own brand colour), so brand colours stay correct in both themes. The name is always written next to it. */
export default function Logo({ src, size, background }: { src?: string; size: 'lg' | 'md' | 'sm'; background?: string }) {
  if (!src) return null
  return <span className={`logo logo-${size}`} style={{ background }}><img src={src} alt="" /></span>
}
