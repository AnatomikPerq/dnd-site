import { useId } from 'react'

/* ============================================================
   ЖИВОЙ МАГИЧЕСКИЙ КРУГ
   Геометрия собирается из параметров фигуры (data/circles.js):
   кольца, многоугольник, звезда, спицы, глифы — плюс особые формы
   (спираль, око, врата, узел, зеркало, луч). Ранг камня добавляет
   плотности: больше глифов, больше колец, ярче ядро.
   ============================================================ */

// Рунический алфавит: короткие росчерки в коробке 0..10
const RUNES = [
  'M2 1v8M2 5l5-3',
  'M2 1v8M2 1l5 4-5 4',
  'M2 9V1l5 8V1',
  'M2 1h5M4.5 1v8',
  'M2 1v8h5',
  'M2 5h6M5 2v6',
  'M2 2l5 6M7 2l-5 6',
  'M2 1v8M7 1v8M2 5h5',
  'M5 1l4 4-4 4-4-4z',
  'M2 8l3-7 3 7',
  'M2 1h5l-5 8h5',
  'M2 1v8M2 1l5 4M2 9l5-4',
  'M2 3h5M2 7h5M4 1v8',
  'M5 1v8M2 3l3-2 3 2',
  'M2 1v8M7 5a2.5 2.5 0 0 0-5 0',
  'M2 9V1h3a2 2 0 0 1 0 4H2',
]

const C = 200 // центр

const pt = (r, a) => [C + r * Math.cos(a), C + r * Math.sin(a)]

function polyPoints(r, sides, rot = -Math.PI / 2) {
  return Array.from({ length: sides }, (_, i) => pt(r, rot + (i * 2 * Math.PI) / sides))
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')
}

