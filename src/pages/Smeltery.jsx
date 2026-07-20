import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ALLOYS, FORGE_ITEMS, INFUSIONS, SMELT_RULES, ROMAN, forge } from '../data/alloys.js'
import { ELEMENTS } from '../data/crystals.js'
import { Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'
import { rollDie } from '../lib/dice.js'

const TABS = [
  { key: 'alloys', icon: 'ingot', label: 'Сплавы' },
  { key: 'forge', icon: 'anvil', label: 'Ковка' },
  { key: 'rules', icon: 'scroll', label: 'Правила' },
]

export default function Smeltery() {
  const [tab, setTab] = useState('alloys')

  return (
    <main className="page">
      <PageCrest
        eyebrow="Печи · металл"
        sub="Печи плавят не только дыхание в кристаллы. Обычный горн не даёт драконьих температур — и потому каждый сплав выше воронёнки требует дракона у тигля. Главный закон плавильни: класс металла равен рангу дракона."
      >Плавильня</PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'alloys' && <AlloyList />}
      {tab === 'forge' && <ForgeCalc />}
      {tab === 'rules' && <Rules />}
    </main>
  )
}

/* ---------- ЭНЦИКЛОПЕДИЯ СПЛАВОВ ---------- */
function AlloyList() {
  return (
    <div className="stack">
      {ALLOYS.map((a) => (
        <div
          key={a.key}
          className={a.legend ? 'framed' : 'panel'}
          style={{
            padding: '1.4rem 1.5rem',
            borderLeft: `4px solid ${a.color}`,
            ...(a.legend ? { borderColor: 'var(--gold-deep)' } : {}),
          }}
        >
          <div className="row-between" style={{ marginBottom: '0.5rem' }}>
            <div className="row" style={{ gap: '0.9rem', alignItems: 'center' }}>
              <Icon name="ingot" size={26} style={{ color: a.color }} />
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, color: a.color }}>{a.name}</h3>
                <span className="mono text-dim" style={{ fontSize: '0.75rem' }}>{a.formula}</span>
              </div>
            </div>
            <div className="row" style={{ gap: '0.4rem' }}>
              <span className="chip chip-ember">класс {ROMAN[a.tier]} · дракон ранга {ROMAN[a.tier]}+</span>
              {a.bonus > 0 && <span className="chip chip-gold">+{a.bonus}</span>}
              {a.die && <span className="chip chip-storm">+{a.die} стихии</span>}
              <span className="chip">{a.legend ? 'не куётся' : a.priceMult === 1 ? 'база цен' : `цена ×${a.priceMult}`}</span>
            </div>
          </div>

          <div className="grid grid-2" style={{ gap: '0.6rem', marginBottom: '0.7rem' }}>
            <div className="muted-box" style={{ fontSize: '0.85rem' }}>
              <b style={{ color: a.color }}><Icon name="sword" size={14} /> Оружие.</b> <span className="text-dim">{a.weapon}</span>
            </div>
            <div className="muted-box" style={{ fontSize: '0.85rem' }}>
              <b style={{ color: a.color }}><Icon name="shield" size={14} /> Броня.</b> <span className="text-dim">{a.armor}</span>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--bone-faint)' }}>{a.lore}</p>
        </div>
      ))}
    </div>
  )
}

