import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  INK, CAST_STEPS, FIGURES, FIGURE_BY_KEY, MODES, UPGRADES, MISDRAW,
  SKIN_SEAL_RULE, SKIN_SEALS, SWALLOW_RULE, SWALLOW, CIRCLE_RULES, circlePlan, ROMAN,
} from '../data/circles.js'
import { ELEMENTS, CUTS } from '../data/crystals.js'
import MagicCircle from '../components/MagicCircle.jsx'
import { Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest, Ornate } from '../components/Ornaments.jsx'
import { rollDie } from '../lib/dice.js'

const TABS = [
  { key: 'stol', icon: 'compassTool', label: 'Чертёжный стол' },
  { key: 'kak', icon: 'scroll', label: 'Как это работает' },
  { key: 'figury', icon: 'gem', label: 'Девять фигур' },
  { key: 'kogti', icon: 'claw', label: 'Печати на коже' },
  { key: 'glotat', icon: 'flame', label: 'Глотать камни' },
  { key: 'brak', icon: 'warning', label: 'Кривой круг' },
]

export default function Circles() {
  const [tab, setTab] = useState('stol')

  return (
    <main className="page">
      <PageCrest
        eyebrow="Часть IV-Б · чернила и фигуры"
        sub="Кристалл не дробят в пыль — из него тянут чернила. Ими рисуют фигуру: фигура задаёт форму силы, огранка — школу, стихия — стихию. Огранённый камень кладут в середину круга, и это настройка: круг без камня — просто рисунок, камень без круга — просто очень дорогая граната."
      >Магические круги</PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'stol' && <Workbench />}
      {tab === 'kak' && <HowItWorks />}
      {tab === 'figury' && <FigureBook />}
      {tab === 'kogti' && <SkinSeals />}
      {tab === 'glotat' && <Swallow />}
      {tab === 'brak' && <Misdraw />}
    </main>
  )
}

