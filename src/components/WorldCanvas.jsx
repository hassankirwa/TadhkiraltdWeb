import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { cols, rows, grid, places } from '../data/mapGrid.js'

// ─────────────────────────────────────────────────────────────
//  The living map behind the whole site: Africa & the Middle East
//  drawn in pixels. It moves with the story as you scroll —
//  reach lines from Nairobi in the hero, dimmed behind products,
//  government countries lit up, a zoom to Nairobi at contact.
// ─────────────────────────────────────────────────────────────

const GOV = new Set(['1', '2', '3', '4', '5', '6'])
const TARGETS = ['lome', 'cotonou', 'accra', 'mogadishu', 'kigali', 'lilongwe', 'riyadh', 'dubai', 'cairo']

// Land cells, precomputed once.
const cells = []
grid.forEach((line, r) => {
  for (let c = 0; c < line.length; c++) {
    const ch = line[c]
    if (ch === '.') continue
    const h = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453
    cells.push({ c, r, ch, h: h - Math.floor(h) })
  }
})

// Where the map sits for each part of the page (fractions of the viewport).
function sceneFor(id, vw) {
  const narrow = vw < 900
  switch (id) {
    case 'top':
      return narrow
        ? { cx: 0.6, cy: 0.6, zoom: 1.1, dim: 0.85, arcs: 1, gov: 0.35, focus: 0 }
        : { cx: 0.67, cy: 0.5, zoom: 1, dim: 1, arcs: 1, gov: 0.35, focus: 0 }
    case 'government':
      return { cx: narrow ? 0.5 : 0.62, cy: 0.52, zoom: 1.15, dim: 0.6, arcs: 1, gov: 1, focus: 0 }
    case 'contact':
      return { cx: 0.5, cy: 0.5, zoom: 1, dim: 0.3, arcs: 0.3, gov: 0.2, focus: 1 }
    case 'erp':
      return { cx: 0.25, cy: 0.5, zoom: 0.8, dim: 0.3, arcs: 0.2, gov: 0, focus: 0 }
    default:
      return { cx: narrow ? 0.5 : 0.86, cy: 0.5, zoom: 0.9, dim: 0.26, arcs: 0.15, gov: 0, focus: 0 }
  }
}

const SECTIONS = ['top', 'products', 'services', 'why', 'erp', 'government', 'process', 'team', 'contact']

