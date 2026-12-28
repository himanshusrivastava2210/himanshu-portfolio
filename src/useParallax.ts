import { useEffect } from 'react'

/**
 * Drives every [data-depth] element from one animation loop.
 *   data-depth: share of scroll distance the layer lags behind (0 = moves with the page)
 *   data-sway:  pixels of sideways drift as the pointer crosses the screen
 * Offsets are measured from the centre of the parent [data-scene]; a scene marked
 * "top" or "bottom" measures from that end of the page, so it is exactly in place there.
 */
export function useParallax() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layers = [...document.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({
      el,
      scene: el.closest<HTMLElement>('[data-scene]')!,
      depth: Number(el.dataset.depth),
      sway: Number(el.dataset.sway ?? 0),
    }))
    let frame = 0
    let scroll = window.scrollY
    let pointer = 0
    let pointerTarget = 0
    let boxes = new Map<HTMLElement, { top: number; height: number }>()

    const measure = () => {
      boxes = new Map(
        layers.map(({ scene }) => {
          const r = scene.getBoundingClientRect()
          return [scene, { top: r.top + window.scrollY, height: r.height }]
        }),
      )
      wake()
    }

    const draw = () => {
      frame = 0
      const target = window.scrollY
      scroll += (target - scroll) * 0.18
      pointer += (pointerTarget - pointer) * 0.07
      if (Math.abs(target - scroll) < 0.3) scroll = target
      if (Math.abs(pointerTarget - pointer) < 0.002) pointer = pointerTarget
      const vh = window.innerHeight

      for (const { el, scene, depth, sway } of layers) {
        const box = boxes.get(scene)!
        if (scroll + vh < box.top - vh || scroll > box.top + box.height + vh) continue
        const anchor = scene.dataset.scene
        const travelled =
          anchor === 'top' ? scroll
          : anchor === 'bottom' ? scroll + vh - (box.top + box.height)
          : scroll + vh / 2 - (box.top + box.height / 2)
        el.style.transform = `translate3d(${(pointer * sway).toFixed(2)}px, ${(travelled * depth).toFixed(2)}px, 0)`
      }
      if (scroll !== target || pointer !== pointerTarget) wake()
    }

    const wake = () => {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(draw)
    }
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointerTarget = (e.clientX / window.innerWidth) * 2 - 1
      wake()
    }
    const onMotionChange = () => {
      if (reduced.matches) layers.forEach(({ el }) => (el.style.transform = ''))
      else wake()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(document.body)
    measure()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    reduced.addEventListener('change', onMotionChange)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', onPointer)
      reduced.removeEventListener('change', onMotionChange)
    }
  }, [])
}
