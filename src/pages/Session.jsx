import { useState } from 'react'
import { SESSION_META, SCENES, PROLOGUES, NPCS, SAFETY, TONE_TIPS } from '../data/session1.js'
import { usePersist } from '../lib/storage.js'
import { Spoiler } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { DragonCrest, WingDivider } from '../components/Ornaments.jsx'

const TABS = [
  { key: 'run', icon: 'clapper', label: 'Прогон сцен' },
  { key: 'prologues', icon: 'masks', label: 'Прологи' },
  { key: 'npcs', icon: 'person', label: 'НИП' },
  { key: 'tools', icon: 'tools', label: 'Тон и страховка' },
]

export default function Session() {
  const [tab, setTab] = useState('run')
  return (
    <main className="page">
      <div className="page-head">
        <div style={{ display: "flex", justifyContent: "center" }}><DragonCrest size={70} /></div>
        <span className="eyebrow">Модуль</span>
        <h1>Сессия 1: «{SESSION_META.title}»</h1>
        <p className="lede">
          {SESSION_META.players} · {SESSION_META.duration} · {SESSION_META.ending}. Игроки должны
          уехать со стола со сжатыми кулаками.
        </p>
        <div className="row" style={{ gap: '0.5rem', marginTop: '0.8rem' }}>
          {SESSION_META.goals.map((g, i) => <span key={i} className="chip">{g}</span>)}
        </div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}><Icon name={t.icon} size={16} /> {t.label}</button>
        ))}
      </div>

      {tab === 'run' && <SceneRunner />}
      {tab === 'prologues' && <Prologues />}
      {tab === 'npcs' && <NpcList />}
      {tab === 'tools' && <ToneTools />}
    </main>
  )
}