/* ---------- КАЛЬКУЛЯТОР КОВКИ ---------- */
function ForgeCalc() {
  const [alloyKey, setAlloyKey] = useState('cheshuinaya')
  const [itemKey, setItemKey] = useState('blade')
  const [elementKey, setElementKey] = useState('fire')
  const [dragonRank, setDragonRank] = useState(3)
  const [enslaved, setEnslaved] = useState(false)
  const [defect, setDefect] = useState(null)

  const res = forge({ alloyKey, itemKey, elementKey, dragonRank, enslaved })
  const el = ELEMENTS.find((e) => e.key === elementKey)

  const rollDefect = () => setDefect(rollDie(6))

  return (
    <div className="grid grid-sidebar">
      <div className="card stack">
        <div className="field">
          <label>Изделие</label>
          <select value={itemKey} onChange={(e) => { setItemKey(e.target.value); setDefect(null) }}>
            {FORGE_ITEMS.map((i) => <option key={i.key} value={i.key}>{i.name} — база {i.base} ск.</option>)}
          </select>
        </div>

        <div className="field">
          <label>Сплав</label>
          <select value={alloyKey} onChange={(e) => { setAlloyKey(e.target.value); setDefect(null) }}>
            {ALLOYS.map((a) => <option key={a.key} value={a.key}>{a.name} (класс {ROMAN[a.tier]})</option>)}
          </select>
        </div>

        {res.charged && (
          <div className="field">
            <label>Стихия заряда (порода плавильщика)</label>
            <select value={elementKey} onChange={(e) => { setElementKey(e.target.value); setDefect(null) }}>
              {ELEMENTS.filter((e) => e.key !== 'ether').map((e) => (
                <option key={e.key} value={e.key}>{e.name} ({e.breed})</option>
              ))}
            </select>
            <span className="text-dim" style={{ fontSize: '0.75rem' }}>
              Флюс: кристалл {el?.name} ранга {ROMAN[res.alloy.tier]} — сгорает в плавке.
            </span>
          </div>
        )}

        <div className="field">
          <label>Ранг дракона у тигля: <b className="text-ember">{ROMAN[dragonRank]}</b></label>
          <input type="range" min="1" max="6" value={dragonRank} onChange={(e) => { setDragonRank(+e.target.value); setDefect(null) }} />
        </div>

        <label className="row" style={{ gap: '0.6rem', cursor: 'pointer' }}>
          <input type="checkbox" style={{ width: 'auto' }} checked={enslaved} onChange={(e) => { setEnslaved(e.target.checked); setDefect(null) }} />
          <span>Куёт печной дракон из-под узды</span>
        </label>
        {!enslaved && (
          <span className="text-dim" style={{ fontSize: '0.78rem', marginTop: '-0.5rem' }}>
            Вольный союзник дышит добровольно: нужно доверие +2 и выше.
          </span>
        )}
      </div>

      <div className="stack">
        {!res.ok ? (
          <div className="framed" style={{ padding: '2rem', textAlign: 'center', ...(res.legend ? { borderColor: 'var(--gold-deep)' } : {}) }}>
            <Icon name={res.legend ? 'crown' : 'ban'} size={36} style={{ color: res.legend ? 'var(--gold-hot)' : 'var(--blood)' }} />
            <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.2rem', color: res.legend ? 'var(--gold-hot)' : 'var(--blood)', margin: '0.5rem 0' }}>
              {res.legend ? 'Металл из саг' : 'Дыхание не берёт металл'}
            </div>
            <p style={{ margin: '0 auto', maxWidth: 480, color: 'var(--bone-dim)' }}>{res.reason}</p>
          </div>
        ) : (
          <>
            <div className="framed" style={{ padding: '1.6rem' }}>
              <div className="row" style={{ gap: '1rem', alignItems: 'center', marginBottom: '0.8rem' }}>
                <Icon name="ingot" size={34} style={{ color: res.alloy.color }} />
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, color: res.alloy.color }}>
                    {res.item.name.split(' (')[0]} из сплава «{res.alloy.name}»
                  </h3>
                  <span className="mono text-dim" style={{ fontSize: '0.78rem' }}>
                    {res.charged ? <>заряд: <b style={{ color: res.el.color }}>{res.el.name}</b> · </> : null}
                    срок: {res.clean ? 'меньше на треть (чистая плавка)' : res.time}
                  </span>
                </div>
              </div>

              <ul style={{ margin: '0 0 1rem', paddingLeft: '1.2rem', color: 'var(--bone-soft)', fontSize: '0.92rem' }}>
                {res.props.map((p, i) => <li key={i} style={{ marginBottom: '0.3rem' }}>{p}</li>)}
              </ul>

              <div className="row" style={{ gap: '0.5rem' }}>
                {res.clean && <span className="chip chip-storm"><Icon name="check" size={12} /> чистая плавка: брак исключён</span>}
                {res.charged && <span className="chip" style={{ color: res.el.color }}><Crystal size={12} color={res.el.color} pulse={false} /> флюс сгорел в плавке</span>}
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--iron-dim)' }} className="row-between">
                <div className="text-dim" style={{ fontSize: '0.82rem' }}>
                  Работа и металл: <span className="mono">{res.breakdown.base}</span>
                  {res.breakdown.flux > 0 && <> · кристалл-флюс: <span className="mono">{res.breakdown.flux}</span></>}
                </div>
                <div>
                  <span className="big-num" style={{ color: 'var(--gold-hot)' }}>{res.price.toLocaleString('ru')}</span>
                  <span className="text-dim"> сколов</span>
                </div>
              </div>
            </div>

            {res.enslaved && !res.clean && (
              <div className="muted-box" style={{ borderColor: 'var(--necro-deep)' }}>
                <b style={{ color: 'var(--necro)' }}><Icon name="warning" size={15} /> Ненависть уходит в металл.</b>
                <p style={{ margin: '0.4rem 0 0.8rem', fontSize: '0.86rem', color: 'var(--bone-dim)' }}>
                  Печной дракон дышит из-под узды: при 1–2 на d6 сплав выходит треснувшим —
                  изделие работает, но «1» на атаке или спасброске срывается по таблице осечек.
                </p>
                <button className="btn btn-sm" onClick={rollDefect}><Icon name="dice" size={14} /> Бросить d6 на брак</button>
                {defect !== null && (
                  <div className="row" style={{ gap: '0.8rem', marginTop: '0.8rem', alignItems: 'center' }}>
                    <span className="dice-result" style={{ fontSize: '1.8rem', color: defect <= 2 ? 'var(--blood)' : 'var(--storm-hot)' }}>{defect}</span>
                    <span style={{ fontFamily: 'var(--font-title)' }}>
                      {defect <= 2 ? 'Брак: сплав треснувший. Дракон это запомнил.' : 'Чисто: металл вышел ровным.'}
                    </span>
                  </div>
                )}
              </div>
            )}
            {res.enslaved && res.clean && (
              <div className="muted-box" style={{ fontSize: '0.85rem' }}>
                Ранг дыхания выше класса металла: даже из-под узды плавка выходит чистой. Но счётчик Ненависти растёт.
              </div>
            )}
          </>
        )}

        <div className="muted-box" style={{ fontSize: '0.82rem' }}>
          <b className="text-ember">Совпадение стихий.</b> Если стихия заряда совпадает со стихией вашего
          дракона-компаньона, предмет «поёт» рядом с ним: раз в день можно перебросить кость стихийного урона.
          Контр-множители стихий — на странице <Link to="/stihii">Стихии</Link>.
        </div>
      </div>
    </div>
  )
}

