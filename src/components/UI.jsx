import { useState } from 'react'
import Icon from './Icon.jsx'

/* Декоративный гранёный кристалл — цвет по стихии */
export function Crystal({ size = 40, color = 'var(--ember)', pulse = true, style }) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 40 56"
      className={pulse ? 'crystal-svg' : ''}
      style={{ color, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cg-${color}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g fill={`url(#cg-${color})`} stroke="currentColor" strokeWidth="1" strokeOpacity="0.6">
        <path d="M20 2 L32 18 L26 52 L14 52 L8 18 Z" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.8" fill="none">
        <path d="M20 2 L20 52 M8 18 L32 18 M14 52 L20 30 L26 52 M8 18 L20 30 L32 18" />
      </g>
    </svg>
  )
}

/* Спойлер-секрет мастера */
export function Spoiler({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="spoiler">
      <div className="spoiler-head" onClick={() => setOpen((v) => !v)}>
        <span>{open ? '▼' : '▶'}</span>
        <span style={{ fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          <Icon name="lock" size={14} /> {title}
        </span>
        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', opacity: 0.6 }}>
          {open ? 'скрыть' : 'только для мастера'}
        </span>
      </div>
      {open && <div className="spoiler-body">{children}</div>}
    </div>
  )
}

/* Большой силуэт дракона в небе (для hero) */
export function DragonSilhouette({ style }) {
  return (
    <svg viewBox="0 0 600 320" style={style} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <g fill="#000" fillOpacity="0.55">
        <path d="M300 150
          C 250 120, 210 90, 150 70
          C 180 100, 200 120, 210 135
          C 160 130, 110 138, 60 165
          C 120 160, 165 168, 195 180
          C 175 195, 150 220, 130 255
          C 175 215, 220 190, 260 180
          C 275 200, 285 230, 295 268
          C 300 235, 305 205, 312 185
          C 350 192, 400 210, 450 250
          C 415 210, 375 185, 345 172
          C 400 165, 470 168, 545 190
          C 480 155, 410 143, 360 140
          C 380 122, 405 100, 440 78
          C 390 105, 345 128, 315 145
          C 312 118, 308 92, 300 62
          C 296 95, 296 125, 300 150 Z" />
      </g>
    </svg>
  )
}

/* Модификатор характеристики: +/- со знаком */
export function mod(score) {
  return Math.floor((score - 10) / 2)
}
export function fmtMod(score) {
  const m = mod(score)
  return m >= 0 ? `+${m}` : `${m}`
}
export function signed(n) {
  return n >= 0 ? `+${n}` : `${n}`
}

/* Тост-уведомление */
export function Toast({ msg }) {
  if (!msg) return null
  return <div className="toast">{msg}</div>
}