export default function WorldCanvas() {
  const ref = useRef(null)
  const location = useLocation()
  const routeRef = useRef(location.pathname)
  routeRef.current = location.pathname

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1, raf = 0, running = true
    const mouse = { x: -9999, y: -9999 }
    const cur = { cx: 0.72, cy: 0.5, zoom: 1, dim: 1, arcs: 1, gov: 0.35, focus: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px'
    }
    resize()

    const activeSection = () => {
      if (routeRef.current !== '/') return 'page'
      const mid = H * 0.45
      for (const id of SECTIONS) {
        const el = id === 'top' ? document.querySelector('.hero') : document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom >= mid) return id
      }
      return 'page'
    }

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    const onVis = () => { running = !document.hidden; if (running) loop() }
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)

    const start = performance.now()

    const draw = (now) => {
      const t = reduce ? 4 : (now - start) / 1000
      const light = document.documentElement.dataset.theme === 'light'
      const land = light ? '10,20,34' : '244,246,248'
      const teal = '20,201,164'

      // Ease toward the scene for the section in view.
      const tgt = sceneFor(activeSection(), W)
      const k = reduce ? 1 : 0.05
      for (const key in tgt) cur[key] += (tgt[key] - cur[key]) * k

      // Cell size: fit the map to the viewport, then zoom (and zoom further on Nairobi at contact).
      const base = Math.min((H * 0.92) / rows, (W * (W < 900 ? 0.95 : 0.6)) / cols)
      const cell = base * cur.zoom * (1 + cur.focus * 1.4)
      const [nc, nr] = places.nairobi
      // Map origin; at focus, pull Nairobi toward the anchor point.
      const ox0 = cur.cx * W - (cols / 2) * cell
      const oy0 = cur.cy * H - (rows / 2) * cell
      const ox = ox0 + cur.focus * (W * 0.72 - (ox0 + nc * cell))
      const oy = oy0 + cur.focus * (H * 0.5 - (oy0 + nr * cell))

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const sq = cell * 0.62
      const pad = (cell - sq) / 2
      const baseA = (light ? 0.1 : 0.15) * (0.35 + 0.65 * cur.dim)

      for (let i = 0; i < cells.length; i++) {
        const p = cells[i]
        const x = ox + p.c * cell, y = oy + p.r * cell
        if (x < -cell || y < -cell || x > W || y > H) continue

        // Diagonal scan wave + per-cell twinkle.
        const wv = Math.sin(p.c * 0.32 + p.r * 0.2 - t * 1.4)
        let a = baseA + (wv > 0.82 ? (wv - 0.82) * 1.1 * cur.dim : 0)
        let tint = 0
        const tw = (t * 0.12 + p.h) % 1
        if (tw < 0.012) { a += 0.5 * cur.dim; tint = 1 }

        // Highlighted countries.
        if (GOV.has(p.ch)) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + p.h * 6)
          a = Math.max(a, (0.25 + 0.55 * pulse) * cur.gov + baseA * (1 - cur.gov))
          tint = Math.max(tint, cur.gov)
        } else if (p.ch === 'k' || p.ch === 'u') {
          a = Math.max(a, 0.55 * (0.5 + 0.5 * cur.dim))
          tint = 1
        } else if (p.ch === 'm') {
          a *= 0.85
        }

        // Pointer lifts nearby pixels.
        let s = sq
        const dx = x + cell / 2 - mouse.x, dy = y + cell / 2 - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 12000) {
          const f = 1 - d2 / 12000
          a += f * 0.45
          s = sq + f * cell * 0.3
          tint = Math.max(tint, f * 0.8)
        }

        ctx.fillStyle = `rgba(${tint > 0.5 ? teal : land},${Math.min(a, 0.95)})`
        const o = (cell - s) / 2
        ctx.fillRect(x + (s === sq ? pad : o), y + (s === sq ? pad : o), s, s)
      }

      // Reach lines from Nairobi.
      if (cur.arcs > 0.02) {
        const hx = ox + (nc + 0.5) * cell, hy = oy + (nr + 0.5) * cell
        ctx.lineWidth = Math.max(1, cell * 0.12)
        ctx.lineCap = 'round'
        TARGETS.forEach((name, i) => {
          const [tc, tr] = places[name]
          const tx = ox + (tc + 0.5) * cell, ty = oy + (tr + 0.5) * cell
          const mx = (hx + tx) / 2, my = (hy + ty) / 2 - Math.hypot(tx - hx, ty - hy) * 0.35
          const alpha = 0.55 * cur.arcs * (0.4 + 0.6 * cur.dim)
          ctx.strokeStyle = `rgba(${teal},${alpha})`
          ctx.setLineDash([cell * 0.5, cell * 0.6])
          ctx.lineDashOffset = -t * cell * 2
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke()
          ctx.setLineDash([])
          // A data packet travelling along the arc.
          const u = (t * 0.25 + i * 0.13) % 1
          const px = (1 - u) * (1 - u) * hx + 2 * (1 - u) * u * mx + u * u * tx
          const py = (1 - u) * (1 - u) * hy + 2 * (1 - u) * u * my + u * u * ty
          ctx.fillStyle = `rgba(${teal},${Math.min(1, alpha * 1.8)})`
          ctx.fillRect(px - cell * 0.3, py - cell * 0.3, cell * 0.6, cell * 0.6)
          // Pulsing ring at the destination.
          const ring = ((t * 0.6 + i * 0.2) % 1)
          ctx.strokeStyle = `rgba(${teal},${alpha * (1 - ring)})`
          ctx.beginPath(); ctx.arc(tx, ty, cell * (0.6 + ring * 2.2), 0, Math.PI * 2); ctx.stroke()
        })
        // Office beacons: Nairobi (HQ) and Dubai.
        const [dc, dr] = places.dubai
        const offices = [[hx, hy, 0], [ox + (dc + 0.5) * cell, oy + (dr + 0.5) * cell, 0.5]]
        ctx.lineWidth = Math.max(1.2, cell * 0.16)
        for (const [bx, by, phase] of offices) {
          const beat = (t * 0.8 + phase) % 1
          ctx.strokeStyle = `rgba(${teal},${0.8 * (1 - beat) * (0.4 + 0.6 * cur.dim)})`
          ctx.beginPath(); ctx.arc(bx, by, cell * (0.8 + beat * 3.5), 0, Math.PI * 2); ctx.stroke()
          ctx.fillStyle = `rgba(${teal},0.95)`
          ctx.fillRect(bx - cell * 0.45, by - cell * 0.45, cell * 0.9, cell * 0.9)
        }
      }
    }

    const loop = (now = performance.now()) => {
      if (!running) return
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="world" aria-hidden="true" />
}