/* ---------- ПРОГОН СЦЕН ---------- */
function SceneRunner() {
  const [done, setDone] = usePersist('session1-done', {})
  const [active, setActive] = useState(1)
  const scene = SCENES.find((s) => s.n === active)
  const doneCount = Object.values(done).filter(Boolean).length

  return (
    <div className="grid grid-sidebar">
      {/* Навигация по сценам */}
      <div className="stack" style={{ gap: '0.4rem' }}>
        <div className="row-between" style={{ marginBottom: '0.4rem' }}>
          <span className="mono text-dim" style={{ fontSize: '0.78rem' }}>ПРОГРЕСС {doneCount}/{SCENES.length}</span>
          {doneCount > 0 && <button className="btn btn-sm btn-ghost" onClick={() => setDone({})}>сброс</button>}
        </div>
        {SCENES.map((s) => (
          <button key={s.n}
            className="btn btn-ghost"
            style={{
              justifyContent: 'flex-start', textTransform: 'none', fontFamily: 'var(--font-body)',
              borderColor: active === s.n ? 'var(--ember)' : 'var(--iron-dim)',
              color: active === s.n ? 'var(--ember-hot)' : done[s.n] ? 'var(--bone-faint)' : 'var(--bone-soft)',
              opacity: done[s.n] && active !== s.n ? 0.6 : 1,
            }}
            onClick={() => setActive(s.n)}>
            <span className="mono" style={{ marginRight: '0.5rem' }}>{done[s.n] ? '✓' : s.n}</span>
            <span style={{ fontSize: '0.86rem', textAlign: 'left' }}>{s.title}</span>
          </button>
        ))}
      </div>

      {/* Активная сцена */}
      <div className="panel" style={{ padding: '1.8rem' }}>
        <div className="row-between" style={{ marginBottom: '0.4rem' }}>
          <div>
            <div className="mono text-ember" style={{ fontSize: '0.78rem', letterSpacing: '0.15em' }}>СЦЕНА {scene.n}</div>
            <h2 style={{ fontFamily: 'var(--font-display)', margin: '0.2rem 0' }}>{scene.title}</h2>
            <div className="chip chip-storm">{scene.place}</div>
          </div>
          <label className="row" style={{ gap: '0.5rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={!!done[scene.n]} onChange={() => setDone({ ...done, [scene.n]: !done[scene.n] })} />
            <span style={{ fontSize: '0.85rem' }}>сыграно</span>
          </label>
        </div>

        <div className="stack" style={{ gap: '0.6rem', marginTop: '1.2rem' }}>
          {scene.beats.map((b, i) => (
            <div key={i} className="row" style={{ gap: '0.7rem', alignItems: 'flex-start' }}>
              <Icon name="crystal" size={14} className="text-ember" style={{ marginTop: '0.3rem' }} />
              <p style={{ margin: 0, color: 'var(--bone-soft)' }}>{b}</p>
            </div>
          ))}
        </div>

        <div className="muted-box" style={{ marginTop: '1.4rem', borderColor: 'var(--border-hot)' }}>
          <b className="text-ember"><Icon name="lantern" size={17} /> Мастеру:</b> <span className="text-dim">{scene.tip}</span>
        </div>

        <div className="row-between" style={{ marginTop: '1.4rem' }}>
          <button className="btn btn-sm" disabled={active === 1} onClick={() => setActive((a) => Math.max(1, a - 1))}>◂ Пред.</button>
          <button className="btn btn-sm btn-primary" disabled={active === SCENES.length} onClick={() => { setDone({ ...done, [active]: true }); setActive((a) => Math.min(SCENES.length, a + 1)) }}>
            Сыграно, дальше ▸
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- ПРОЛОГИ ---------- */
function Prologues() {
  return (
    <>
      <p className="text-dim" style={{ maxWidth: 720 }}>
        Проведите тет-а-тет до сессии, 5 минут на игрока: «Три дня назад ты кое-что украл. Вот как это было…»
        Игрок знает только своё. Это даёт причину облавы, взаимные подозрения и личные арки на кампанию.
      </p>
      <div className="grid grid-2">
        {PROLOGUES.map((p) => (
          <div key={p.n} className="card">
            <div className="row" style={{ gap: '0.6rem', alignItems: 'baseline' }}>
              <span className="mono text-ember" style={{ fontSize: '1.4rem' }}>{p.n}</span>
              <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>«{p.name}»</h3>
            </div>
            <p style={{ margin: '0.6rem 0', color: 'var(--bone-soft)', fontSize: '0.92rem' }}>{p.hook}</p>
            <Spoiler title={`Секрет «${p.name}»`}>
              <p style={{ margin: '0.8rem 0 0', fontSize: '0.9rem' }}>{p.secret}</p>
            </Spoiler>
          </div>
        ))}
      </div>
    </>
  )
}

/* ---------- НИП ---------- */
function NpcList() {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead><tr><th>Персонаж</th><th>Роль</th><th>Основа (MM)</th><th>Заметка</th></tr></thead>
        <tbody>
          {NPCS.map((n) => (
            <tr key={n.name}>
              <td><b className="text-ember">{n.name}</b></td>
              <td>{n.role}</td>
              <td className="mono text-dim">{n.base}</td>
              <td className="text-dim" style={{ fontSize: '0.86rem' }}>{n.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ---------- ТОН И СТРАХОВКА ---------- */
function ToneTools() {
  return (
    <div className="grid grid-2" style={{ alignItems: 'start' }}>
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)' }}>Пять советов по тону</h3>
        <div className="stack" style={{ gap: '0.6rem' }}>
          {TONE_TIPS.map(([t, d], i) => (
            <div key={i} className="card">
              <b className="text-ember" style={{ fontFamily: 'var(--font-title)' }}>{i + 1}. {t}</b>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)' }}>Если игроки… (страховочные тросы)</h3>
        <div className="stack" style={{ gap: '0.6rem' }}>
          {SAFETY.map(([q, a], i) => (
            <div key={i} className="muted-box">
              <b className="text-storm">{q}</b>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
