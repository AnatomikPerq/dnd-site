import { useState } from 'react'
import {
  TYPES, TYPE_BY_KEY, effectiveness, effectivenessVs, verdict,
  HYBRIDS, HYBRID_RULES, ISLAND_RULE,
} from '../data/typeChart.js'
import { Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const TABS = [
  { key: 'types', icon: 'crystal', label: 'Энциклопедия' },
  { key: 'chart', icon: 'chart', label: 'Колесо контр' },
  { key: 'duel', icon: 'burst', label: 'Дуэль стихий' },
  { key: 'hybrids', icon: 'gem', label: 'Гибриды' },
]

// Стихии, от которых страдает данная (производная от «бьёт»)
const weakOf = (key) => TYPES.filter((o) => o.strong.includes(key))

const fmtMult = (m) => (m === 0.5 ? '×½' : m === 0.25 ? '×¼' : m === 0 ? '0' : `×${m}`)

export default function Elements() {
  const [tab, setTab] = useState('types')

  return (
    <main className="page">
      <PageCrest
        eyebrow="Компендиум · Затерянные земли"
        sub="Десять стихий — десять пород. Стихия против стихии подчиняется колесу контр: если Огонь жжёт Траву, то Трава глушит Огонь. Своя стихия дракону не вредит вовсе. Считайте множители дыхания — и помните, что за Осколками острова сами принимают цвет своих хозяев."
      >Стихии драконов</PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'types' && <Encyclopedia />}
      {tab === 'chart' && <Chart />}
      {tab === 'duel' && <Duel />}
      {tab === 'hybrids' && <Hybrids />}
    </main>
  )
}

