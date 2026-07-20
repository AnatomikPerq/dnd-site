/* ============================================================
   ИКОНЫ «ПЕПЕЛ И ЧЕШУЯ»
   Единый набор рисованных SVG-икон в стиле тёмного фэнтези.
   Сетка 24×24, штрих currentColor — наследует цвет текста.
   ============================================================ */

const P = {
  /* — Драконье — */
  dragon: (
    <>
      <path d="M3.5 15c0-4 3.2-7.2 7.2-7.2h2.1l4.2-3.1v3.1l3 1-2.6 2.6c.4 2.5-.6 4.9-2.6 6.2" />
      <path d="M10.7 7.8 7.4 4.1l-.6 4.2" />
      <path d="M3.5 15c1.9 1.7 4.5 2.5 7.3 2.3M6.6 18.6c2.9 1.5 6.5 1 9-1.3" />
      <circle cx="13.6" cy="10.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  wing: (
    <>
      <path d="M2 5c4.5.4 8.4 2.6 11 6.2 1.8 2.5 2.6 5.2 2.8 7.8" />
      <path d="M2 5c-.3 4.6 1 8.5 3.8 11.4M2 5c3.3 1.1 6 3 8 5.6" />
      <path d="M15.8 19c2.4-1.4 4.4-3.6 6.2-6.6" />
    </>
  ),
  claw: (
    <>
      <path d="M5 3.5c1.6 3.4 2.3 6.7 2 10M12 2.5c.6 3.7.4 7.2-.5 10.6M19 3.5c-.7 3.5-2 6.7-3.9 9.6" />
      <path d="M4.6 13.5c-.8 3.3 1.2 6.4 4.5 7.2 3.9 1 7.6-1.2 8.6-4.9" />
    </>
  ),
  egg: (
    <>
      <path d="M12 2.5c3.6 0 6.5 4.6 6.5 9.1 0 5-2.9 8.4-6.5 8.4s-6.5-3.4-6.5-8.4c0-4.5 2.9-9.1 6.5-9.1Z" />
      <path d="m10 8 2.4 2.2-1.6 2.4 2.8 2" />
    </>
  ),
  scales: (
    <>
      <path d="M2 9c1.7-2.4 3.9-3.6 6.5-3.6S13.3 6.6 15 9M9 9c1.7-2.4 3.9-3.6 6.5-3.6S20.3 6.6 22 9" />
      <path d="M2 16c1.7-2.4 3.9-3.6 6.5-3.6S13.3 13.6 15 16M9 16c1.7-2.4 3.9-3.6 6.5-3.6S20.3 13.6 22 16" />
    </>
  ),
  /* — Кристаллы и магия — */
  crystal: (
    <>
      <path d="M12 2 19 9l-3.5 13h-7L5 9Z" />
      <path d="M5 9h14M12 2v20M8.5 22 12 13l3.5 9M5 9l7 4 7-4" />
    </>
  ),
  gem: (
    <>
      <path d="m12 2.5 8 6-8 13-8-13Z" />
      <path d="M4 8.5h16M12 2.5 8.5 8.5 12 21.5l3.5-13Z" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
      <path d="m6.8 6.8 3 3M14.2 14.2l3 3M17.2 6.8l-3 3M9.8 14.2l-3 3" />
    </>
  ),
  burst: (
    <>
      <path d="m12 2 2.3 5.6L20 5.5l-2.5 5.3 4.5 2.6-5.6 1.2 1.3 5.9-4.7-3.6-4.7 3.6 1.3-5.9L4 13.4l4.5-2.6L6 5.5l5.7 2.1Z" />
    </>
  ),
  bolt: (
    <>
      <path d="M13.5 2 5 13.5h5.5L9.5 22 19 10h-6Z" />
    </>
  ),
  lantern: (
    <>
      <path d="M9 3h6M10 3v2.5M14 3v2.5" />
      <path d="M7.5 5.5h9l1.5 10.5c0 2.8-2.5 4.5-6 4.5s-6-1.7-6-4.5Z" />
      <path d="M12 9.5v7M9.5 13h5" />
    </>
  ),
  /* — Ковка и печь — */
  flame: (
    <>
      <path d="M12 2.5c.8 3.2 2.8 4.6 4.4 6.6 1.4 1.7 2.1 3.4 2.1 5.2 0 3.7-2.9 6.7-6.5 6.7s-6.5-3-6.5-6.7c0-2.6 1.3-4.4 2.8-6" />
      <path d="M12 20.5c-2 0-3.5-1.6-3.5-3.6 0-2.2 2-3 3.5-5.7 1.5 2.7 3.5 3.5 3.5 5.7 0 2-1.5 3.6-3.5 3.6Z" />
    </>
  ),
  anvil: (
    <>
      <path d="M3 8h9l3 3h6c0 3-2.4 5-6 5h-6c-3 0-6-2-6-5V8Z" />
      <path d="M9 16v2.5M15 16v2.5M6 21h12l-1.5-2.5h-9Z" />
    </>
  ),
  furnace: (
    <>
      <path d="M4 21V8l8-5 8 5v13Z" />
      <path d="M9 21v-5c0-1.7 1.3-3 3-3s3 1.3 3 3v5" />
      <path d="M12 3V1M6.5 6.2 5 4.8M17.5 6.2 19 4.8" />
    </>
  ),
  ingot: (
    <>
      <path d="M9 4.5h6.5l2.5 4.5H7Z" />
      <path d="M4.5 13h6.5l2.5 4.5H2.5Z" />
      <path d="M13.5 13H20l2 4.5h-8Z" />
    </>
  ),
  /* — Оружие и снаряжение — */
  sword: (
    <>
      <path d="M20.5 3.5 11 13l-1.5 4 4-1.5 9-9.5V3.5Z" />
      <path d="m9.5 17-6 3.5M6.5 14.5l3 2.5M9.5 17l2.5 3" />
    </>
  ),
  dagger: (
    <>
      <path d="M12 2 9.5 13h5L12 2Z" />
      <path d="M7 13h10M12 17v5M9.5 19.5h5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.5 4.5 5.5v6.2c0 4.5 3.1 8.4 7.5 9.8 4.4-1.4 7.5-5.3 7.5-9.8V5.5Z" />
      <path d="M12 2.5v19M4.5 11h15" />
    </>
  ),
  helm: (
    <>
      <path d="M5 11a7 7 0 0 1 14 0v5c0 2.5-3 4.5-7 4.5S5 18.5 5 16Z" />
      <path d="M10 11v4M14 11v4M5 12.5h14" />
    </>
  ),
  bow: (
    <>
      <path d="M5.5 3.5C13 5 17.5 10 19 20.5" />
      <path d="M5.5 3.5 19 20.5" />
      <path d="M3 12h9M9 9.5 12 12l-3 2.5" />
    </>
  ),
  harpoon: (
    <>
      <path d="M3.5 20.5 17 7" />
      <path d="M13 3.5 20.5 3l-.5 7.5-7-7Z" />
      <path d="m12 12 3 .5M9.5 14.5l3 .5" />
    </>
  ),
  chain: (
    <>
      <rect x="2.5" y="8.5" width="9" height="7" rx="3.5" />
      <rect x="12.5" y="8.5" width="9" height="7" rx="3.5" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="7.5" r="4.5" />
      <path d="m10.8 10.8 9 9M16.5 17.3l2-2M14 14.8l2-2" />
    </>
  ),
  /* — Знание — */
  scroll: (
    <>
      <path d="M6 3h11c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H6" />
      <path d="M6 3c-1.1 0-2 .9-2 2s.9 2 2 2h2M6 21c-1.1 0-2-.9-2-2s.9-2 2-2h2" />
      <path d="M9 8h7M9 12h7M9 16h4" />
    </>
  ),
  book: (
    <>
      <path d="M3 4.5c2.5-1.3 5.5-1.3 9 0v15c-3.5-1.3-6.5-1.3-9 0Z" />
      <path d="M21 4.5c-2.5-1.3-5.5-1.3-9 0v15c3.5-1.3 6.5-1.3 9 0Z" />
    </>
  ),
  tome: (
    <>
      <path d="M4 3h13a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2Z" />
      <path d="M4 17.5h15M8 7h7M8 10.5h7" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12c2.5-4.3 5.8-6.5 10-6.5S19.5 7.7 22 12c-2.5 4.3-5.8 6.5-10 6.5S4.5 16.3 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m15.6 15.6 5 5" />
    </>
  ),
  /* — Кости и случай — */
  d20: (
    <>
      <path d="M12 2 21 7.2v9.6L12 22l-9-5.2V7.2Z" />
      <path d="m12 6.5 4.5 7.8h-9Z" />
      <path d="M12 2v4.5M3 7.2l4.5 7.1M21 7.2l-4.5 7.1M12 22v-7.7M3 16.8l4.5-2.5M21 16.8l-4.5-2.5" />
    </>
  ),
  dice: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  orb: (
    <>
      <circle cx="12" cy="10" r="7" />
      <path d="M8.5 8c.6-1.6 1.9-2.6 3.5-2.9" />
      <path d="M6 17.5h12l-1.5 3.5h-9Z" />
    </>
  ),
  /* — Мир и места — */
  compass: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m15.5 8.5-2 5.5-5.5 2 2-5.5Z" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  map: (
    <>
      <path d="M2.5 6 9 3.5v15L2.5 21ZM9 3.5l6 2.5v15l-6-2.5M15 6l6.5-2.5v15L15 21" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <path d="M12 6.5v14M7.5 10h9" />
      <path d="M3.5 14c0 4 3.8 6.5 8.5 6.5s8.5-2.5 8.5-6.5" />
    </>
  ),
  castle: (
    <>
      <path d="M3 21V8l2.5 1.5V6l3 1.5V4l3.5 2 3.5-2v3.5L18.5 6v3.5L21 8v13Z" />
      <path d="M10 21v-5h4v5" />
    </>
  ),
  hut: (
    <>
      <path d="M2.5 11 12 3l9.5 8" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M10 21v-6h4v6" />
    </>
  ),
  mountain: (
    <>
      <path d="M2 20 9 7l4.5 7.5L16 11l6 9Z" />
      <path d="m9 7 2 3.5" />
    </>
  ),
  snowflake: (
    <>
      <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17" />
      <path d="M12 5.5 9.5 3.5M12 5.5l2.5-2M12 18.5l-2.5 2M12 18.5l2.5 2" />
    </>
  ),
  fog: (
    <>
      <path d="M3 8h13M8 12h13M3 16h13M17 8h4M3 12h2M17 16h4" />
    </>
  ),
  flag: (
    <>
      <path d="M5 21V3" />
      <path d="M5 4.5c4-2 8 2 12 0v8c-4 2-8-2-12 0Z" />
    </>
  ),
  wave: (
    <>
      <path d="M2 8c2.5-2.5 5-2.5 7.5 0S15 10.5 17.5 8 20 5.5 22 8M2 14c2.5-2.5 5-2.5 7.5 0s5.5 2.5 8 0 2.5-2.5 4.5 0M2 20c2.5-2.5 5-2.5 7.5 0" />
    </>
  ),
  /* — Существа и люди — */
  skull: (
    <>
      <path d="M5 10.5C5 6.4 8.1 3 12 3s7 3.4 7 7.5c0 2.4-1 4-2.5 5.2V19c0 1.1-.9 2-2 2h-5c-1.1 0-2-.9-2-2v-3.3C6 14.5 5 12.9 5 10.5Z" />
      <circle cx="9.3" cy="10.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="10.5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 14v2M10 21v-2.5M14 21v-2.5" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 21c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5" />
    </>
  ),
  masks: (
    <>
      <path d="M3 5h8v6c0 2.2-1.8 4-4 4s-4-1.8-4-4Z" />
      <path d="M13 9h8v6c0 2.2-1.8 4-4 4s-4-1.8-4-4Z" />
      <path d="M5.5 8.5h.01M8.5 8.5h.01M15.5 12.5h.01M18.5 12.5h.01" strokeWidth="2" />
    </>
  ),
  hand: (
    <>
      <path d="M8.5 11V4.8a1.6 1.6 0 0 1 3.2 0V10M11.7 10V3.6a1.6 1.6 0 0 1 3.2 0V10M14.9 10.4V5.6a1.6 1.6 0 0 1 3.2 0V14c0 3.9-2.7 7-6.6 7-3.2 0-4.6-1.4-6.2-4l-2-3.5a1.6 1.6 0 0 1 2.6-1.8l1.6 2" />
    </>
  ),
  fish: (
    <>
      <path d="M2.5 12c3-4 6.5-6 10-6s6.5 2 9 6c-2.5 4-5.5 6-9 6s-7-2-10-6Z" />
      <path d="M2.5 12 6 8.5M2.5 12 6 15.5" />
      <circle cx="16" cy="10.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  ram: (
    <>
      <path d="M12 8c-1.5-2-3.5-3-5.5-2.5C4 6 3 8.5 4 11c.8 2 2.5 2.8 4 2M12 8c1.5-2 3.5-3 5.5-2.5C20 6 21 8.5 20 11c-.8 2-2.5 2.8-4 2" />
      <path d="M9 12c0 2.5 1.3 4.5 3 4.5s3-2 3-4.5" />
      <path d="M12 16.5V21" />
    </>
  ),
  /* — Инструменты и интерфейс — */
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" />
    </>
  ),
  tools: (
    <>
      <path d="M14 6.5a4 4 0 0 0 5.4 5.2l-8 8a2.3 2.3 0 0 1-3.3-3.3l8-8Z" />
      <path d="m6 3 3 3-2 2-3-3ZM4 8l5 5" />
    </>
  ),
  compassTool: (
    <>
      <circle cx="12" cy="4" r="2" />
      <path d="m10.8 5.8-5.3 15M13.2 5.8l5.3 15" />
      <path d="M9 14h6" />
    </>
  ),
  lute: (
    <>
      <circle cx="9" cy="15" r="6" />
      <circle cx="9" cy="15" r="2" />
      <path d="m13.5 11 6.5-8M17 6.5l2.5 1.5" />
    </>
  ),
  candle: (
    <>
      <path d="M12 2c1.5 1.8 2.5 3 2.5 4.2a2.5 2.5 0 0 1-5 0C9.5 5 10.5 3.8 12 2Z" />
      <path d="M8 10h8v11H8Z" />
      <path d="M12 8v2" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 3c1 8-3.5 14-9 14-3 0-5.5-2-5.5-5C5.5 7.5 12 3.5 20 3Z" />
      <path d="M20 3C13 7 9 12 6.5 21" />
    </>
  ),
  fist: (
    <>
      <path d="M5 11.5V9a2 2 0 0 1 4 0M9 9V7a2 2 0 0 1 4 0v2M13 9.5V8a2 2 0 0 1 4 0v6c0 3.9-2.7 7-6.5 7S5 18.4 5 14.5Z" />
      <path d="M9 12.5h4" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 6.5 2 4.2 4.5.6-3.3 3.1.8 4.4-4-2.2-4 2.2.8-4.4L5.5 11.3l4.5-.6Z" />
    </>
  ),
  chart: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21V12M11 21V6M16 21v-6M21 21V9" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3 22 20H2Z" />
      <path d="M12 9.5v5M12 17.5h.01" strokeWidth="2" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m5.5 5.5 13 13" />
    </>
  ),
  check: <path d="m4 12.5 5.5 5.5L20 6.5" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  refresh: (
    <>
      <path d="M21 12a9 9 0 1 1-2.6-6.4" />
      <path d="M21 4v5h-5" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v13M7 11.5l5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  upload: (
    <>
      <path d="M12 20V7M7 11.5l5-5 5 5" />
      <path d="M4 3h16" />
    </>
  ),
  printer: (
    <>
      <path d="M7 9V3h10v6" />
      <rect x="3" y="9" width="18" height="8" rx="2" />
      <path d="M7 14h10v7H7Z" />
    </>
  ),
  sheet: (
    <>
      <path d="M6 2h8l5 5v15H6Z" />
      <path d="M14 2v5h5M9 12h6M9 16h6" />
    </>
  ),
  signal: (
    <>
      <path d="M5 15a8 8 0 0 1 14 0" />
      <path d="M8.5 15a4.5 4.5 0 0 1 7 0" />
      <circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 15v6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  crown: (
    <>
      <path d="M3 7.5 6.5 15h11L21 7.5l-5 3.5-4-6-4 6Z" />
      <path d="M6.5 18.5h11" />
    </>
  ),
  clapper: (
    <>
      <path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
      <path d="M3 9 5 4l16 1-2 4Z" />
      <path d="m8 4.4-1.5 4M13 4.8l-1.5 4M18 5.2l-1.5 4" />
    </>
  ),
}

export default function Icon({ name, size = 20, strokeWidth = 1.6, className = '', style, title }) {
  const node = P[name]
  if (!node) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`ic ${className}`}
      style={{ flexShrink: 0, ...style }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      {title && <title>{title}</title>}
      {node}
    </svg>
  )
}

export const ICON_NAMES = Object.keys(P)

// Сырые path-ы — для вставки прямо в чужой SVG (карта, декор)
export const ICON_PATHS = P
