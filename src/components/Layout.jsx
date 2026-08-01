import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import Embers from './Embers.jsx'
import Icon from './Icon.jsx'
import { DragonCrest } from './Ornaments.jsx'

// Навигация сгруппирована: на фронтире слишком много инструментов, чтобы висеть в одну строку
const NAV = [
  {
    label: 'Мир',
    items: [
      { to: '/mir', label: 'Мир' },
      { to: '/karta', label: 'Карта' },
      { to: '/drakony', label: 'Драконы' },
      { to: '/gnezdovie', label: 'Гнездовье' },
      { to: '/stihii', label: 'Стихии' },
      { to: '/bestiariy', label: 'Бестиарий' },
    ],
  },
  {
    label: 'Магия',
    items: [
      { to: '/kristally', label: 'Кристаллы' },
      { to: '/krugi', label: 'Круги' },
      { to: '/pech', label: 'Печь' },
      { to: '/plavilnya', label: 'Плавильня' },
    ],
  },
  {
    label: 'Игроки',
    items: [
      { to: '/klassy', label: 'Классы' },
      { to: '/puti', label: 'Пути' },
      { to: '/kuznica', label: 'Кузница' },
      { to: '/kompanon', label: 'Компаньон' },
      { to: '/simbioz', label: 'Симбиоз' },
      { to: '/doverie', label: 'Доверие' },
    ],
  },
  {
    label: 'Стол',
    items: [
      { to: '/kosti', label: 'Кости' },
      { to: '/vstrechi', label: 'Встречи' },
      { to: '/sessiya-1', label: 'Сессия 1' },
      { to: '/spravochnik', label: 'Справочник' },
    ],
  },
]

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Закрыть меню при переходе + скролл вверх
  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <>
      <Embers />

      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="brand-mark"><DragonCrest size={34} color="var(--ember)" /></span>
            <span>
              Пепел и Чешуя
              <span className="brand-sub" style={{ display: 'block' }}>Верстак Мастера</span>
            </span>
          </Link>

          <button
            className="btn btn-icon nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
          >
            <Icon name={open ? "close" : "scales"} size={18} />
          </button>

          <nav className={`nav ${open ? 'open' : ''}`}>
            {NAV.map((g) => {
              const active = g.items.some((i) => i.to === location.pathname)
              return (
                <div key={g.label} className="nav-group">
                  <button className={`nav-group-btn ${active ? 'active' : ''}`}>
                    {g.label}
                    <i className="nav-chev" aria-hidden="true" />
                  </button>
                  <div className="nav-drop">
                    {g.items.map((n) => (
                      <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                        {n.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>
        </div>
      </header>

      {children}

      <footer className="footer">
        <p className="quote">«Небо принадлежало им. Мы отняли его по осколку.»</p>
        <p>
          <span className="mono" style={{ letterSpacing: '0.2em', fontSize: '0.75rem' }}>
            ПЕПЕЛ И ЧЕШУЯ · v1.1 · МИР ДЫШИТ, ПОКА ВЫ ИГРАЕТЕ
          </span>
        </p>
      </footer>
    </>
  )
}
