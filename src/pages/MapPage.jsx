import { useState } from 'react'
import { MAP_LOCATIONS, ISLANDS } from '../data/map.js'
import Icon from '../components/Icon.jsx'
import { PageCrest, ScaleDivider } from '../components/Ornaments.jsx'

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
            </defs>

            {/* Море */}
            <rect x="0" y="0" width="1000" height="700" fill="url(#sea)" />

            {/* Волновая текстура */}
            <g stroke="rgba(120,180,210,0.06)" strokeWidth="1" fill="none">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d={`M 0 ${50 + i * 42} Q 125 ${38 + i * 42} 250 ${50 + i * 42} T 500 ${50 + i * 42} T 750 ${50 + i * 42} T 1000 ${50 + i * 42}`} />
              ))}
            </g>

            {/* Свечения зон */}
            <ellipse cx="500" cy="150" rx="280" ry="160" fill="url(#glow-storm)" />
            <ellipse cx="490" cy="560" rx="230" ry="150" fill="url(#glow-forge)" />
            <rect x="700" y="0" width="300" height="700" fill="url(#fog)" />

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

            {/* Компас */}
            <g transform="translate(915, 610)" opacity="0.7">
              <circle r="42" fill="none" stroke="var(--iron)" strokeWidth="1" />
              <path d="M 0 -38 L 8 0 L 0 12 L -8 0 Z" fill="var(--ember)" />
              <path d="M 0 38 L 8 0 L 0 -12 L -8 0 Z" fill="var(--iron-light)" />
              <text x="0" y="-46" textAnchor="middle" fill="var(--ember-hot)" fontSize="16" fontFamily="var(--font-head)">С</text>
            </g>

            {/* Стрелка «к Империи» */}
            <g transform="translate(500, 665)" opacity="0.6">
              <text textAnchor="middle" fill="var(--bone-faint)" fontSize="15" fontFamily="var(--font-title)" letterSpacing="2">▼ к Империи Драккенфол ▼</text>
            </g>

            {/* Маркеры */}
            {MAP_LOCATIONS.map((loc) => {
              const active = sel?.id === loc.id
              const hot = hover === loc.id
              return (
                <g key={loc.id} transform={`translate(${loc.x}, ${loc.y})`} style={{ cursor: 'pointer' }}
                  onClick={() => setSel(loc)} onMouseEnter={() => setHover(loc.id)} onMouseLeave={() => setHover(null)}>
                  {(active || hot) && <circle r="22" fill={loc.color} opacity="0.18" />}
                  <circle r={active ? 11 : 8} fill="var(--ash-950)" stroke={loc.color} strokeWidth={active ? 3 : 2} />
                  <circle r={active ? 4 : 3} fill={loc.color} />
                  <text y={-18} textAnchor="middle" fontSize="15"
                    fill={active || hot ? loc.color : 'var(--bone-soft)'}
                    fontFamily="var(--font-title)"
                    style={{ pointerEvents: 'none', textShadow: '0 1px 4px #000' }}>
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