function starPath(r, points, skip, rot = -Math.PI / 2) {
  if (points < 5 || skip < 2) return ''
  const seen = new Set()
  let d = ''
  for (let start = 0; start < points; start++) {
    if (seen.has(start)) continue
    let i = start
    const chain = []
    do {
      seen.add(i)
      chain.push(i)
      i = (i + skip) % points
    } while (i !== start)
    d += chain
      .map((idx, k) => {
        const [x, y] = pt(r, rot + (idx * 2 * Math.PI) / points)
        return `${k === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
      })
      .join(' ') + ' Z '
  }
  return d
}

function spiralPath(rMax, turns = 3, steps = 200) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = t * turns * 2 * Math.PI - Math.PI / 2
    const [x, y] = pt(18 + t * (rMax - 18), a)
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `
  }
  return d
}

export default function MagicCircle({
  geo = {},
  color = 'var(--ember-hot)',
  rank = 1,
  size = 340,
  live = true,
  drawKey = 0,
  faint = false,
}) {
  const uid = useId().replace(/:/g, '')
  const glow = `mcglow-${uid}`
  const fade = `mcfade-${uid}`

  const rings = (geo.rings ?? 2) + (rank >= 4 ? 1 : 0)
  const glyphCount = Math.min(24, (geo.glyphs ?? 8) + Math.floor(rank / 2))
  const spokes = geo.spokes ?? 0
  const sides = geo.sides ?? 0
  const dir = geo.inverted ? -1 : 1

  const ringRadii = [190, 176, 142, 118, 92].slice(0, Math.max(2, rings + 1))
  const drawStyle = (delay, len = 1400) => ({
    strokeDasharray: len,
    strokeDashoffset: len,
    animation: `mcDraw 1.5s cubic-bezier(0.3,0.7,0.2,1) ${delay}s forwards`,
  })

  return (
    <svg
      key={drawKey}
      viewBox="0 0 400 400"
      width={size}
      height={size}
      className={`magic-circle ${live ? 'mc-live' : ''}`}
      style={{ color, maxWidth: '100%', opacity: faint ? 0.5 : 1 }}
      aria-hidden="true"
    >
      <defs>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={2 + rank * 0.6} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id={fade}>
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.07" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* свечение поля */}
      <circle cx={C} cy={C} r={190} fill={`url(#${fade})`} />

      <g filter={`url(#${glow})`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* внешние кольца */}
        {ringRadii.map((r, i) => (
          <circle
            key={r}
            cx={C} cy={C} r={r}
            strokeWidth={i === 1 ? 2.2 : 1}
            strokeOpacity={i === 1 ? 0.9 : 0.45}
            strokeDasharray={i === 2 ? '6 10' : undefined}
            style={drawStyle(i * 0.08, 1300)}
          />
        ))}

        {/* кольцо глифов */}
        <g className={live ? 'mc-spin' : ''} style={{ animationDuration: `${34 - rank * 2}s`, animationDirection: dir > 0 ? 'normal' : 'reverse' }}>
          {Array.from({ length: glyphCount }, (_, i) => {
            const a = (i * 2 * Math.PI) / glyphCount - Math.PI / 2
            const [x, y] = pt(160, a)
            const deg = (a * 180) / Math.PI + 90
            return (
              <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)}) translate(-5 -5)`}>
                <path d={RUNES[(i * 5 + glyphCount) % RUNES.length]} strokeWidth="1.1" strokeOpacity="0.85" />
              </g>
            )
          })}
        </g>

        {/* спицы */}
        {spokes > 0 && (
          <g className={live ? 'mc-spin' : ''} style={{ animationDuration: `${52 - rank * 3}s`, animationDirection: dir > 0 ? 'reverse' : 'normal' }} strokeOpacity="0.4">
            {Array.from({ length: spokes }, (_, i) => {
              const a = (i * 2 * Math.PI) / spokes - Math.PI / 2
              const [x1, y1] = pt(46, a)
              const [x2, y2] = pt(geo.gate ? 176 : 142, a)
              return <line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} strokeWidth="0.9" />
            })}
          </g>
        )}

        {/* многоугольник + внутренний контур */}
        {sides >= 3 && (
          <g className={live ? 'mc-spin' : ''} style={{ animationDuration: `${72 - rank * 4}s`, animationDirection: dir > 0 ? 'normal' : 'reverse' }}>
            <polygon points={polyPoints(120, sides, geo.inverted ? Math.PI / 2 : -Math.PI / 2)} strokeWidth="1.6" strokeOpacity="0.8" style={drawStyle(0.4, 900)} />
            {geo.doubled && <polygon points={polyPoints(96, sides, Math.PI / sides - Math.PI / 2)} strokeWidth="1.1" strokeOpacity="0.5" style={drawStyle(0.55, 900)} />}
            {geo.mirror && <polygon points={polyPoints(120, sides, Math.PI / sides - Math.PI / 2)} strokeWidth="0.9" strokeOpacity="0.35" style={drawStyle(0.6, 900)} />}
          </g>
        )}

        {/* звезда */}
        {geo.star >= 2 && sides >= 5 && (
          <path d={starPath(112, sides, geo.star, geo.inverted ? Math.PI / 2 : -Math.PI / 2)} strokeWidth="1.2" strokeOpacity="0.7" style={drawStyle(0.55, 1600)} />
        )}

        {/* спираль (Поток) */}
        {geo.spiral && (
          <g className={live ? 'mc-spin' : ''} style={{ animationDuration: '26s' }}>
            <path d={spiralPath(150, 3.5)} strokeWidth="1.5" strokeOpacity="0.85" style={drawStyle(0.3, 2400)} />
            <path d={spiralPath(120, 2.5)} strokeWidth="0.9" strokeOpacity="0.4" transform={`rotate(180 ${C} ${C})`} style={drawStyle(0.5, 2000)} />
          </g>
        )}

        {/* око (Прорицание) */}
        {geo.eye && (
          <g style={drawStyle(0.45, 900)}>
            <path d={`M${C - 96} ${C} Q${C} ${C - 74} ${C + 96} ${C} Q${C} ${C + 74} ${C - 96} ${C} Z`} strokeWidth="1.8" strokeOpacity="0.85" />
            <circle cx={C} cy={C} r="30" strokeWidth="1.4" strokeOpacity="0.7" />
          </g>
        )}

        {/* врата (Вызов) */}
        {geo.gate && (
          <g style={drawStyle(0.5, 800)} strokeOpacity="0.75">
            <path d={`M${C - 46} ${C + 62} v-52 a46 46 0 0 1 92 0 v52`} strokeWidth="1.8" />
            <path d={`M${C - 62} ${C + 62} h124`} strokeWidth="2.2" />
          </g>
        )}

        {/* узел (Очарование) */}
        {geo.knot && (
          <g className={live ? 'mc-spin' : ''} style={{ animationDuration: '40s' }}>
            <polygon points={polyPoints(104, 4, -Math.PI / 2)} strokeWidth="1.3" strokeOpacity="0.6" style={drawStyle(0.5, 800)} />
            <polygon points={polyPoints(104, 4, -Math.PI / 4)} strokeWidth="1.3" strokeOpacity="0.6" style={drawStyle(0.6, 800)} />
          </g>
        )}

        {/* луч наружу (Воплощение, одна цель) */}
        {geo.beam && (
          <g style={drawStyle(0.6, 700)}>
            <path d={`M${C} ${C - 30} L${C} ${C - 186}`} strokeWidth="2.4" strokeOpacity="0.9" />
            <path d={`M${C - 12} ${C - 160} L${C} ${C - 190} L${C + 12} ${C - 160}`} strokeWidth="2" strokeOpacity="0.9" />
          </g>
        )}

        {/* гнездо под кристалл */}
        <g className={live ? 'mc-core' : ''}>
          <polygon points={polyPoints(30, 8, -Math.PI / 2)} strokeWidth="1.6" strokeOpacity="0.9" style={drawStyle(0.75, 400)} />
          <polygon points={polyPoints(19, 8, 0)} strokeWidth="1" strokeOpacity="0.55" style={drawStyle(0.85, 300)} />
        </g>
      </g>

      {/* кристалл в середине */}
      <g filter={`url(#${glow})`} className={live ? 'mc-core' : ''}>
        <path d={`M${C} ${C - 22} L${C + 13} ${C - 4} L${C + 8} ${C + 22} L${C - 8} ${C + 22} L${C - 13} ${C - 4} Z`}
          fill="currentColor" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.2" />
        <path d={`M${C} ${C - 22} L${C} ${C + 22}M${C - 13} ${C - 4} L${C + 13} ${C - 4}M${C - 8} ${C + 22} L${C} ${C + 4} L${C + 8} ${C + 22}`}
          fill="none" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.7" />
      </g>
    </svg>
  )
}
