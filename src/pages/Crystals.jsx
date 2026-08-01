import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RANK_INFO, RANK_PRICES, ELEMENTS, CUTS, crystalPrice,
  MISFIRE_TABLE, TECH, CURRENCY,
} from '../data/crystals.js'
import { Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest, WingDivider } from '../components/Ornaments.jsx'
import { roll, rollDie } from '../lib/dice.js'

const TABS = [
  { key: 'price', icon: 'coin', label: 'Ценник' },
  { key: 'cast', icon: 'sparkle', label: 'Каст' },
  { key: 'misfire', icon: 'burst', label: 'Осечка' },
  { key: 'tech', icon: 'gear', label: 'Техника' },
  { key: 'ref', icon: 'chart', label: 'Справка' },
]

export default function Crystals() {
  const [tab, setTab] = useState('price')

  return (
    <main className="page">
      <PageCrest sub="Ранг кристалла = уровень ячейки заклинания. Всё остальное — надстройки над этим равенством. Считайте цены, каст, осечки треснувших камней и урон техники.">
        Кристаллы
      </PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'price' && <PriceCalc />}
      {tab === 'cast' && <CastHelper />}
      {tab === 'misfire' && <Misfire />}
      {tab === 'tech' && <Tech />}
      {tab === 'ref' && <Reference />}

      <div className="muted-box" style={{ marginTop: '2rem', borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="orb" size={16} /> Что происходит с камнем в момент каста.</b>
        <span className="text-dim"> Кристалл не дробят в пыль — из него тянут чернила и рисуют круг, а сам камень
          кладут в середину: это настройка заклинания. Фигуры, печати, усиления и таблица кривого круга —
          на странице <Link to="/krugi">Круги</Link>. Откуда камни берутся и почему Дома предпочитают
          доить, а не убивать, — в <Link to="/pech">Печи</Link>.</span>
      </div>
    </main>
  )
}

/* ---------- ЦЕННИК ---------- */
function PriceCalc() {
  const [rank, setRank] = useState(1)
  const [elementKey, setElementKey] = useState('fire')
  const [cutKey, setCutKey] = useState('raw')
  const [cracked, setCracked] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const el = ELEMENTS.find((e) => e.key === elementKey)
  const cut = CUTS.find((c) => c.key === cutKey)
  const res = crystalPrice({ rank, elementKey, cutKey, cracked, quantity })

  return (
    <div className="grid grid-sidebar">
      <div className="card stack">
        <div className="field">
          <label>Ранг (уровень ячейки): <b className="text-ember">{rank}</b></label>
          <input type="range" min="0" max="6" value={rank} onChange={(e) => setRank(+e.target.value)} />
          <span className="text-dim mono" style={{ fontSize: '0.75rem' }}>База: {RANK_PRICES[rank]} сколов</span>
        </div>

        <div className="field">
          <label>Стихия</label>
          <select value={elementKey} onChange={(e) => setElementKey(e.target.value)}>
            {ELEMENTS.map((e) => <option key={e.key} value={e.key}>{e.name} ({e.breed}){e.mult !== 1 ? ` ×${e.mult}` : ''}</option>)}
          </select>
          {el.note && <span className="text-dim" style={{ fontSize: '0.78rem' }}>{el.note}</span>}
        </div>

        <div className="field">
          <label>Огранка (школа)</label>
          <select value={cutKey} onChange={(e) => setCutKey(e.target.value)}>
            {CUTS.map((c) => <option key={c.key} value={c.key}>{c.name} — {c.school}{c.exotic ? ' (+25%)' : ''}</option>)}
          </select>
          <span className="text-dim" style={{ fontSize: '0.78rem' }}>{cut.img}</span>
        </div>

        <label className="row" style={{ gap: '0.6rem', cursor: 'pointer' }}>
          <input type="checkbox" style={{ width: 'auto' }} checked={cracked} onChange={(e) => setCracked(e.target.checked)} />
          <span>Треснувший (×0.5, риск осечки)</span>
        </label>

        <div className="field">
          <label>Количество</label>
          <div className="stepper">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
            <span className="val">{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)}>+</button>
          </div>
        </div>
      </div>

      <div className="stack">
        <div className="framed" style={{ padding: '2rem', textAlign: 'center' }}>
          <Crystal size={64} color={el.color} />
          <div className="mono" style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--bone-dim)', letterSpacing: '0.1em' }}>
            {cracked ? 'ТРЕСНУВШИЙ · ' : ''}{el.name.toUpperCase()} · {cut.name.toUpperCase()} · РАНГ {rank}
          </div>
          <div className="big-num" style={{ fontSize: '3rem', margin: '1rem 0 0.3rem', color: el.color }}>
            {res.each.toLocaleString('ru')}
          </div>
          <div className="text-dim">сколов за штуку</div>
          {quantity > 1 && (
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--iron-dim)' }}>
              <span className="text-dim">Итого за {quantity} шт.: </span>
              <b className="mono" style={{ fontSize: '1.4rem', color: 'var(--gold-hot)' }}>{res.total.toLocaleString('ru')}</b>
            </div>
          )}
        </div>

        <div className="muted-box">
          <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Разбор цены</h3>
          <table className="tbl">
            <tbody>
              <tr><td>База (ранг {rank})</td><td className="mono">{res.breakdown.base}</td></tr>
              <tr><td>× стихия ({res.breakdown.element})</td><td className="mono">×{res.breakdown.elementMult}</td></tr>
              <tr><td>× огранка ({res.breakdown.cut})</td><td className="mono">×{res.breakdown.cutMult}</td></tr>
              <tr><td>× треснувший</td><td className="mono">×{res.breakdown.crackedMult}</td></tr>
              <tr><td><b>Цена за штуку</b></td><td className="mono"><b className="text-ember">{res.each.toLocaleString('ru')}</b></td></tr>
            </tbody>
          </table>
          <p className="text-dim" style={{ fontSize: '0.8rem', marginBottom: 0, marginTop: '0.8rem' }}>
            {CURRENCY.desc} {CURRENCY.bar}.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------- ПОМОЩНИК КАСТА ---------- */
