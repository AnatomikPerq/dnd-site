/* ============================================================
   ДЕКОР «ПЕПЕЛ И ЧЕШУЯ»
   Драконья атрибутика: крылья, чешуя, когти, геральдика.
   ============================================================ */

/* — Крылатый разделитель: два крыла и кристалл в центре — */
export function WingDivider({ color = 'var(--ember)', width = 460, opacity = 0.75, flip = false }) {
  const Wing = (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      {/* передняя кромка */}
      <path d="M186 19C140 6 90 2 28 9" />
      {/* перепонка с фестонами */}
      <path d="M28 9q14 11 28 2q14 11 28 2q14 11 28 2q14 11 28 2q14 11 28 2L186 19" />
      {/* лучи-пальцы */}
      <path d="M56 5v6M84 4v9M112 6v9M140 9v8" strokeWidth="1" opacity="0.7" />
      {/* коготь на сгибе */}
      <path d="M28 9 18 4l3 7" />
    </g>
  )
  return (
    <svg viewBox="0 0 400 40" width={width} style={{ color, opacity, maxWidth: '100%', transform: flip ? 'scaleY(-1)' : undefined }} aria-hidden="true">
      {Wing}
      <g transform="translate(400,0) scale(-1,1)">{Wing}</g>
      {/* центральный кристалл */}
      <g fill="currentColor" opacity="0.9">
        <path d="M200 9l7 11-7 11-7-11z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6">
        <path d="M193 20h14M200 9v22" />
      </g>
    </svg>
  )
}

/* — Разделитель из чешуи — */
export function ScaleDivider({ color = 'var(--iron-light)', opacity = 0.55 }) {
  return (
    <svg viewBox="0 0 240 20" width="240" style={{ color, opacity, maxWidth: '100%' }} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${10 + i * 28} 14c0-6 5-10 14-10s14 4 14 10`} />
        ))}
        <path d="M4 14h232" strokeWidth="0.8" opacity="0.5" />
      </g>
    </svg>
  )
}

/* — Угловой завиток с когтем (для рамок панелей) — */
export function CornerFlourish({ pos = 'tl', color = 'var(--ember)', size = 46, opacity = 0.5 }) {
  const rot = { tl: 0, tr: 90, br: 180, bl: 270 }[pos]
  const place = {
    tl: { top: -1, left: -1 }, tr: { top: -1, right: -1 },
    br: { bottom: -1, right: -1 }, bl: { bottom: -1, left: -1 },
  }[pos]
  return (
    <svg
      viewBox="0 0 48 48" width={size} height={size}
      style={{ position: 'absolute', ...place, color, opacity, transform: `rotate(${rot}deg)`, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M2 16V6a4 4 0 0 1 4-4h10" />
        <path d="M8 22c0-8 6-14 14-14" opacity="0.8" />
        <path d="M8 22c3.5 0 6-2 7-5M22 8c0 3.5-2 6-5 7" opacity="0.7" />
        <path d="M2 30c2.5-1 4-2.5 4.5-5M30 2c-1 2.5-2.5 4-5 4.5" opacity="0.5" />
      </g>
      <circle cx="7" cy="7" r="2" fill="currentColor" opacity="0.9" />
    </svg>
  )
}

/* — Геральдический герб: драконья голова в крыльях — */
export function DragonCrest({ size = 92, color = 'var(--ember)', opacity = 1 }) {
  return (
    <svg viewBox="0 0 120 96" width={size} style={{ color, opacity, display: 'block' }} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* крылья */}
        <path d="M52 34C40 24 26 20 8 22c6 6 9 12 10 19-6-1-11 0-15 3 8 3 14 8 18 14 8-8 18-13 31-14" />
        <path d="M68 34c12-10 26-14 44-12-6 6-9 12-10 19 6-1 11 0 15 3-8 3-14 8-18 14-8-8-18-13-31-14" />
        {/* голова дракона (анфас, стилизованная) */}
        <path d="M60 26c-9 0-16 6-16 14 0 7 5 12 8 17l8 13 8-13c3-5 8-10 8-17 0-8-7-14-16-14Z" />
        {/* рога */}
        <path d="M50 26c-4-4-6-9-5-15 5 3 9 7 11 12M70 26c4-4 6-9 5-15-5 3-9 7-11 12" />
        {/* морда */}
        <path d="M54 48c2 2 4 3 6 3s4-1 6-3" />
      </g>
      {/* глаза */}
      <g fill="currentColor">
        <path d="M52 38l6 3-6 2z" />
        <path d="M68 38l-6 3 6 2z" />
      </g>
    </svg>
  )
}

/* — Чешуйчатая текстура-подложка (позиционируется абсолютно) — */
export function ScaleField({ opacity = 0.05, color = 'currentColor', style }) {
  const id = 'scalepat'
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, pointerEvents: 'none', color, ...style }}
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="36" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 30c0-10 8-18 18-18s18 8 18 18" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M-18 30c0-10 8-18 18-18M18 12c10 0 18 8 18 18" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/* — Огромный водяной знак-крыло (фон секций) — */
export function WingWatermark({ side = 'right', opacity = 0.045, size = 620, top = '10%' }) {
  return (
    <svg
      viewBox="0 0 400 300"
      width={size}
      style={{
        position: 'absolute', top,
        [side]: '-8%',
        opacity, pointerEvents: 'none', color: 'var(--bone)',
        transform: side === 'left' ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M390 40C300 10 180 20 40 90" />
        <path d="M40 90q40 60 80 20q40 60 80 20q40 55 80 15q35 45 70 10L390 40" />
        <path d="M120 110V50M200 130V64M280 145V86M350 150v-55" strokeWidth="1.6" opacity="0.7" />
        <path d="M40 90 8 74l10 26" />
      </g>
    </svg>
  )
}

/* — Заголовок страницы с геральдикой и крыльями — */
export function PageCrest({ children, sub, eyebrow }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '2rem', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.3rem' }}>
        <DragonCrest size={78} color="var(--ember)" opacity={0.9} />
      </div>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 style={{ fontFamily: 'var(--font-display)', margin: '0 0 0.3rem' }}>{children}</h1>
      {sub && <p className="text-dim" style={{ maxWidth: 760, margin: '0 auto' }}>{sub}</p>}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.8rem' }}>
        <WingDivider width={420} opacity={0.6} />
      </div>
    </div>
  )
}

/* — Обёртка панели с четырьмя угловыми завитками — */
export function Ornate({ children, className = '', style, color = 'var(--ember)', corner = 42 }) {
  return (
    <div className={`panel ornate ${className}`} style={{ position: 'relative', ...style }}>
      <CornerFlourish pos="tl" color={color} size={corner} />
      <CornerFlourish pos="tr" color={color} size={corner} />
      <CornerFlourish pos="bl" color={color} size={corner} />
      <CornerFlourish pos="br" color={color} size={corner} />
      {children}
    </div>
  )
}
