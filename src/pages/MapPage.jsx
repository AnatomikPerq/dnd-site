import { useState } from 'react'
import { MAP_LOCATIONS, ISLANDS } from '../data/map.js'
import Icon, { ICON_PATHS } from '../components/Icon.jsx'
import { PageCrest, ScaleDivider } from '../components/Ornaments.jsx'

// Блики на воде — фиксированные точки, чтобы не мерцали при перерисовке
const SPARKS = [
  { x: 130, y: 480, d: 0 }, { x: 320, y: 640, d: 1.2 }, { x: 700, y: 520, d: 2.1 },
  { x: 820, y: 300, d: 0.6 }, { x: 90, y: 340, d: 3.0 }, { x: 560, y: 430, d: 1.8 },
  { x: 740, y: 640, d: 2.6 }, { x: 250, y: 150, d: 3.6 }, { x: 900, y: 500, d: 0.9 },
  { x: 60, y: 600, d: 4.2 }, { x: 640, y: 230, d: 4.8 }, { x: 380, y: 450, d: 2.4 },
]

// Морские пути (лоции Дома)
const ROUTES = [
  'M 512 706 C 540 636 505 590 478 556',
  'M 448 548 C 400 570 350 575 315 562',
  'M 292 546 C 268 502 256 458 252 428',
  'M 462 528 C 438 466 426 396 418 344',
  'M 432 322 C 490 300 550 292 596 288',
]

// Дальний дракон-силуэт (крылья машут, хвост за движением)
function DragonBody({ scale = 1 }) {
  return (
    <g transform={`rotate(90) scale(${scale})`}>
      <g className="map-dragon-flap">
        <path d="M-16 -4 Q -8 -11 0 -3 Q 8 -11 16 -4 Q 8 -3 0 1 Q -8 -3 -16 -4 Z" fill="rgba(12,15,20,0.85)" />
      </g>
      <path d="M0 0 L1.6 9 L0 7.4 L-1.6 9 Z" fill="rgba(12,15,20,0.85)" />
    </g>
  )
}

