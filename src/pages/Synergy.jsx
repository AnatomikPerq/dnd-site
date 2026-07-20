import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SYNERGY, MOD_INFO, APT_INFO, synergyAt } from '../data/synergy.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'
import { signed } from '../components/UI.jsx'

export default function Synergy() {
  const [classKey, setClassKey] = useState('fighter')
  const [level, setLevel] = useState(6)
  const { cls, unlocked, next, mods } = synergyAt(classKey, level)
  const modKeys = Object.keys(MOD_INFO).filter((k) => mods[k])

  return (
    <main className="page">
      <PageCrest
        eyebrow="Калькулятор пары"
        sub="Каждый класс по-своему растит своего дракона: воин куёт из него крепость, следопыт — побратима, волшебник гранит само дыхание. Каждые два уровня класс отдаёт дракону новый дар. Выберите класс и уровень — калькулятор сведёт бонусы и покажет все открытые дары."
      >Симбиоз</PageCrest>

      {/* Выбор класса */}
      <div className="die-picker" style={{ marginBottom: '1.5rem' }}>
        {SYNERGY.map((c) => (
          <button
            key={c.key}
            className={`die-chip ${c.key === classKey ? 'active' : ''}`}
            onClick={() => setClassKey(c.key)}
            style={c.key === classKey ? { borderColor: c.color, color: c.color } : undefined}
          >
            <Icon name={c.icon} size={20} />
            {c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-sidebar">
        {/* Левая колонка: класс, уровень, склонности */}
        <div className="stack">
          <div className="card stack" style={{ borderTop: `3px solid ${cls.color}` }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, color: cls.color }}>
                <Icon name={cls.icon} size={20} /> {cls.name}
              </h3>
              <span className="mono text-dim" style={{ fontSize: '0.75rem' }}>Связь: {cls.bond}</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{cls.focus}</p>

            <div className="field">
              <label>Уровень класса: <b className="text-ember">{level}</b></label>
              <input type="range" min="1" max="20" value={level} onChange={(e) => setLevel(+e.target.value)} />
              <span className="text-dim mono" style={{ fontSize: '0.75rem' }}>
                Дары приходят на чётных уровнях: открыто {unlocked.length} из {cls.perks.length}
              </span>
            </div>
          </div>

          <div className="framed" style={{ padding: '1.2rem 1.4rem' }}>
            <div className="mono text-dim" style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}>ОСОБЫЙ НАВЫК · С 1 УРОВНЯ</div>
            <h3 style={{ fontFamily: 'var(--font-title)', margin: '0.3rem 0', color: cls.color }}>{cls.signature[0]}</h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{cls.signature[1]}</p>
          </div>

          <div className="muted-box">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0, marginBottom: '0.6rem' }}>Склонности пары</h3>
            <div className="stack" style={{ gap: '0.45rem' }}>
              {APT_INFO.map(([k, label]) => (
                <div key={k} className="row-between" style={{ gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--bone-soft)' }}>{label}</span>
                  <span className="row" style={{ gap: '0.25rem' }}>
                    {[1, 2, 3].map((i) => (
                      <span key={i} style={{
                        width: 12, height: 12, borderRadius: '50%',
                        border: `1px solid ${i <= cls.apt[k] ? cls.color : 'var(--iron-dim)'}`,
                        background: i <= cls.apt[k] ? cls.color : 'transparent',
                        boxShadow: i <= cls.apt[k] ? `0 0 6px ${cls.color}` : 'none',
                      }} />
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-dim" style={{ fontSize: '0.75rem', margin: '0.7rem 0 0' }}>
              Три чешуйки — класс лучший в этом. Механика роста самого дракона — на странице{' '}
              <Link to="/kompanon">Компаньон</Link>.
            </p>
          </div>
        </div>

        {/* Правая колонка: свод бонусов и дары */}
        <div className="stack">
          <div className="framed" style={{ padding: '1.4rem' }}>
            <div className="row-between" style={{ marginBottom: '0.8rem' }}>
              <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>Свод бонусов дракону</h3>
              <span className="chip chip-ember">уровень {level}</span>
            </div>
            {modKeys.length > 0 ? (
              <div className="grid grid-3" style={{ gap: '0.6rem' }}>
                {modKeys.map((k) => (
                  <div key={k} className="muted-box" style={{ textAlign: 'center', padding: '0.8rem 0.5rem' }}>
                    <Icon name={MOD_INFO[k].icon} size={20} style={{ color: cls.color }} />
                    <div className="big-num" style={{ fontSize: '1.7rem', color: cls.color, margin: '0.3rem 0 0.1rem' }}>
                      {signed(mods[k])}
                    </div>
                    <div className="text-dim" style={{ fontSize: '0.72rem' }}>{MOD_INFO[k].label}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-dim" style={{ margin: 0, fontSize: '0.88rem' }}>
                Числовых бонусов пока нет — первые дары придут на 2-м уровне.
              </p>
            )}
            {next && (
              <p className="text-dim" style={{ margin: '0.9rem 0 0', fontSize: '0.82rem' }}>
                <Icon name="sparkle" size={14} /> Следующий дар на уровне <b className="text-ember">{next.lvl}</b>: {next.name}.
              </p>
            )}
          </div>

          <div className="stack" style={{ gap: '0.5rem' }}>
            {cls.perks.map((p) => {
              const open = p.lvl <= level
              const isNext = next && p.lvl === next.lvl
              return (
                <div
                  key={p.lvl}
                  className="panel"
                  style={{
                    padding: '0.8rem 1rem',
                    opacity: open ? 1 : 0.4,
                    borderLeft: `3px solid ${open ? cls.color : 'var(--iron-dim)'}`,
                    ...(isNext ? { borderColor: 'var(--border-hot)', opacity: 0.75 } : {}),
                  }}
                >
                  <div className="row" style={{ gap: '0.9rem', alignItems: 'baseline', flexWrap: 'nowrap' }}>
                    <span className="mono" style={{ minWidth: 34, textAlign: 'center', fontSize: '1.05rem', color: open ? cls.color : 'var(--bone-faint)' }}>
                      {p.lvl}
                    </span>
                    <div style={{ flex: 1 }}>
                      <b style={{ fontFamily: 'var(--font-title)', color: open ? 'var(--bone)' : 'var(--bone-dim)' }}>
                        {p.name}
                      </b>
                      {isNext && <span className="chip chip-ember" style={{ marginLeft: '0.5rem' }}>следующий</span>}
                      <div style={{ fontSize: '0.85rem', color: 'var(--bone-dim)' }}>{p.text}</div>
                    </div>
                    {!open && <Icon name="lock" size={14} style={{ color: 'var(--bone-faint)' }} />}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="muted-box" style={{ fontSize: '0.82rem' }}>
            <b className="text-ember">Правила стола.</b> Дары действуют на одного связанного дракона (доверие +2 и выше
            или узы). Числовые бонусы разных персонажей на одного дракона не складываются — работает сильнейший.
            Переработки классов под сеттинг — на странице <Link to="/klassy">Классы</Link>.
          </div>
        </div>
      </div>
    </main>
  )
}
