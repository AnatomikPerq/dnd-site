import { useState } from 'react'
import { usePersist, uid } from '../lib/storage.js'
import { TRUST_SCALE, TRUST_ACTIONS, TAMING_CHECKS, BREEDS } from '../data/dragons.js'
import { rollDie } from '../lib/dice.js'
import { Toast } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { WingDivider, PageCrest } from '../components/Ornaments.jsx'

const clampTrust = (v) => Math.max(-3, Math.min(3, v))
const stageFor = (v) => TRUST_SCALE.find((s) => s.val === Math.round(clampTrust(v))) || TRUST_SCALE[3]

export default function TrustTracker() {
  const [dragons, setDragons] = usePersist('trust-dragons', [])
  const [name, setName] = useState('')
  const [breed, setBreed] = useState('Штормовые')
  const [rank, setRank] = useState('III')
  const [toast, setToast] = useState('')
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2000) }

  const addDragon = () => {
    if (!name.trim()) { flash('Дайте дракону имя'); return }
    setDragons((d) => [{
      id: uid(), name: name.trim(), breed, rank, trust: -1, hatred: 0, log: [],
    }, ...d])
    setName('')
    flash(`${name} добавлен(а) на шкалу`)
  }

  const update = (id, fn) => setDragons((d) => d.map((x) => (x.id === id ? fn(x) : x)))
  const remove = (id) => setDragons((d) => d.filter((x) => x.id !== id))

  const applyDelta = (dragon, delta, label) => {
    update(dragon.id, (x) => ({
      ...x,
      trust: clampTrust(x.trust + delta),
      log: [{ delta, label, ts: Date.now() }, ...x.log].slice(0, 20),
    }))
  }

  return (
    <main className="page">
      <PageCrest
        eyebrow="Верстак · Трекер"
        sub="У каждого дракона позиция от −3 (Ненависть) до +3 (Узы). Доверие зарабатывается поступками, а не броском. Ведите драконов партии — данные сохраняются в браузере."
      >Шкала Доверия</PageCrest>

      {/* Добавление */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="row" style={{ alignItems: 'flex-end' }}>
          <div className="field" style={{ flex: 2, minWidth: 180 }}>
            <label>Имя дракона</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Напр. Синевея" onKeyDown={(e) => e.key === 'Enter' && addDragon()} />
          </div>
          <div className="field" style={{ flex: 1, minWidth: 140 }}>
            <label>Порода</label>
            <select value={breed} onChange={(e) => setBreed(e.target.value)}>
              {BREEDS.map((b) => <option key={b.name} value={b.name}>{b.name} · {b.element}</option>)}
            </select>
          </div>
          <div className="field" style={{ minWidth: 90 }}>
            <label>Ранг</label>
            <select value={rank} onChange={(e) => setRank(e.target.value)}>
              {['I', 'II', 'III', 'IV', 'V', 'VI'].map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" onClick={addDragon}>Добавить дракона</button>
        </div>
      </div>

      {dragons.length === 0 && (
        <div className="muted-box" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <Icon name="egg" size={44} style={{ opacity: 0.5 }} />
          <p className="text-dim">Пока ни одного дракона. Добавьте того, кого партия встретила — например, <b>Синевею</b> из Сессии 1 (Штормовая, ранг III, старт −1).</p>
        </div>
      )}

      <div className="stack" style={{ gap: '1.5rem' }}>
        {dragons.map((d) => (
          <DragonCard key={d.id} d={d} onDelta={applyDelta} onUpdate={update} onRemove={remove} flash={flash} />
        ))}
      </div>

      {/* Справка */}
      <div className="wing-sep"><WingDivider width={400} opacity={0.5} /></div>
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Шкала стадий</h3>
          <div className="stack" style={{ gap: '0.4rem' }}>
            {TRUST_SCALE.map((s) => (
              <div key={s.val} className="row" style={{ gap: '0.8rem', padding: '0.5rem 0.7rem', background: 'var(--ash-900)', borderRadius: 'var(--radius)', border: '1px solid var(--iron-dim)' }}>
                <b className="mono" style={{ color: s.color, width: 32, textAlign: 'center' }}>{s.val > 0 ? `+${s.val}` : s.val}</b>
                <div>
                  <b style={{ color: s.color }}>{s.stage}</b>
                  <div className="text-dim" style={{ fontSize: '0.82rem' }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Проверки по рангам</h3>
          <div className="stack" style={{ gap: '0.5rem' }}>
            {TAMING_CHECKS.map((t) => (
              <div key={t.rank} className="muted-box">
                <b className="text-ember">{t.rank}</b>
                <div className="text-dim" style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>{t.check}</div>
              </div>
            ))}
          </div>
          <div className="muted-box" style={{ marginTop: '1rem', borderColor: 'var(--border-hot)' }}>
            <b className="text-ember"><Icon name="hand" size={16} /> Протянутая рука.</b>
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>
              Раз в сцену: откажись от действия и защиты, отведи взгляд, протяни ладонь.
              Стадия −1 и выше — дракон касается морды: <b>+1 без броска</b>. −2 и ниже — моральный d20:
              8+ уходит, 7− свободная атака. Кнопка «Протянутая рука» на карте дракона сделает бросок.
            </p>
          </div>
        </div>
      </div>

      <Toast msg={toast} />
    </main>
  )
}

function DragonCard({ d, onDelta, onUpdate, onRemove, flash }) {
  const [customLabel, setCustomLabel] = useState('')
  const [customDelta, setCustomDelta] = useState(1)
  const stage = stageFor(d.trust)
  const breed = BREEDS.find((b) => b.name === d.breed)
  const pct = ((clampTrust(d.trust) + 3) / 6) * 100

  const offeredHand = () => {
    if (d.trust >= -1) {
      onDelta(d, 1, 'Протянутая рука — коснулся морды')
      flash('Дракон коснулся ладони: +1')
    } else {
      const r = rollDie(20)
      if (r >= 8) {
        flash(`Моральный d20: ${r} — дракон отвернулся и ушёл`)
        onUpdate(d.id, (x) => ({ ...x, log: [{ delta: 0, label: `Протянутая рука (d20=${r}): отвернулся`, ts: Date.now() }, ...x.log].slice(0, 20) }))
      } else {
        flash(`Моральный d20: ${r} — СВОБОДНАЯ АТАКА по персонажу!`)
        onUpdate(d.id, (x) => ({ ...x, log: [{ delta: 0, label: `Протянутая рука (d20=${r}): атака!`, ts: Date.now() }, ...x.log].slice(0, 20) }))
      }
    }
  }

  return (
    <div className="panel" style={{ padding: '1.5rem', borderColor: stage.color + '55' }}>
      <div className="row-between" style={{ marginBottom: '1rem' }}>
        <div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: stage.color }}>{d.name}</h3>
          <div className="row" style={{ gap: '0.5rem', marginTop: '0.3rem' }}>
            <span className={`chip ${breed?.css ? '' : ''}`} style={{ color: breed ? undefined : undefined }}>{d.breed}</span>
            <span className="chip chip-ember">Ранг {d.rank}</span>
            {d.hatred > 0 && <span className="chip chip-necro">Ненависть {d.hatred}/10</span>}
          </div>
        </div>
        <button className="btn btn-sm btn-ghost" onClick={() => onRemove(d.id)}><Icon name="close" size={14} /> Убрать</button>
      </div>

      {/* Индикатор шкалы */}
      <div style={{ position: 'relative', height: 46, background: 'linear-gradient(90deg, var(--blood), var(--ember), var(--bone), var(--storm-hot), var(--gold-hot))', borderRadius: 'var(--radius)', opacity: 0.85, marginBottom: '0.4rem' }}>
        <div style={{
          position: 'absolute', top: -6, bottom: -6, left: `calc(${pct}% - 3px)`, width: 6,
          background: '#fff', borderRadius: 3, boxShadow: '0 0 10px #fff, 0 0 4px #000',
        }} />
      </div>
      <div className="row-between" style={{ marginBottom: '1rem' }}>
        <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>−3 Ненависть</span>
        <div style={{ textAlign: 'center' }}>
          <span className="mono" style={{ fontSize: '1.6rem', color: stage.color }}>{d.trust > 0 ? `+${d.trust}` : d.trust}</span>
          <div style={{ fontFamily: 'var(--font-title)', color: stage.color }}>{stage.stage}</div>
        </div>
        <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>+3 Узы</span>
      </div>
      <p className="text-dim" style={{ fontSize: '0.85rem', textAlign: 'center', marginTop: '-0.5rem' }}>{stage.desc}</p>

      {/* Быстрые действия */}
      <div className="row" style={{ gap: '0.4rem', margin: '1rem 0' }}>
        <button className="btn btn-sm" onClick={() => onDelta(d, 1, 'Ручной сдвиг +1')}>+1 ступень</button>
        <button className="btn btn-sm" onClick={() => onDelta(d, 0.5, 'Ручной сдвиг +½')}>+½</button>
        <button className="btn btn-sm" onClick={() => onDelta(d, -1, 'Ручной сдвиг −1')}>−1 ступень</button>
        <button className="btn btn-sm btn-primary" onClick={offeredHand}><Icon name="hand" size={16} /> Протянутая рука</button>
      </div>

      {/* Готовые поступки */}
      <details>
        <summary style={{ cursor: 'pointer', fontFamily: 'var(--font-title)', color: 'var(--bone-soft)', marginBottom: '0.6rem' }}>Поступки-сдвиги ▾</summary>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.4rem' }}>
          {TRUST_ACTIONS.map((a, i) => (
            <button key={i} className="btn btn-sm btn-ghost" style={{ justifyContent: 'space-between', textAlign: 'left', textTransform: 'none', fontFamily: 'var(--font-body)' }}
              onClick={() => onDelta(d, a.delta, a.label)} title={a.note || ''}>
              <span style={{ fontSize: '0.82rem' }}>{a.label}</span>
              <b className="mono" style={{ color: a.delta > 0 ? 'var(--storm-hot)' : 'var(--blood)' }}>{a.delta > 0 ? `+${a.delta}` : a.delta}</b>
            </button>
          ))}
        </div>
        <div className="row" style={{ marginTop: '0.8rem', gap: '0.4rem', alignItems: 'flex-end' }}>
          <div className="field" style={{ flex: 2 }}>
            <label style={{ fontSize: '0.78rem' }}>Свой поступок</label>
            <input value={customLabel} onChange={(e) => setCustomLabel(e.target.value)} placeholder="Что произошло?" />
          </div>
          <div className="field" style={{ width: 90 }}>
            <label style={{ fontSize: '0.78rem' }}>Сдвиг</label>
            <input type="number" step="0.5" value={customDelta} onChange={(e) => setCustomDelta(+e.target.value)} />
          </div>
          <button className="btn btn-sm" onClick={() => { if (customLabel.trim()) { onDelta(d, customDelta, customLabel.trim()); setCustomLabel('') } }}>Записать</button>
        </div>
      </details>

      {/* Счётчик ненависти (для сломленных) */}
      {d.rank !== 'IV' && d.rank !== 'V' && d.rank !== 'VI' && (
        <div className="row" style={{ gap: '0.5rem', marginTop: '1rem', fontSize: '0.85rem' }}>
          <span className="text-dim">Счётчик Ненависти (узда):</span>
          <div className="stepper" style={{ transform: 'scale(0.85)', transformOrigin: 'left' }}>
            <button onClick={() => onUpdate(d.id, (x) => ({ ...x, hatred: Math.max(0, x.hatred - 1) }))}>−</button>
            <span className="val" style={{ color: d.hatred >= 10 ? 'var(--blood)' : undefined }}>{d.hatred}</span>
            <button onClick={() => onUpdate(d.id, (x) => ({ ...x, hatred: Math.min(10, x.hatred + 1) }))}>+</button>
          </div>
          {d.hatred >= 10 && <span className="text-ember" style={{ fontSize: '0.8rem' }}><Icon name="warning" size={14} /> При снятии узды нападёт насмерть</span>}
        </div>
      )}

      {/* Журнал */}
      {d.log.length > 0 && (
        <details style={{ marginTop: '1rem' }}>
          <summary style={{ cursor: 'pointer', fontFamily: 'var(--font-title)', color: 'var(--bone-dim)' }}>Журнал ({d.log.length}) ▾</summary>
          <div className="stack" style={{ gap: '0.2rem', marginTop: '0.5rem' }}>
            {d.log.map((l, i) => (
              <div key={i} className="row-between" style={{ fontSize: '0.82rem', padding: '0.25rem 0', borderBottom: '1px dashed var(--iron-dim)' }}>
                <span className="text-dim">{l.label}</span>
                {l.delta !== 0 && <b className="mono" style={{ color: l.delta > 0 ? 'var(--storm-hot)' : 'var(--blood)' }}>{l.delta > 0 ? `+${l.delta}` : l.delta}</b>}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