/* ---------- ПРАВИЛА ---------- */
function Rules() {
  return (
    <div className="stack" style={{ gap: '1.5rem' }}>
      <div className="grid grid-2">
        {SMELT_RULES.map(([t, d]) => (
          <div key={t} className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0, marginBottom: '0.3rem' }}>{t}</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{d}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Особые свойства оружия по стихии заряда</h3>
        <p className="text-dim" style={{ marginTop: '-0.5rem' }}>Со штормосеребра (класс IV) и выше — вдобавок к костям стихийного урона.</p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Стихия</th><th>Свойство</th></tr></thead>
            <tbody>
              {ELEMENTS.filter((e) => INFUSIONS[e.key]).map((e) => (
                <tr key={e.key}>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <Crystal size={16} color={e.color} pulse={false} /> <b style={{ color: e.color }}>{e.name}</b>
                  </td>
                  <td className="text-dim">{INFUSIONS[e.key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="framed" style={{ padding: '1.5rem', borderColor: 'var(--gold-deep)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 0, color: 'var(--gold-hot)' }}>
          <Icon name="crown" size={18} /> Сказание о жеодите
        </h3>
        <p style={{ margin: 0, color: 'var(--bone-dim)', fontSize: '0.92rem' }}>
          Один-единственный раз человек сплавил все пять металлов с сердцевиной истока — и получил жеодит.
          Кальдер сделал это в дыхании умирающего Первого дракона, и с тех пор рецепт мёртв: нужен Первородный,
          а Первородные не дышат для людей. Броня Первого пропала в ночь Раздела. Найти её — значит либо надеть
          голос Старшего, либо расплавить на второй такой доспех. Об этом молчат на страницах для игроков —
          и говорят в секретах мастера на странице <Link to="/mir">Мир</Link>.
        </p>
      </div>
    </div>
  )
}