function CastHelper() {
  const [spellLevel, setSpellLevel] = useState(3)
  const [crystalRank, setCrystalRank] = useState(3)
  const [damage, setDamage] = useState(true)

  const canCast = crystalRank >= spellLevel
  const upcast = crystalRank > spellLevel
  const effLevel = canCast ? crystalRank : null

  return (
    <div className="grid grid-2" style={{ alignItems: 'start' }}>
      <div className="card stack">
        <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Три правила каста</h3>
        <ol style={{ paddingLeft: '1.2rem', color: 'var(--bone-dim)', margin: 0 }}>
          <li><b className="text-ember">Ранг = уровень.</b> Чтобы наложить заклинание N-го уровня, раздроби кристалл ранга N. Персонаж должен знать заклинание и иметь доступ к ячейкам этого уровня.</li>
          <li style={{ marginTop: '0.6rem' }}><b className="text-ember">Избыток = усиление.</b> Кристалл рангом выше можно «апкастить» — заклинание считается наложенным на ранге кристалла. Ниже — форму не потянет.</li>
          <li style={{ marginTop: '0.6rem' }}><b className="text-ember">Стихия = тип урона.</b> Для урона стихия должна совпадать (огненный шар — огонь). Эфир подходит подо всё (×2). Лечение — только Жизнь.</li>
        </ol>
      </div>

      <div className="card stack">
        <div className="field">
          <label>Уровень заклинания: <b className="text-ember">{spellLevel}</b></label>
          <input type="range" min="1" max="9" value={spellLevel} onChange={(e) => setSpellLevel(+e.target.value)} />
        </div>
        <div className="field">
          <label>Ранг кристалла в руке: <b className="text-storm">{crystalRank}</b></label>
          <input type="range" min="0" max="9" value={crystalRank} onChange={(e) => setCrystalRank(+e.target.value)} />
        </div>

        <div className="framed" style={{ padding: '1.4rem', textAlign: 'center' }}>
          {canCast ? (
            <>
              <Icon name={upcast ? "burst" : "sparkle"} size={34} className="text-storm" />
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.2rem', color: 'var(--storm-hot)', margin: '0.4rem 0' }}>
                Каст возможен
              </div>
              <p style={{ margin: 0, color: 'var(--bone-dim)' }}>
                Заклинание наложено {upcast ? <>как <b className="text-ember">{effLevel}-го уровня</b> (апкаст с {spellLevel})</> : <>на своём <b className="text-ember">{spellLevel}-м уровне</b></>}.
                Кристалл рассыпается в пыль.
              </p>
            </>
          ) : (
            <>
              <Icon name="ban" size={34} style={{ color: "var(--blood)" }} />
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.2rem', color: 'var(--blood)', margin: '0.4rem 0' }}>
                Форма не держится
              </div>
              <p style={{ margin: 0, color: 'var(--bone-dim)' }}>
                Кристалл ранга {crystalRank} ниже нужного {spellLevel}. Нужен камень ранга {spellLevel}+.
              </p>
            </>
          )}
        </div>

        <div className="muted-box" style={{ fontSize: '0.85rem' }}>
          <b className="text-ember">Заговоры</b> — фокусный осколок, не тратятся. <b className="text-ember">Ритуалы</b> — 1 скол крошки. Кристаллы <b>не восстанавливаются</b> — это боеприпасы.
        </div>
      </div>
    </div>
  )
}

