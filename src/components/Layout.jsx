import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import Embers from './Embers.jsx'
import Icon from './Icon.jsx'
import { DragonCrest } from './Ornaments.jsx'

const NAV = [
  { to: '/mir', label: 'Мир' },
  { to: '/karta', label: 'Карта' },
  { to: '/drakony', label: 'Драконы' },
  { to: '/stihii', label: 'Стихии' },
  { to: '/klassy', label: 'Классы' },
  { to: '/simbioz', label: 'Симбиоз' },
  { to: '/kristally', label: 'Кристаллы' },
  { to: '/plavilnya', label: 'Плавильня' },
  { to: '/kuznica', label: 'Кузница' },
  { to: '/doverie', label: 'Доверие' },
  { to: '/kompanon', label: 'Компаньон' },
  { to: '/kosti', label: 'Кости' },
  { to: '/vstrechi', label: 'Встречи' },
  { to: '/bestiariy', label: 'Бестиарий' },
  { to: '/sessiya-1', label: 'Сессия 1' },
  { to: '/spravochnik', label: 'Справочник' },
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
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="footer">
        <p className="quote">«Небо принадлежало им. Мы отняли его по осколку.»</p>
        <p>
          <span className="mono" style={{ letterSpacing: '0.2em', fontSize: '0.75rem' }}>
            ПЕПЕЛ И ЧЕШУЯ · v1.0 · МИР ДЫШИТ, ПОКА ВЫ ИГРАЕТЕ
          </span>
        </p>
      </footer>
    </>
  )
}
