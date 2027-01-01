const SVG_NS = 'http://www.w3.org/2000/svg'
const PIXEL = 8
const SEGMENTS = 360

let running = false

export function pixelCircle(cx: number, cy: number, r: number, pixel: number): [number, number][] {
  const raw: [number, number][] = []
  for (let i = 0; i < SEGMENTS; i++) {
    const angle = (i / SEGMENTS) * Math.PI * 2
    const px = Math.round((cx + Math.cos(angle) * r) / pixel) * pixel
    const py = Math.round((cy + Math.sin(angle) * r) / pixel) * pixel
    const last = raw[raw.length - 1]
    if (!last || last[0] !== px || last[1] !== py) raw.push([px, py])
  }
  const pts: [number, number][] = []
  for (let i = 0; i < raw.length; i++) {
    const [px, py] = raw[i]
    const [nx, ny] = raw[(i + 1) % raw.length]
    pts.push([px, py])
    if (px !== nx && py !== ny) pts.push([nx, py])
  }
  return pts
}

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2)

export function pixelReveal(x: number, y: number, update: () => void | Promise<void>, { duration = 1200, page = false } = {}) {
  if (running || !document.startViewTransition) {
    void update()
    return
  }
  running = true

  const svg = document.createElementNS(SVG_NS, 'svg')
  const defs = document.createElementNS(SVG_NS, 'defs')
  const clip = document.createElementNS(SVG_NS, 'clipPath')
  const polygon = document.createElementNS(SVG_NS, 'polygon')
  svg.setAttribute('style', 'position:fixed;top:0;left:0;width:0;height:0;overflow:visible;pointer-events:none;z-index:999999')
  clip.setAttribute('id', 'theme-pixel-clip')
  clip.setAttribute('clipPathUnits', 'userSpaceOnUse')
  clip.appendChild(polygon)
  defs.appendChild(clip)
  svg.appendChild(defs)
  document.body.appendChild(svg)

  const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 12

  const setRadius = (r: number) => polygon.setAttribute('points', pixelCircle(x, y, r, PIXEL).map(([px, py]) => `${px},${py}`).join(' '))
  setRadius(0)

  document.documentElement.style.setProperty('--vt-x', `${x}px`)
  document.documentElement.style.setProperty('--vt-y', `${y}px`)
  const transition = document.startViewTransition(update)

  transition.ready.then(() => {
    const root = document.documentElement
    if (page) {
      const ease = 'cubic-bezier(0.76, 0, 0.24, 1)'
      root.animate(
        { transform: ['scale(1)', 'scale(0.94)'], filter: ['brightness(1) blur(0px)', 'brightness(0.55) blur(6px)'] },
        { duration, easing: ease, fill: 'both', pseudoElement: '::view-transition-old(root)' },
      )
      root.animate(
        { transform: ['scale(1.06)', 'scale(1)'] },
        { duration, easing: ease, fill: 'both', pseudoElement: '::view-transition-new(root)' },
      )
    } else {
      root.animate({ opacity: [1, 1] }, { duration, pseudoElement: '::view-transition-new(root)' })
    }
    const curve = easeInOutQuart
    const start = performance.now()
    const frame = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setRadius(curve(t) * maxR)
      if (t < 1) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }).catch(() => {})

  let done = false
  const cleanup = () => {
    if (done) return
    done = true
    svg.remove()
    running = false
  }
  transition.finished.then(cleanup).catch(cleanup)
}