/* ---------- ОСЕЧКА ---------- */
function Misfire() {
  const [rank, setRank] = useState(1)
  const [d20, setD20] = useState(null)
  const [misfire, setMisfire] = useState(null)
  const [log, setLog] = useState([])

  const doRoll = () => {
    const r = rollDie(20)
    setD20(r)
    if (r <= 4) {
      const m = rollDie(6)
      const entry = MISFIRE_TABLE.find((x) => x.d6 === m)
      setMisfire(entry)
      setLog((l) => [{ d20: r, d6: m, name: entry.name, ts: Date.now() }, ...l].slice(0, 8))
    } else {
      setMisfire(null)
      setLog((l) => [{ d20: r, d6: null, name: 'Без осечки', ts: Date.now() }, ...l].slice(0, 8))
    }
  }

  return (
    <div className="grid grid-sidebar">
      <div className="card stack">
        <p className="text-dim" style={{ marginTop: 0 }}>
          При использовании <b className="text-ember">треснувшего</b> кристалла бросьте d20.
          При <b>1–4</b> — осечка (бросок по d6-таблице). Дешёвая магия буквально взрывается в руках.
        </p>
        <div className="field">
          <label>Ранг кристалла (для урона осечки №1): <b className="text-ember">{rank}</b></label>
          <input type="range" min="1" max="6" value={rank} onChange={(e) => setRank(+e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={doRoll}><Icon name="burst" size={16} /> Бросить d20 на осечку</button>

        {d20 !== null && (
          <div className="framed" style={{ padding: '1.4rem', textAlign: 'center' }}>
            <div className="text-dim mono" style={{ fontSize: '0.75rem' }}>D20</div>
            <div className="dice-result" style={{ color: d20 <= 4 ? 'var(--blood)' : 'var(--storm-hot)' }}>{d20}</div>
            <div style={{ marginTop: '0.4rem', fontFamily: 'var(--font-title)' }}>
              {d20 <= 4 ? 'ОСЕЧКА!' : 'Чисто, без осечки'}
            </div>
          </div>
        )}

        {misfire && (
          <div className="muted-box" style={{ borderColor: 'var(--forge)' }}>
            <div className="chip chip-ember">d6 = {misfire.d6}</div>
            <h3 style={{ fontFamily: 'var(--font-title)', color: 'var(--ember-hot)', margin: '0.6rem 0 0.4rem' }}>{misfire.name}</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              {misfire.text.replace('(ранг)', `${rank}`)}
            </p>
          </div>
        )}
      </div>

      <div className="stack">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>d6</th><th>Осечка</th><th>Эффект</th></tr></thead>
            <tbody>
              {MISFIRE_TABLE.map((m) => (
                <tr key={m.d6} style={misfire?.d6 === m.d6 ? { background: 'rgba(255,106,44,0.1)' } : undefined}>
                  <td className="mono text-ember">{m.d6}</td>
                  <td><b>{m.name}</b></td>
                  <td className="text-dim">{m.text.replace('(ранг)', `${rank}`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {log.length > 0 && (
          <div className="muted-box">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Журнал бросков</h3>
            <div className="stack" style={{ gap: '0.3rem' }}>
              {log.map((l, i) => (
                <div key={i} className="row-between mono" style={{ fontSize: '0.82rem', padding: '0.3rem 0', borderBottom: '1px dashed var(--iron-dim)' }}>
                  <span>d20: <b style={{ color: l.d20 <= 4 ? 'var(--blood)' : 'var(--storm-hot)' }}>{l.d20}</b>{l.d6 ? ` · d6: ${l.d6}` : ''}</span>
                  <span className="text-dim">{l.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- ТЕХНИКА ---------- */
function Tech() {
  const [rank, setRank] = useState(2)
  const [grenade, setGrenade] = useState(null)
  const [socket, setSocket] = useState(null)

  const rollGrenade = () => {
    const dice = 2 * rank
    const r = roll(`${dice}d6`)
    setGrenade({ dice, ...r })
  }
  const rollSocket = () => {
    const r = roll(`${rank}d6`)
    setSocket({ dice: rank, ...r })
  }

  return (
    <div className="stack">
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="card stack">
          <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Осколочная граната</h3>
          <p className="text-dim" style={{ marginTop: '-0.4rem' }}>Дальность 30 фт, радиус 10 фт (15 для III+), спас Лов УС 11+ранг, урон <b>(2×ранг)d6</b>, при успехе половина.</p>
          <div className="field">
            <label>Ранг кристалла: <b className="text-ember">{rank}</b> → урон {2 * rank}d6, спас УС {11 + rank}</label>
            <input type="range" min="1" max="6" value={rank} onChange={(e) => setRank(+e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={rollGrenade}><Icon name="burst" size={16} /> Бросить урон</button>
          {grenade && (
            <div className="framed" style={{ padding: '1rem', textAlign: 'center' }}>
              <div className="dice-result">{grenade.total}</div>
              <div className="mono text-dim" style={{ fontSize: '0.78rem' }}>
                {grenade.dice}d6: [{grenade.rolls.join(', ')}] · при успехе {Math.floor(grenade.total / 2)}
              </div>
            </div>
          )}
        </div>

        <div className="card stack">
          <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Оружейное гнездо</h3>
          <p className="text-dim" style={{ marginTop: '-0.4rem' }}>Кристалл I–III раскалывается бонусным действием при попадании: <b>+1d6 урона стихии за ранг</b>. Камень рассыпается.</p>
          <div className="field">
            <label>Ранг кристалла: <b className="text-ember">{rank}</b> → +{rank}d6 стихии</label>
            <input type="range" min="1" max="3" value={Math.min(rank, 3)} onChange={(e) => setRank(+e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={rollSocket}><Icon name="sword" size={16} /> Бросить доп. урон</button>
          {socket && (
            <div className="framed" style={{ padding: '1rem', textAlign: 'center' }}>
              <div className="dice-result text-storm">+{socket.total}</div>
              <div className="mono text-dim" style={{ fontSize: '0.78rem' }}>{socket.dice}d6: [{socket.rolls.join(', ')}]</div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-auto">
        {TECH.map((t) => (
          <div key={t.name} className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0, marginBottom: '0.2rem' }}>{t.name}</h3>
            <div className="chip" style={{ marginBottom: '0.6rem' }}>{t.cost}</div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- СПРАВКА ---------- */
function Reference() {
  return (
    <div className="stack">
      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Ранги, источники и цены</h3>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Ранг</th><th>Ячейка</th><th>Откуда</th><th>Цена (сколы)</th><th>Примечание</th></tr></thead>
            <tbody>
              {RANK_INFO.map((r) => (
                <tr key={r.rank}>
                  <td className="mono text-ember">{r.rank}</td>
                  <td className="mono">{r.slot}</td>
                  <td className="text-dim">{r.source}</td>
                  <td className="mono text-gold">{RANK_PRICES[r.rank] != null ? RANK_PRICES[r.rank].toLocaleString('ru') : '—'}</td>
                  <td className="text-dim" style={{ fontSize: '0.82rem' }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Стихии (породы)</h3>
          <div className="stack" style={{ gap: '0.5rem' }}>
            {ELEMENTS.map((e) => (
              <div key={e.key} className="row" style={{ gap: '0.8rem', padding: '0.5rem 0.7rem', background: 'var(--ash-900)', borderRadius: 'var(--radius)', border: '1px solid var(--iron-dim)' }}>
                <Crystal size={26} color={e.color} pulse={false} />
                <div style={{ flex: 1 }}>
                  <b style={{ color: e.color }}>{e.name}</b> <span className="text-dim">· {e.breed}</span>
                  {e.note && <div className="text-dim" style={{ fontSize: '0.78rem' }}>{e.note}</div>}
                </div>
                {e.mult !== 1 && <span className="chip">×{e.mult}</span>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Огранки (школы магии)</h3>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Огранка</th><th>Школа</th></tr></thead>
              <tbody>
                {CUTS.map((c) => (
                  <tr key={c.key}>
                    <td><b>{c.name}</b>{c.exotic && <span className="chip chip-ember" style={{ marginLeft: '0.4rem' }}>+25%</span>}</td>
                    <td className="text-dim">{c.school}<div style={{ fontSize: '0.78rem' }}>{c.img}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