export default function MapPage() {
  const [sel, setSel] = useState(MAP_LOCATIONS[0])
  const [hover, setHover] = useState(null)

  return (
    <main className="page">
      <PageCrest sub="Архипелаг сотен островов в холодном море. По легенде — чешуйки, упавшие со спящего Хроннира. Последние большие гнездовья, вольные кланы, печные заставы — и начало войны. Нажмите точку на карте.">
        Северные Осколки
      </PageCrest>

      <div className="grid" style={{ gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
        {/* КАРТА */}
        <div className="framed" style={{ padding: '0.5rem', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
          <svg viewBox="0 0 1000 700" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius)' }} role="img" aria-label="Карта Северных Осколков">
            <defs>
              <radialGradient id="sea" cx="50%" cy="40%" r="80%">
                <stop offset="0%" stopColor="#0e2230" />
                <stop offset="55%" stopColor="#0a1822" />
                <stop offset="100%" stopColor="#060d14" />
              </radialGradient>
              <radialGradient id="vign" cx="50%" cy="45%" r="72%">
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="74%" stopColor="rgba(0,0,0,0)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
              </radialGradient>
              <radialGradient id="glow-forge" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,106,44,0.35)" />
                <stop offset="100%" stopColor="rgba(255,106,44,0)" />
              </radialGradient>
              <radialGradient id="glow-storm" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(120,140,255,0.3)" />
                <stop offset="100%" stopColor="rgba(120,140,255,0)" />
              </radialGradient>
              <linearGradient id="fog" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="rgba(123,168,90,0.28)" />
                <stop offset="100%" stopColor="rgba(123,168,90,0)" />
              </linearGradient>
              <linearGradient id="island" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a2b26" />
                <stop offset="100%" stopColor="#14150f" />
              </linearGradient>
              <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="3" /></filter>
              <filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>

            {/* Море и сетка лоции */}
            <rect x="0" y="0" width="1000" height="700" fill="url(#sea)" />
            <g stroke="rgba(150,200,230,0.03)" strokeWidth="1">
              {Array.from({ length: 7 }, (_, i) => <path key={`v${i}`} d={`M ${125 * (i + 1)} 0 V 700`} />)}
              {Array.from({ length: 5 }, (_, i) => <path key={`h${i}`} d={`M 0 ${116 * (i + 1)} H 1000`} />)}
            </g>

            {/* Волны — два слоя, дрейфуют в противофазе */}
            <g className="sea-waves" stroke="rgba(120,180,210,0.07)" strokeWidth="1" fill="none">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d={`M -60 ${50 + i * 42} Q 65 ${38 + i * 42} 190 ${50 + i * 42} T 440 ${50 + i * 42} T 690 ${50 + i * 42} T 940 ${50 + i * 42} T 1190 ${50 + i * 42}`} />
              ))}
            </g>
            <g className="sea-waves2" stroke="rgba(120,180,210,0.045)" strokeWidth="1" fill="none" transform="translate(28, 21)">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d={`M -60 ${50 + i * 42} Q 65 ${38 + i * 42} 190 ${50 + i * 42} T 440 ${50 + i * 42} T 690 ${50 + i * 42} T 940 ${50 + i * 42} T 1190 ${50 + i * 42}`} />
              ))}
            </g>

            {/* Блики на воде */}
            <g fill="rgba(200,230,250,0.8)">
              {SPARKS.map((s, i) => (
                <circle key={i} className="sea-spark" cx={s.x} cy={s.y} r="1.3" style={{ animationDelay: `${s.d}s` }} />
              ))}
            </g>

            {/* Названия вод */}
            <g fontFamily="var(--font-title)" fontStyle="italic" fill="rgba(160,200,220,0.16)">
              <text x="140" y="140" fontSize="24" letterSpacing="7" transform="rotate(-7 140 140)">ЛЕДОВОЕ  МОРЕ</text>
              <text x="770" y="240" fontSize="20" letterSpacing="5" transform="rotate(5 770 240)">МОРЕ  ШТОРМОВ</text>
              <text x="120" y="655" fontSize="18" letterSpacing="5" transform="rotate(-3 120 655)">ПРОЛИВ  СЕРОЙ  ВОДЫ</text>
              <text x="660" y="88" fontSize="15" letterSpacing="3" fill="rgba(185,164,255,0.28)">…здесь живут драконы</text>
            </g>

            {/* Свечения зон */}
            <ellipse className="storm-glow-pulse" cx="500" cy="150" rx="280" ry="160" fill="url(#glow-storm)" />
            <ellipse cx="490" cy="560" rx="230" ry="150" fill="url(#glow-forge)" />
            <rect x="700" y="0" width="300" height="700" fill="url(#fog)" />

            {/* Морские пути */}
            <g stroke="rgba(200,220,235,0.22)" strokeWidth="1.4" fill="none">
              {ROUTES.map((d, i) => <path key={i} className="dash-route" d={d} />)}
            </g>

            {/* Отмели вокруг островов */}
            <g fill="none">
              {ISLANDS.map((d, i) => (
                <g key={i}>
                  <path d={d} stroke="rgba(140,190,220,0.06)" strokeWidth="12" />
                  <path d={d} stroke="rgba(140,190,220,0.1)" strokeWidth="5" />
                </g>
              ))}
            </g>

            {/* Острова */}
            <g filter="url(#rough)">
              {ISLANDS.map((d, i) => (
                <path key={i} d={d} fill="url(#island)" stroke="rgba(90,120,140,0.35)" strokeWidth="1.5" />
              ))}
            </g>
            {/* Снежные блики на островах */}
            <g fill="rgba(200,220,235,0.08)">
              {ISLANDS.map((d, i) => (
                <path key={i} d={d} transform="translate(0,-6)" />
              ))}
            </g>

            {/* Гроза над Гнездовьями */}
            <g stroke="var(--storm-hot)" strokeWidth="2.2" fill="none" strokeLinejoin="round">
              <path className="bolt-flash" d="M 462 52 l -11 24 h 11 l -15 28" />
              <path className="bolt-flash b2" d="M 565 66 l -9 20 h 9 l -12 24" />
            </g>

            {/* Облака */}
            <g filter="url(#soft)">
              <ellipse className="map-cloud" cx="300" cy="110" rx="130" ry="26" fill="rgba(200,220,235,0.05)" />
              <ellipse className="map-cloud c2" cx="660" cy="380" rx="160" ry="30" fill="rgba(200,220,235,0.04)" />
              <ellipse className="map-cloud c3" cx="480" cy="620" rx="140" ry="24" fill="rgba(200,220,235,0.045)" />
            </g>

            {/* Дальние драконы в небе */}
            <g opacity="0.65">
              <DragonBody scale={1.15} />
              <animateMotion dur="54s" repeatCount="indefinite" rotate="auto"
                path="M -60 250 C 160 150, 420 90, 640 130 C 830 165, 990 230, 1080 210" />
            </g>
            <g opacity="0.4">
              <DragonBody scale={0.7} />
              <animateMotion dur="78s" begin="-32s" repeatCount="indefinite" rotate="auto"
                path="M 1070 110 C 800 60, 500 55, 250 105 C 130 130, 30 175, -70 160" />
            </g>

            {/* Корабли на морском тракте */}
            <g opacity="0.75">
              <path d="M-7 0 h14 l-3 4.5 h-8 Z" fill="#1a2530" stroke="rgba(160,200,220,0.45)" strokeWidth="0.6" />
              <path d="M0 -1 v-11 M0 -11 q6.5 4 0 9.5" stroke="rgba(200,220,235,0.55)" strokeWidth="0.8" fill="rgba(30,40,52,0.85)" />
              <animateMotion dur="36s" repeatCount="indefinite" path="M 512 706 C 540 636 505 590 478 556" />
            </g>
            <g opacity="0.55">
              <path d="M-6 0 h12 l-2.5 4 h-7 Z" fill="#1a2530" stroke="rgba(160,200,220,0.4)" strokeWidth="0.6" />
              <path d="M0 -1 v-9 M0 -9 q-5.5 3.5 0 8" stroke="rgba(200,220,235,0.5)" strokeWidth="0.7" fill="rgba(30,40,52,0.8)" />
              <animateMotion dur="44s" begin="-18s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1"
                path="M 462 528 C 438 466 426 396 418 344" />
            </g>

            {/* Виньетка глубины */}
            <rect x="0" y="0" width="1000" height="700" fill="url(#vign)" pointerEvents="none" />

            {/* Картуш — ширина текста жёстко зажата textLength, чтобы никогда не вылезать за рамку */}
            <g transform="translate(24,22)" opacity="0.92">
              <rect width="312" height="92" fill="rgba(9,11,14,0.65)" stroke="var(--iron)" strokeWidth="1" />
              <rect x="5" y="5" width="302" height="82" fill="none" stroke="rgba(255,106,44,0.35)" strokeWidth="1" />
              <text x="156" y="34" textAnchor="middle" fill="var(--bone)" fontFamily="var(--font-head)" fontSize="17"
                textLength="250" lengthAdjust="spacingAndGlyphs">СЕВЕРНЫЕ ОСКОЛКИ</text>
              <path d="M 66 45 h 60 M 186 45 h 60" stroke="rgba(255,106,44,0.4)" strokeWidth="1" />
              <path d="M 156 41 l 5 4 l -5 4 l -5 -4 Z" fill="var(--ember)" opacity="0.7" />
              <text x="156" y="65" textAnchor="middle" fill="var(--bone-dim)" fontFamily="var(--font-mono)" fontSize="9"
                textLength="230" lengthAdjust="spacingAndGlyphs">ЛОЦИЯ ДОМА КАЛЬДЕРА</text>
              <text x="156" y="79" textAnchor="middle" fill="var(--bone-dim)" fontFamily="var(--font-mono)" fontSize="9"
                textLength="200" lengthAdjust="spacingAndGlyphs">ГОД 213 ВЕКА ПЕПЛА</text>
            </g>

            {/* Масштаб */}
            <g transform="translate(30,662)" stroke="var(--bone-faint)" strokeWidth="1" opacity="0.7">
              <path d="M0 0 h120 M0 -4 v8 M60 -3 v6 M120 -4 v8" />
              <g stroke="none" fill="var(--bone-faint)" fontFamily="var(--font-mono)" fontSize="9">
                <text x="-3" y="16">0</text>
                <text x="52" y="16">10</text>
                <text x="112" y="16">20 лиг</text>
              </g>
            </g>

            {/* Компас */}
            <g transform="translate(915, 610)" opacity="0.75">
              <circle r="42" fill="rgba(9,11,14,0.35)" stroke="var(--iron)" strokeWidth="1" />
              <circle r="34" fill="none" stroke="rgba(90,90,102,0.35)" strokeWidth="0.6" />
              <g stroke="rgba(90,90,102,0.4)" strokeWidth="0.7">
                <path d="M -29 -29 L 29 29 M 29 -29 L -29 29" />
              </g>
              <path d="M 0 -38 L 8 0 L 0 12 L -8 0 Z" fill="var(--ember)" />
              <path d="M 0 38 L 8 0 L 0 -12 L -8 0 Z" fill="var(--iron-light)" />
              <circle r="3" fill="var(--bone)" />
              <text x="0" y="-46" textAnchor="middle" fill="var(--ember-hot)" fontSize="16" fontFamily="var(--font-head)">С</text>
            </g>

            {/* Стрелка «к Империи» */}
            <g transform="translate(500, 680)" opacity="0.6">
              <text textAnchor="middle" fill="var(--bone-faint)" fontSize="15" fontFamily="var(--font-title)" letterSpacing="2">▼ к Империи Драккенфол ▼</text>
            </g>

            {/* Маркеры */}
            {MAP_LOCATIONS.map((loc) => {
              const active = sel?.id === loc.id
              const hot = hover === loc.id
              const s = active ? 0.68 : 0.55
              return (
                <g key={loc.id} transform={`translate(${loc.x}, ${loc.y})`} style={{ cursor: 'pointer' }}
                  onClick={() => setSel(loc)} onMouseEnter={() => setHover(loc.id)} onMouseLeave={() => setHover(null)}>
                  {active && <circle className="marker-pulse" r="14" stroke={loc.color} />}
                  {(active || hot) && <circle r="22" fill={loc.color} opacity="0.14" />}
                  <circle r={active ? 14 : 11} fill="rgba(8,10,13,0.88)" stroke={loc.color} strokeWidth={active ? 2.4 : 1.5} />
                  <g
                    transform={`translate(${-12 * s}, ${-12 * s}) scale(${s})`}
                    stroke={loc.color} fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                    style={{ pointerEvents: 'none' }}
                  >
                    {ICON_PATHS[loc.icon]}
                  </g>
                  <text y={active ? -24 : -20} textAnchor="middle" fontSize={active ? 16 : 15}
                    fill={active || hot ? loc.color : 'var(--bone-soft)'}
                    fontFamily="var(--font-title)"
                    stroke="rgba(0,0,0,0.85)" strokeWidth="3" paintOrder="stroke"
                    style={{ pointerEvents: 'none' }}>
                    {loc.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* ПАНЕЛЬ ДЕТАЛЕЙ */}
        <div className="panel" style={{ padding: '1.5rem', position: 'sticky', top: 84, borderColor: sel ? sel.color + '55' : undefined }}>
          {sel && (
            <>
              <span className="ic-medallion" style={{ color: sel.color, borderColor: sel.color + '66' }}>
                <Icon name={sel.icon} size={26} />
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', margin: '0.6rem 0 0.2rem', color: sel.color }}>{sel.name}</h2>
              <div className="chip" style={{ marginBottom: '0.9rem' }}>{sel.faction}</div>
              <p style={{ margin: 0, color: 'var(--bone-soft)', fontSize: '0.95rem' }}>{sel.text}</p>
            </>
          )}
          <div className="wing-sep" style={{ margin: '1.4rem 0' }}><ScaleDivider /></div>
          <div className="stack" style={{ gap: '0.3rem' }}>
            {MAP_LOCATIONS.map((loc) => (
              <button key={loc.id} className="btn btn-sm btn-ghost"
                style={{ justifyContent: 'flex-start', textTransform: 'none', fontFamily: 'var(--font-body)', borderColor: sel?.id === loc.id ? loc.color : 'var(--iron-dim)', color: sel?.id === loc.id ? loc.color : 'var(--bone-dim)' }}
                onClick={() => setSel(loc)}>
                <Icon name={loc.icon} size={16} style={{ marginRight: '0.45rem' }} /> {loc.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="muted-box" style={{ marginTop: '1.5rem', fontStyle: 'italic', color: 'var(--bone-faint)', textAlign: 'center' }}>
        «За двести лет Владыки не спускались так далеко на юг.» — старики Скельдвика, наутро после Сессии 1
      </div>
    </main>
  )
}