/* ================= ЧЕРТЁЖНЫЙ СТОЛ ================= */
function Workbench() {
  const [figureKey, setFigureKey] = useState('venec')
  const [elementKey, setElementKey] = useState('fire')
  const [rank, setRank] = useState(3)
  const [mode, setMode] = useState('seal')
  const [ups, setUps] = useState([])
  const [cracked, setCracked] = useState(false)
  const [cutKey, setCutKey] = useState('raw')
  const [autoCut, setAutoCut] = useState(true)
  const [fire, setFire] = useState(null)
  const [drawKey, setDrawKey] = useState(0)

  const fig = FIGURE_BY_KEY[figureKey]
  const el = ELEMENTS.find((e) => e.key === elementKey)
  const effCut = autoCut ? fig.cut : cutKey

  const plan = useMemo(
    () => circlePlan({ rank, elementKey, cutKey: effCut, figureKey, mode, upgrades: ups, cracked }),
    [rank, elementKey, effCut, figureKey, mode, ups, cracked],
  )

  const redraw = (fn) => (...a) => { fn(...a); setDrawKey((k) => k + 1); setFire(null) }
  const toggleUp = redraw((key) => setUps((u) => (u.includes(key) ? u.filter((x) => x !== key) : [...u, key])))

  const launch = () => {
    const d20 = cracked ? rollDie(20) : null
    const misfire = d20 !== null && d20 <= 4
    const arc = mode === 'circle' ? rollDie(20) : null
    const bent = arc !== null && plan.dc && arc + 6 < plan.dc
    setFire({ d20, misfire, arc, bent, d6: misfire || bent ? rollDie(6) : null })
    setDrawKey((k) => k + 1)
  }

  return (
    <div className="grid grid-bench" style={{ gap: '1.2rem' }}>
      {/* --- ЛЕВО: камень --- */}
      <div className="stack" style={{ gap: '1rem' }}>
        <div className="card stack" style={{ gap: '0.8rem' }}>
          <div className="eyebrow" style={{ margin: 0 }}>Камень</div>

          <div className="field">
            <label>Ранг · ячейка {ROMAN[rank]}</label>
            <input type="range" min="1" max="6" value={rank} onChange={redraw((e) => setRank(+e.target.value))} />
            <div className="row-between" style={{ fontSize: '0.74rem' }}>
              <span className="mono text-dim">I</span>
              <span className="mono text-ember">{ROMAN[rank]} — {plan.price.each.toLocaleString('ru')} ск.</span>
              <span className="mono text-dim">VI</span>
            </div>
          </div>

          <div className="field">
            <label>Стихия чернил</label>
            <div className="stack" style={{ gap: '0.25rem', maxHeight: 268, overflowY: 'auto', paddingRight: 2 }}>
              {ELEMENTS.map((e) => (
                <button
                  key={e.key}
                  className={`pick ${elementKey === e.key ? 'active' : ''}`}
                  style={{ '--pick-color': e.color }}
                  onClick={redraw(() => setElementKey(e.key))}
                >
                  <Crystal size={14} color={e.color} pulse={false} />
                  <span>
                    {e.name}
                    <span className="pick-sub">{e.breed}{e.mult !== 1 ? ` · ×${e.mult}` : ''}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <label className="row" style={{ gap: '0.5rem', cursor: 'pointer', fontSize: '0.84rem' }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={cracked} onChange={redraw((e) => setCracked(e.target.checked))} />
            <span>Камень треснувший (вдвое дешевле)</span>
          </label>
        </div>

        <div className="card stack" style={{ gap: '0.6rem' }}>
          <div className="row-between">
            <div className="eyebrow" style={{ margin: 0 }}>Огранка</div>
            <label className="row" style={{ gap: '0.4rem', cursor: 'pointer', fontSize: '0.74rem' }}>
              <input type="checkbox" style={{ width: 'auto' }} checked={autoCut} onChange={(e) => setAutoCut(e.target.checked)} />
              <span className="text-dim">по фигуре</span>
            </label>
          </div>
          <select value={effCut} disabled={autoCut} onChange={redraw((e) => setCutKey(e.target.value))}>
            {CUTS.map((c) => <option key={c.key} value={c.key}>{c.name} — {c.school}</option>)}
          </select>
          <p className="text-dim" style={{ margin: 0, fontSize: '0.78rem' }}>{plan.cut.img}</p>
        </div>
      </div>

      {/* --- ЦЕНТР: круг --- */}
      <div className="stack" style={{ gap: '1rem' }}>
        <div className="circle-stage">
          <span className="stage-label">
            {plan.mode.name} · {fig.name} · ранг {ROMAN[rank]}
          </span>
          <MagicCircle
            geo={fig.geo}
            color={el.color}
            rank={rank}
            size={400}
            drawKey={drawKey}
            faint={!plan.ok}
          />
        </div>

        <div className="row" style={{ gap: '0.4rem', justifyContent: 'center' }}>
          {MODES.map((m) => (
            <button
              key={m.key}
              className={`pill ${mode === m.key ? 'active' : ''}`}
              onClick={redraw(() => setMode(m.key))}
            >
              <Icon name={m.icon} size={14} /> {m.name} · {m.when.toLowerCase()}
            </button>
          ))}
          <button className="btn btn-sm btn-primary" onClick={launch}>
            <Icon name="burst" size={14} /> Запуск
          </button>
        </div>

        {fire && (
          <div className="framed" style={{ padding: '1rem 1.2rem', borderColor: fire.misfire || fire.bent ? 'var(--blood)' : 'var(--storm-deep)' }}>
            <div className="row" style={{ gap: '1rem', alignItems: 'center' }}>
              <span className="dice-result" style={{ fontSize: '1.7rem', color: fire.misfire || fire.bent ? 'var(--blood)' : 'var(--storm-hot)' }}>
                {fire.misfire ? fire.d20 : fire.bent ? fire.arc : '✦'}
              </span>
              <div>
                <b style={{ fontFamily: 'var(--font-title)', color: fire.misfire || fire.bent ? 'var(--blood)' : 'var(--storm-hot)' }}>
                  {fire.misfire ? 'Осечка треснувшего камня' : fire.bent ? 'Рука дрогнула — круг кривой' : 'Круг сгорел чисто'}
                </b>
                <div className="text-dim" style={{ fontSize: '0.82rem' }}>
                  {fire.d6
                    ? <>d6 = {fire.d6}: <b>{MISDRAW[fire.d6 - 1].name}.</b> {MISDRAW[fire.d6 - 1].text}</>
                    : 'Линии вспыхнули от центра к кромке и осыпались пеплом. Камень потрачен.'}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-4" style={{ gap: '0.6rem' }}>
          {CAST_STEPS.map((s) => (
            <div key={s.n} className="muted-box" style={{ padding: '0.7rem 0.8rem' }}>
              <div className="row" style={{ gap: '0.45rem', marginBottom: '0.2rem' }}>
                <Icon name={s.icon} size={15} style={{ color: el.color }} />
                <b style={{ fontFamily: 'var(--font-title)', fontSize: '0.88rem' }}>{s.n}. {s.name}</b>
              </div>
              <span className="text-dim" style={{ fontSize: '0.76rem' }}>{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- ПРАВО: фигура и результат --- */}
      <div className="stack" style={{ gap: '1rem' }}>
        <div className="card stack" style={{ gap: '0.35rem' }}>
          <div className="eyebrow" style={{ margin: 0 }}>Фигура круга</div>
          {FIGURES.map((f) => (
            <button
              key={f.key}
              className={`pick ${figureKey === f.key ? 'active' : ''}`}
              style={{ '--pick-color': el.color }}
              onClick={redraw(() => setFigureKey(f.key))}
            >
              <Icon name={f.key === 'oko' ? 'eye' : f.key === 'vrata' ? 'orb' : f.key === 'panzir' ? 'shield' : f.key === 'uzel' ? 'chain' : f.key === 'pechat' ? 'skull' : f.key === 'morok' ? 'masks' : f.key === 'potok' ? 'wave' : f.key === 'venec' ? 'burst' : 'bolt'} size={15} />
              <span>
                {f.name}
                <span className="pick-sub">{f.school} · {f.target}</span>
              </span>
            </button>
          ))}
        </div>

        <Ornate style={{ padding: '1.2rem' }} color={el.color} corner={34}>
          <div className="row" style={{ gap: '0.7rem', alignItems: 'center', marginBottom: '0.6rem' }}>
            <Crystal size={22} color={el.color} />
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: el.color }}>
                {fig.name} {ROMAN[rank]}
              </h3>
              <span className="mono text-dim" style={{ fontSize: '0.7rem' }}>
                {el.name} · {plan.cut.name} · {fig.school}
              </span>
            </div>
          </div>

          <ul style={{ margin: '0 0 0.8rem', paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--bone-soft)' }}>
            {plan.lines.map((l, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{l}</li>)}
          </ul>

          <div className="row" style={{ gap: '0.4rem', marginBottom: '0.7rem' }}>
            <span className="chip chip-ember">время: {plan.time}</span>
            {plan.dc && <span className="chip chip-storm">Аркана УС {plan.dc}</span>}
            <span className="chip">чернила живут {plan.inkLife}</span>
          </div>

          <div className="row-between" style={{ paddingTop: '0.7rem', borderTop: '1px solid var(--iron-dim)' }}>
            <span className="text-dim" style={{ fontSize: '0.8rem' }}>Камень в середину</span>
            <div>
              <span className="big-num" style={{ fontSize: '1.5rem', color: 'var(--gold-hot)' }}>{plan.price.each.toLocaleString('ru')}</span>
              <span className="text-dim"> ск.</span>
            </div>
          </div>

          {plan.warnings.map((w, i) => (
            <div key={i} className="muted-box" style={{ marginTop: '0.6rem', padding: '0.55rem 0.7rem', borderColor: 'var(--blood)', fontSize: '0.78rem' }}>
              <Icon name="warning" size={13} style={{ color: 'var(--blood)' }} /> <span className="text-dim">{w}</span>
            </div>
          ))}
        </Ornate>

        <div className="card stack" style={{ gap: '0.35rem' }}>
          <div className="row-between">
            <div className="eyebrow" style={{ margin: 0 }}>Усиления</div>
            <span className="mono text-dim" style={{ fontSize: '0.68rem' }}>только полный круг</span>
          </div>
          {UPGRADES.map((u) => (
            <button
              key={u.key}
              className={`pick ${ups.includes(u.key) ? 'active' : ''}`}
              style={{ '--pick-color': 'var(--storm-hot)', opacity: u.min > rank ? 0.45 : 1 }}
              onClick={() => toggleUp(u.key)}
              title={u.text}
            >
              <Icon name={u.icon} size={15} />
              <span>
                {u.name} <span className="mono text-dim" style={{ fontSize: '0.68rem' }}>ранг {ROMAN[u.min]}+</span>
                <span className="pick-sub">{u.text}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ================= КАК ЭТО РАБОТАЕТ ================= */
function HowItWorks() {
  return (
    <div className="stack" style={{ gap: '1.6rem' }}>
      <div className="grid grid-2" style={{ alignItems: 'center', gap: '2rem' }}>
        <div>
          <span className="eyebrow">Резонансные чернила</span>
          <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>Камень плачет</h2>
          <p className="text-dim dropcap">{INK.what}</p>
          <div className="stack" style={{ gap: '0.5rem' }}>
            {[['Сколько', INK.amount], ['Как долго', INK.life], ['По чему', INK.surface], ['Перенос', INK.move], ['Заговоры', INK.focus]].map(([t, d]) => (
              <div key={t} className="muted-box" style={{ padding: '0.6rem 0.8rem', fontSize: '0.85rem' }}>
                <b className="text-ember">{t}.</b> <span className="text-dim">{d}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1rem', fontStyle: 'italic', color: 'var(--bone-faint)' }}>{INK.fear}</p>
        </div>
        <div className="circle-stage" style={{ minHeight: 340 }}>
          <span className="stage-label">резонанс</span>
          <MagicCircle geo={FIGURES[1].geo} color="var(--ember-hot)" rank={4} size={320} />
        </div>
      </div>

      <div className="grid grid-2">
        {MODES.map((m) => (
          <Ornate key={m.key} style={{ padding: '1.4rem' }} color={m.color} corner={36}>
            <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span className="ic-medallion" style={{ color: m.color, borderColor: m.color }}><Icon name={m.icon} size={24} /></span>
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: m.color }}>{m.name}</h3>
                <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>{m.when} · {m.time}</span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{m.text}</p>
            <div className="muted-box" style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>
              <b className="text-ember">Нужно.</b> <span className="text-dim">{m.needs}</span>
            </div>
            <div className="muted-box" style={{ fontSize: '0.82rem' }}>
              <b className="text-ember">Риск.</b> <span className="text-dim">{m.risk}</span>
            </div>
          </Ornate>
        ))}
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Правила одной строкой</h3>
        <div className="grid grid-2">
          {CIRCLE_RULES.map(([t, d]) => (
            <div key={t} className="card">
              <h4 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.2rem', color: 'var(--ember-hot)' }}>{t}</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="muted-box" style={{ borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="crystal" size={16} /> Что осталось прежним.</b>
        <span className="text-dim"> Ранг кристалла по-прежнему равен уровню ячейки, огранка — школе, стихия — стихии.
          Круги ничего не ломают в старой системе: они объясняют, как выглядит то, что уже было в правилах.
          Цены, ранги и осечки — на странице <Link to="/kristally">Кристаллы</Link>.</span>
      </div>
    </div>
  )
}

/* ================= ДЕВЯТЬ ФИГУР ================= */
function FigureBook() {
  const [el, setEl] = useState('fire')
  const color = ELEMENTS.find((e) => e.key === el).color

  return (
    <div className="stack" style={{ gap: '1.2rem' }}>
      <div className="row" style={{ gap: '0.35rem', justifyContent: 'center' }}>
        {ELEMENTS.map((e) => (
          <button key={e.key} className={`pill ${el === e.key ? 'active' : ''}`} onClick={() => setEl(e.key)}
            style={el === e.key ? { color: e.color, borderColor: e.color } : undefined}>
            {e.name}
          </button>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {FIGURES.map((f) => (
          <div key={f.key} className="card" style={{ borderTop: `3px solid ${color}`, padding: '1rem' }}>
            <div className="circle-stage" style={{ minHeight: 200, marginBottom: '0.8rem' }}>
              <MagicCircle geo={f.geo} color={color} rank={3} size={210} />
            </div>
            <div className="row-between" style={{ marginBottom: '0.3rem' }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.1rem', color }}>{f.name}</h3>
              <span className="chip">{f.school}</span>
            </div>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.86rem', color: 'var(--bone-soft)' }}>{f.idea}</p>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.8rem', color: 'var(--bone-faint)', fontStyle: 'italic' }}>{f.shape}</p>
            <div className="muted-box" style={{ padding: '0.5rem 0.7rem', fontSize: '0.78rem' }}>
              <b className="text-ember">Огранка:</b> <span className="text-dim">{CUTS.find((c) => c.key === f.cut)?.name}</span><br />
              <b className="text-ember">Примеры 5e:</b> <span className="text-dim">{f.examples}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ================= ПЕЧАТИ НА КОЖЕ ================= */
function SkinSeals() {
  return (
    <div className="stack" style={{ gap: '1.4rem' }}>
      <Ornate style={{ padding: '1.5rem' }} color="var(--necro)" corner={40}>
        <div className="row" style={{ gap: '1rem', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span className="ic-medallion necro"><Icon name="claw" size={26} /></span>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>{SKIN_SEAL_RULE.name}</h2>
            <span className="mono text-dim" style={{ fontSize: '0.74rem' }}>колдун-Чернильный Коготь · плут-Свежеватель · монах · сокет в оружии</span>
          </div>
        </div>
        <p style={{ color: 'var(--bone-soft)' }}>{SKIN_SEAL_RULE.how}</p>
        <div className="grid grid-4" style={{ gap: '0.6rem' }}>
          {[['Спасбросок', SKIN_SEAL_RULE.dc], ['Длительность', SKIN_SEAL_RULE.dur], ['Ранг', SKIN_SEAL_RULE.rank], ['Кто умеет', SKIN_SEAL_RULE.who]].map(([t, d]) => (
            <div key={t} className="muted-box" style={{ padding: '0.6rem 0.75rem', fontSize: '0.78rem' }}>
              <b className="text-ember">{t}.</b> <span className="text-dim">{d}</span>
            </div>
          ))}
        </div>
      </Ornate>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {SKIN_SEALS.map((s) => {
          const el = ELEMENTS.find((e) => e.key === s.el)
          return (
            <div key={s.el} className="card" style={{ borderLeft: `3px solid ${el.color}` }}>
              <div className="row" style={{ gap: '0.6rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                <Crystal size={16} color={el.color} pulse={false} />
                <h3 style={{ margin: 0, fontFamily: 'var(--font-title)', fontSize: '1rem', color: el.color }}>{s.name}</h3>
                <span className="chip" style={{ marginLeft: 'auto' }}>{el.name}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--bone-dim)' }}>{s.text}</p>
            </div>
          )
        })}
      </div>

      <div className="muted-box" style={{ borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="warning" size={16} /> Пример за столом.</b>
        <span className="text-dim"> Колдун подходит, бьёт когтями — 1d8 рубящего плюс чернила остались на коже.
          Бонусным действием он дорисовывает круг прямо по ране: огненная печать. Противник горит на 1d6 в начале
          каждого своего хода три раунда и не может спрятаться. С шестого уровня («Двойной оттиск») всё это происходит
          одним ударом — смотрите дерево <Link to="/puti">Путей</Link>.</span>
      </div>
    </div>
  )
}

/* ================= ГЛОТАТЬ КАМНИ ================= */
function Swallow() {
  const [pick, setPick] = useState('ice')
  const s = SWALLOW.find((x) => x.el === pick)
  const el = ELEMENTS.find((e) => e.key === pick)

  return (
    <div className="stack" style={{ gap: '1.4rem' }}>
      <div className="grid grid-2" style={{ gap: '1.2rem' }}>
        <Ornate style={{ padding: '1.4rem' }} color="var(--forge)" corner={38}>
          <div className="row" style={{ gap: '0.9rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span className="ic-medallion"><Icon name="flame" size={24} /></span>
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Варвар: Пепельная Пасть</h3>
              <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>сырец · бонусное действие · до конца ярости</span>
            </div>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{SWALLOW_RULE.what}</p>
          <div className="muted-box" style={{ fontSize: '0.82rem' }}>
            <b className="text-ember">Цена.</b> <span className="text-dim">{SWALLOW_RULE.cost}</span>
          </div>
        </Ornate>

        <Ornate style={{ padding: '1.4rem' }} color="var(--necro)" corner={38}>
          <div className="row" style={{ gap: '0.9rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span className="ic-medallion necro"><Icon name="eye" size={24} /></span>
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Колдун: Пожиратель</h3>
              <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>огранённые камни · зоб-исток · каст без рук</span>
            </div>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{SWALLOW_RULE.warlock}</p>
          <div className="muted-box" style={{ fontSize: '0.82rem' }}>
            <b className="text-ember">Разница.</b> <span className="text-dim">Варвар камень <i>переваривает</i> — получает стихию в кровь на бой.
              Колдун камень <i>хранит</i> — и кастует из него полноценные заклинания, когда захочет.</span>
          </div>
        </Ornate>
      </div>

      <div className="grid grid-sidebar">
        <div className="card stack" style={{ gap: '0.3rem' }}>
          <div className="eyebrow" style={{ margin: 0 }}>Что глотаем</div>
          {SWALLOW.map((x) => {
            const e = ELEMENTS.find((q) => q.key === x.el)
            return (
              <button key={x.el} className={`pick ${pick === x.el ? 'active' : ''}`} style={{ '--pick-color': e.color }} onClick={() => setPick(x.el)}>
                <Crystal size={13} color={e.color} pulse={false} />
                <span>{e.name}<span className="pick-sub">{x.name}</span></span>
              </button>
            )
          })}
        </div>

        <div className="stack">
          <div className="framed" style={{ padding: '1.6rem' }}>
            <div className="row" style={{ gap: '1rem', alignItems: 'center', marginBottom: '0.9rem' }}>
              <Crystal size={40} color={el.color} />
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: el.color }}>{s.name}</h3>
                <span className="mono text-dim" style={{ fontSize: '0.74rem' }}>кристалл {el.name} · татуировки светятся</span>
              </div>
            </div>
            <div className="grid grid-3" style={{ gap: '0.7rem' }}>
              {[['Аура', s.aura, 'burst'], ['На атаках', s.hit, 'sword'], ['Сверх того', s.extra, 'sparkle']].map(([t, d, ic]) => (
                <div key={t} className="muted-box" style={{ padding: '0.75rem 0.85rem' }}>
                  <div className="row" style={{ gap: '0.4rem', marginBottom: '0.25rem' }}>
                    <Icon name={ic} size={14} style={{ color: el.color }} />
                    <b style={{ fontFamily: 'var(--font-title)', fontSize: '0.85rem', color: el.color }}>{t}</b>
                  </div>
                  <span className="text-dim" style={{ fontSize: '0.82rem' }}>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-2" style={{ gap: '0.7rem' }}>
            <div className="muted-box" style={{ fontSize: '0.84rem' }}>
              <b className="text-ember">Как.</b> <span className="text-dim">{SWALLOW_RULE.how}</span>
            </div>
            <div className="muted-box" style={{ fontSize: '0.84rem' }}>
              <b className="text-ember">Ранги.</b> <span className="text-dim">{SWALLOW_RULE.scale}</span>
            </div>
          </div>
          <div className="muted-box" style={{ fontSize: '0.84rem' }}>
            <b className="text-ember">Почему именно варвары.</b> <span className="text-dim">{SWALLOW_RULE.note}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================= КРИВОЙ КРУГ ================= */
function Misdraw() {
  const [r, setR] = useState(null)
  return (
    <div className="stack" style={{ gap: '1.2rem' }}>
      <div className="row-between">
        <p className="text-dim" style={{ margin: 0, maxWidth: 640 }}>
          Провалили Аркану при полном круге или запустили треснувший камень (d20 ≤ 4) — бросайте d6.
          Таблица общая: и для кривой линии, и для гнилого камня.
        </p>
        <button className="btn btn-primary" onClick={() => setR(rollDie(6))}>
          <Icon name="dice" size={16} /> Бросить d6
        </button>
      </div>

      <div className="grid grid-2">
        {MISDRAW.map((m) => (
          <div
            key={m.d6}
            className={r === m.d6 ? 'framed' : 'card'}
            style={r === m.d6 ? { padding: '1.3rem 1.4rem', borderColor: 'var(--blood)', boxShadow: '0 0 30px -8px var(--blood)' } : undefined}
          >
            <div className="row" style={{ gap: '0.7rem', alignItems: 'center', marginBottom: '0.3rem' }}>
              <span className="dice-result" style={{ fontSize: '1.4rem', color: r === m.d6 ? 'var(--blood)' : 'var(--bone-faint)' }}>{m.d6}</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-title)', fontSize: '1rem' }}>{m.name}</h3>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{m.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