/* ---------- ЭНЦИКЛОПЕДИЯ ---------- */
function Encyclopedia() {
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div className="muted-box" style={{ borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="compass" size={16} /> Стихийные острова.</b>
        <p style={{ margin: '0.4rem 0 0', color: 'var(--bone-dim)' }}>{ISLAND_RULE}</p>
      </div>

      <div className="grid grid-auto">
        {TYPES.map((t) => (
          <div key={t.key} className="card" style={{ borderTop: `3px solid ${t.color}` }}>
            <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <Crystal size={28} color={t.color} pulse={false} />
              <div>
                <h3 style={{ fontFamily: 'var(--font-title)', margin: 0, color: t.color }}>
                  <Icon name={t.icon} size={17} /> {t.name}
                </h3>
                <span className="mono text-dim" style={{ fontSize: '0.75rem' }}>Порода: {t.breed}</span>
              </div>
            </div>

            <p style={{ margin: '0 0 0.7rem', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{t.trait}</p>

            <div className="row" style={{ gap: '0.3rem', marginBottom: '0.3rem' }}>
              <span className="mono text-dim" style={{ fontSize: '0.7rem', minWidth: 76 }}>БЬЁТ ×2</span>
              {t.strong.map((k) => (
                <span key={k} className="chip" style={{ color: TYPE_BY_KEY[k].color, borderColor: 'var(--iron-dim)' }}>
                  <Icon name={TYPE_BY_KEY[k].icon} size={12} /> {TYPE_BY_KEY[k].name.split(' ')[0]}
                </span>
              ))}
            </div>
            <div className="row" style={{ gap: '0.3rem', marginBottom: '0.7rem' }}>
              <span className="mono text-dim" style={{ fontSize: '0.7rem', minWidth: 76 }}>СТРАДАЕТ</span>
              {weakOf(t.key).map((o) => (
                <span key={o.key} className="chip" style={{ color: o.color, borderColor: 'var(--iron-dim)' }}>
                  <Icon name={o.icon} size={12} /> {o.name.split(' ')[0]}
                </span>
              ))}
            </div>

            <p style={{ margin: 0, fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--bone-faint)' }}>
              <b style={{ color: t.color }}>Остров:</b> {t.island}
            </p>
          </div>
        ))}

        <div className="card" style={{ borderTop: '3px solid var(--gold)' }}>
          <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <Crystal size={28} color="var(--gold)" pulse={false} />
            <div>
              <h3 style={{ fontFamily: 'var(--font-title)', margin: 0, color: 'var(--gold)' }}>
                <Icon name="orb" size={17} /> Эфир
              </h3>
              <span className="mono text-dim" style={{ fontSize: '0.75rem' }}>Вне колеса</span>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>
            Не порода, а чистая нота Хроннира: эфирные кристаллы находят у Первородных и в реликвиях богов.
            Эфир никого не контрит, и его не контрит никто — всегда ×1. Потому и стоит вдвое дороже: он подходит подо всё.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------- МАТРИЦА КОНТР ---------- */
function Chart() {
  const cell = (m) => {
    if (m === 2) return { style: { background: 'rgba(255,106,44,0.20)', color: 'var(--ember-hot)' }, label: '×2' }
    if (m === 0.5) return { style: { background: 'rgba(77,182,232,0.10)', color: 'var(--storm-hot)' }, label: '½' }
    if (m === 0) return { style: { background: 'rgba(0,0,0,0.5)', color: 'var(--bone-faint)' }, label: '0' }
    return { style: { color: 'var(--bone-faint)' }, label: '—' }
  }

  return (
    <div className="stack">
      <div className="row" style={{ gap: '0.6rem' }}>
        <span className="chip" style={{ background: 'rgba(255,106,44,0.2)', color: 'var(--ember-hot)', borderColor: 'var(--border-hot)' }}>×2 — контрит</span>
        <span className="chip" style={{ background: 'rgba(77,182,232,0.1)', color: 'var(--storm-hot)' }}>½ — в полсилы</span>
        <span className="chip">— ровный бой</span>
        <span className="chip" style={{ background: 'rgba(0,0,0,0.5)' }}>0 — своя стихия, иммунитет</span>
      </div>

      <div className="tbl-wrap">
        <table className="tbl" style={{ textAlign: 'center' }}>
          <thead>
            <tr>
              <th style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>АТАКА ↓ ЗАЩИТА →</th>
              {TYPES.map((d) => (
                <th key={d.key} style={{ textAlign: 'center', color: d.color }}>
                  <Icon name={d.icon} size={16} title={d.name} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TYPES.map((a) => (
              <tr key={a.key}>
                <td style={{ whiteSpace: 'nowrap', color: a.color, textAlign: 'left' }}>
                  <Icon name={a.icon} size={14} /> <b>{a.name.split(' ')[0]}</b>
                </td>
                {TYPES.map((d) => {
                  const m = effectiveness(a.key, d.key)
                  const c = cell(m)
                  return (
                    <td key={d.key} className="mono" style={{ ...c.style, textAlign: 'center' }} title={`${a.name} → ${d.name}: ${fmtMult(m)}`}>
                      {c.label}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="muted-box" style={{ fontSize: '0.85rem' }}>
        <b className="text-ember">Как читать:</b> строка — стихия дыхания, столбец — стихия цели.
        Пары <b className="text-gold">Свет ↔ Пепел</b> и <b className="text-gold">Свет ↔ Яд</b> контрят друг друга взаимно:
        кто ударил первым, тот и прав. Урон оружия и когтей колесу не подчиняется — только стихийный.
      </div>
    </div>
  )
}

/* ---------- ДУЭЛЬ ---------- */
function ElementSelect({ value, onChange, exclude }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {TYPES.filter((t) => t.key !== exclude).map((t) => (
        <option key={t.key} value={t.key}>{t.name} ({t.breed})</option>
      ))}
    </select>
  )
}

function SidePicker({ title, icon, a, b, hybrid, setA, setB, setHybrid, color }) {
  return (
    <div className="card stack" style={{ borderTop: `3px solid ${color}` }}>
      <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}><Icon name={icon} size={18} /> {title}</h3>
      <div className="field">
        <label>Стихия</label>
        <ElementSelect value={a} onChange={setA} />
      </div>
      <label className="row" style={{ gap: '0.6rem', cursor: 'pointer' }}>
        <input type="checkbox" style={{ width: 'auto' }} checked={hybrid} onChange={(e) => setHybrid(e.target.checked)} />
        <span>Гибрид (вторая стихия)</span>
      </label>
      {hybrid && (
        <div className="field">
          <label>Вторая стихия</label>
          <ElementSelect value={b} onChange={setB} exclude={a} />
        </div>
      )}
    </div>
  )
}

function Duel() {
  const [attA, setAttA] = useState('fire')
  const [attB, setAttB] = useState('stone')
  const [attHybrid, setAttHybrid] = useState(false)
  const [defA, setDefA] = useState('grass')
  const [defB, setDefB] = useState('water')
  const [defHybrid, setDefHybrid] = useState(false)

  const defKeys = [...new Set(defHybrid ? [defA, defB] : [defA])]
  const breaths = [...new Set(attHybrid ? [attA, attB] : [attA])]
  const rows = breaths.map((k) => ({ key: k, mult: effectivenessVs(k, defKeys) }))
  const best = rows.reduce((m, r) => (r.mult > m.mult ? r : m), rows[0])
  const v = verdict(best.mult)

  const swap = () => {
    const [a1, a2, ah] = [attA, attB, attHybrid]
    setAttA(defA); setAttB(defB); setAttHybrid(defHybrid)
    setDefA(a1); setDefB(a2); setDefHybrid(ah)
  }

  return (
    <div className="grid grid-sidebar">
      <div className="stack">
        <SidePicker title="Дыхание атакующего" icon="flame" color="var(--ember)"
          a={attA} b={attB} hybrid={attHybrid} setA={setAttA} setB={setAttB} setHybrid={setAttHybrid} />
        <SidePicker title="Стихия цели" icon="shield" color="var(--storm)"
          a={defA} b={defB} hybrid={defHybrid} setA={setDefA} setB={setDefB} setHybrid={setDefHybrid} />
        <button className="btn" onClick={swap}><Icon name="refresh" size={16} /> Поменять местами</button>
      </div>

      <div className="stack">
        <div className="framed" style={{ padding: '2rem', textAlign: 'center' }}>
          <div className="row" style={{ justifyContent: 'center', gap: '2rem' }}>
            {breaths.map((k) => <Crystal key={k} size={44} color={TYPE_BY_KEY[k].color} />)}
            <Icon name="burst" size={30} style={{ color: 'var(--bone-faint)', alignSelf: 'center' }} />
            {defKeys.map((k) => <Crystal key={k} size={44} color={TYPE_BY_KEY[k].color} pulse={false} />)}
          </div>
          <div className="big-num" style={{ fontSize: '3.2rem', margin: '1.2rem 0 0.2rem', color: v.color }}>
            {fmtMult(best.mult)}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: v.color }}>{v.label}</div>
          <p style={{ margin: '0.5rem auto 0', maxWidth: 420, color: 'var(--bone-dim)', fontSize: '0.9rem' }}>{v.desc}</p>
          {attHybrid && rows.length > 1 && (
            <p className="mono text-dim" style={{ margin: '0.8rem 0 0', fontSize: '0.78rem' }}>
              Гибрид выбирает выдох: лучший из двух показан крупно.
            </p>
          )}
        </div>

        <div className="muted-box">
          <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Разбор</h3>
          <div className="stack" style={{ gap: '0.4rem' }}>
            {rows.map((r) => (
              <div key={r.key}>
                <div className="row-between mono" style={{ fontSize: '0.85rem', borderBottom: '1px dashed var(--iron-dim)', paddingBottom: '0.3rem' }}>
                  <span style={{ color: TYPE_BY_KEY[r.key].color }}>
                    <Icon name={TYPE_BY_KEY[r.key].icon} size={14} /> Выдох: {TYPE_BY_KEY[r.key].name}
                  </span>
                  <b style={{ color: verdict(r.mult).color }}>{fmtMult(r.mult)}</b>
                </div>
                {defKeys.map((d) => (
                  <div key={d} className="row-between text-dim" style={{ fontSize: '0.8rem', padding: '0.15rem 0 0.15rem 1rem' }}>
                    <span>{TYPE_BY_KEY[r.key].name.split(' ')[0]} → {TYPE_BY_KEY[d].name.split(' ')[0]}</span>
                    <span className="mono">{fmtMult(effectiveness(r.key, d))}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="text-dim" style={{ fontSize: '0.8rem', margin: '0.8rem 0 0' }}>
            Множители гибрида-защитника перемножаются: ×2 и ×2 дают ×4, ×2 и ×½ гасятся в ×1.
            Иммунитет (0) перевешивает всё.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------- ГИБРИДЫ ---------- */
function Hybrids() {
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div className="grid grid-2">
        {HYBRID_RULES.map(([t, d]) => (
          <div key={t} className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0, marginBottom: '0.3rem' }}>{t}</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{d}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-display)' }}>Известные линии гибридов</h3>
        <p className="text-dim" style={{ marginTop: '-0.5rem' }}>
          Один на тысячу кладок. Любая пара стихий возможна — эти шесть попали в саги.
        </p>
        <div className="grid grid-auto">
          {HYBRIDS.map((h) => {
            const [a, b] = h.keys.map((k) => TYPE_BY_KEY[k])
            const vulns = TYPES.filter((t) => effectivenessVs(t.key, h.keys) >= 2)
            const resists = TYPES.filter((t) => {
              const m = effectivenessVs(t.key, h.keys)
              return m > 0 && m <= 0.5
            })
            return (
              <div key={h.name} className="card" style={{ borderTop: `3px solid ${a.color}`, borderBottom: `3px solid ${b.color}` }}>
                <div className="row" style={{ gap: '0.6rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <Crystal size={24} color={a.color} pulse={false} />
                  <Crystal size={24} color={b.color} pulse={false} />
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>{h.name}</h3>
                    <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>
                      <span style={{ color: a.color }}>{a.name.split(' ')[0]}</span> + <span style={{ color: b.color }}>{b.name.split(' ')[0]}</span>
                    </span>
                  </div>
                </div>
                <p style={{ margin: '0 0 0.7rem', fontSize: '0.86rem', color: 'var(--bone-dim)' }}>{h.look}</p>
                {vulns.length > 0 && (
                  <div className="row" style={{ gap: '0.3rem', marginBottom: '0.3rem' }}>
                    <span className="mono text-dim" style={{ fontSize: '0.68rem', minWidth: 70 }}>УЯЗВИМ К</span>
                    {vulns.map((t) => (
                      <span key={t.key} className="chip" style={{ color: t.color }}>
                        {t.name.split(' ')[0]} {fmtMult(effectivenessVs(t.key, h.keys))}
                      </span>
                    ))}
                  </div>
                )}
                {resists.length > 0 && (
                  <div className="row" style={{ gap: '0.3rem' }}>
                    <span className="mono text-dim" style={{ fontSize: '0.68rem', minWidth: 70 }}>ГАСИТ</span>
                    {resists.map((t) => (
                      <span key={t.key} className="chip" style={{ color: t.color }}>
                        {t.name.split(' ')[0]} {fmtMult(effectivenessVs(t.key, h.keys))}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
