import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  HARVEST_MODES, CONDITIONS, UPKEEP, TAX, HEART_POOL, RISK, KILL, TEN_LAW, FUSION,
  YIELD_TABLE, FURNACE_RULES, CASES, ROMAN, compare, priceOf,
} from '../data/furnace.js'
import { ELEMENTS, RANK_PRICES } from '../data/crystals.js'
import { RANKS } from '../data/dragons.js'
import { Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest, Ornate } from '../components/Ornaments.jsx'

const TABS = [
  { key: 'raschet', icon: 'chart', label: 'Доить или убить' },
  { key: 'rezhimy', icon: 'furnace', label: 'Режимы съёма' },
  { key: 'zakon', icon: 'scales', label: 'Закон десяти' },
  { key: 'sluchai', icon: 'clapper', label: 'Случаи за столом' },
]

const fmt = (n) => Math.round(n).toLocaleString('ru')

export default function Furnace() {
  const [tab, setTab] = useState('raschet')

  return (
    <main className="page">
      <PageCrest
        eyebrow="Часть XII · бухгалтерия ада"
        sub="Дракон в печи — не чудовище и не жертва, а актив с амортизацией. Убить сейчас и получить сердечный камень рангом выше — или доить годами, зная, что каждый съём стачивает его исток, а вместе с истоком и разум. Экономика в этом мире всегда голосует за второе. В этом и весь ужас."
      >Печь</PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'raschet' && <Calc />}
      {tab === 'rezhimy' && <Modes />}
      {tab === 'zakon' && <TenLaw />}
      {tab === 'sluchai' && <Cases />}
    </main>
  )
}

/* ================= КАЛЬКУЛЯТОР ================= */
function Calc() {
  const [rank, setRank] = useState(3)
  const [weeks, setWeeks] = useState(52)
  const [mode, setMode] = useState('standard')
  const [condition, setCondition] = useState('tired')
  const [elementKey, setElementKey] = useState('fire')
  const [licensed, setLicensed] = useState(true)

  const res = useMemo(
    () => compare({ rank, weeks, mode, condition, elementKey, licensed }),
    [rank, weeks, mode, condition, elementKey, licensed],
  )
  const { farm, kill } = res
  const el = ELEMENTS.find((e) => e.key === elementKey)
  const dragon = RANKS.find((r) => r.num === rank)

  const milkShare = Math.max(6, Math.min(94, (farm.total / Math.max(1, farm.total + kill.net)) * 100))

  return (
    <div className="grid grid-sidebar" style={{ gap: '1.2rem' }}>
      {/* --- НАСТРОЙКИ --- */}
      <div className="stack">
        <div className="card stack" style={{ gap: '0.9rem' }}>
          <div className="field">
            <label>Ранг дракона: <b className="text-ember">{ROMAN[rank]} · {dragon?.name}</b></label>
            <input type="range" min="1" max="5" value={rank} onChange={(e) => setRank(+e.target.value)} />
            <span className="text-dim" style={{ fontSize: '0.75rem' }}>{dragon?.mind}. Печной съём — {ROMAN[Math.max(0, rank - 1)]}, сердечный — {ROMAN[rank + 1]}.</span>
          </div>

          <div className="field">
            <label>Срок содержания: <b className="text-ember">{weeks} нед</b> <span className="text-dim">({(weeks / 52).toFixed(1)} года)</span></label>
            <input type="range" min="4" max="208" step="4" value={weeks} onChange={(e) => setWeeks(+e.target.value)} />
          </div>

          <div className="field">
            <label>Стихия (порода)</label>
            <select value={elementKey} onChange={(e) => setElementKey(e.target.value)}>
              {ELEMENTS.filter((e) => e.key !== 'ether').map((e) => (
                <option key={e.key} value={e.key}>{e.name} — {e.breed}{e.mult !== 1 ? ` (×${e.mult})` : ''}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Режим съёма</label>
            <div className="stack" style={{ gap: '0.25rem' }}>
              {HARVEST_MODES.map((m) => (
                <button key={m.key} className={`pick ${mode === m.key ? 'active' : ''}`} style={{ '--pick-color': m.color }} onClick={() => setMode(m.key)}>
                  <Icon name={m.key === 'gentle' ? 'hand' : m.key === 'squeeze' ? 'skull' : 'furnace'} size={15} />
                  <span>{m.name}<span className="pick-sub">{m.short}</span></span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Состояние дракона</label>
            <div className="stack" style={{ gap: '0.25rem' }}>
              {CONDITIONS.map((c) => (
                <button key={c.key} className={`pick ${condition === c.key ? 'active' : ''}`} style={{ '--pick-color': c.color }} onClick={() => setCondition(c.key)}>
                  <span>{c.name}<span className="pick-sub">{c.text}</span></span>
                </button>
              ))}
            </div>
          </div>

          <label className="row" style={{ gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
            <input type="checkbox" style={{ width: 'auto' }} checked={licensed} onChange={(e) => setLicensed(e.target.checked)} />
            <span>Лицензия Дома (налог {TAX.furnace * 100}% / {TAX.heart * 100}%)</span>
          </label>
          {!licensed && (
            <span className="text-dim" style={{ fontSize: '0.76rem', marginTop: '-0.4rem' }}>
              Без лицензии налога нет — до первой проверки: конфискация, штраф вдесятеро, хозяину верёвка.
            </span>
          )}
        </div>

        <div className="muted-box" style={{ fontSize: '0.8rem' }}>
          <b className="text-ember">Содержание в неделю.</b>
          <div className="text-dim" style={{ marginTop: '0.3rem' }}>
            корм {UPKEEP.feed[rank]} ск. · охрана и клетка {UPKEEP.guard[rank]} ск.
            {mode !== 'gentle' && <> · узда {UPKEEP.yokeCost} ск. единовременно</>}
          </div>
        </div>
      </div>

      {/* --- РЕЗУЛЬТАТ --- */}
      <div className="stack">
        <div className="grid grid-3" style={{ gap: '0.8rem' }}>
          <Ornate style={{ padding: '1.1rem' }} color="var(--storm)" corner={32}>
            <div className="eyebrow" style={{ margin: 0 }}>Дойка, {weeks} нед</div>
            <div className="big-num" style={{ color: 'var(--storm-hot)' }}>{fmt(farm.net)}</div>
            <span className="text-dim" style={{ fontSize: '0.78rem' }}>чистыми · {fmt(farm.perWeek)} ск./нед</span>
          </Ornate>
          <Ornate style={{ padding: '1.1rem' }} color="var(--gold)" corner={32}>
            <div className="eyebrow" style={{ margin: 0 }}>Забой сразу</div>
            <div className="big-num" style={{ color: 'var(--gold-hot)' }}>{fmt(kill.net)}</div>
            <span className="text-dim" style={{ fontSize: '0.78rem' }}>сердечный {ROMAN[kill.heartRank]} + туша</span>
          </Ornate>
          <Ornate style={{ padding: '1.1rem' }} color="var(--ember)" corner={32}>
            <div className="eyebrow" style={{ margin: 0 }}>Дойка + забой потом</div>
            <div className="big-num">{fmt(farm.total)}</div>
            <span className="text-dim" style={{ fontSize: '0.78rem' }}>
              сердце сядет до {ROMAN[farm.endHeart.heartRank]} · ×{res.ratio} к забою
            </span>
          </Ornate>
        </div>

        <div className="scales-bar">
          <div className="sb-milk" style={{ flexGrow: milkShare }}>ДОИТЬ {fmt(farm.total)}</div>
          <div className="sb-kill" style={{ flexGrow: 100 - milkShare }}>УБИТЬ {fmt(kill.net)}</div>
        </div>

        <div className="framed" style={{ padding: '1.2rem 1.4rem' }}>
          <Chart farm={farm} kill={kill} />
          <div className="row" style={{ gap: '1.2rem', marginTop: '0.6rem', fontSize: '0.76rem' }}>
            <span className="text-dim"><i style={{ display: 'inline-block', width: 14, height: 2, background: 'var(--ember)', verticalAlign: 'middle' }} /> накопленный доход дойки</span>
            <span className="text-dim"><i style={{ display: 'inline-block', width: 14, height: 2, background: 'var(--gold-hot)' }} /> забой сегодня</span>
            {farm.drops.length > 0 && <span className="text-dim"><i style={{ display: 'inline-block', width: 2, height: 12, background: 'var(--blood)', verticalAlign: 'middle' }} /> исток сел на ранг</span>}
          </div>
        </div>

        <div className={res.ratio >= 1.05 ? 'framed' : 'muted-box'} style={{ padding: '1.1rem 1.3rem', borderColor: res.ratio >= 1.05 ? 'var(--storm-deep)' : 'var(--gold-deep)' }}>
          <b style={{ fontFamily: 'var(--font-title)', color: res.ratio >= 1.05 ? 'var(--storm-hot)' : 'var(--gold-hot)' }}>
            <Icon name="scales" size={16} /> {res.verdict}
          </b>
          {res.breakEven && (
            <div className="text-dim" style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>
              Дойка догоняет забой на <b className="text-ember">{res.breakEven}-й неделе</b> — до этого дракон в клетке
              стоит дороже, чем приносит.
            </div>
          )}
        </div>

        <div className="grid grid-2" style={{ gap: '0.8rem' }}>
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.6rem', fontSize: '1rem' }}>
              <Icon name="crystal" size={16} style={{ color: el.color }} /> Что снято
            </h3>
            <div className="stack" style={{ gap: '0.4rem' }}>
              {Object.entries(farm.byRank).sort((a, b) => b[0] - a[0]).map(([r, n]) => (
                <div key={r} className="row-between" style={{ fontSize: '0.85rem' }}>
                  <span><Crystal size={13} color={el.color} pulse={false} /> камень {ROMAN[r]} × {n}</span>
                  <span className="mono text-dim">{fmt(priceOf(+r, el.mult) * n)} ск.</span>
                </div>
              ))}
              <div className="row-between" style={{ fontSize: '0.85rem', paddingTop: '0.4rem', borderTop: '1px solid var(--iron-dim)' }}>
                <span className="text-dim">из них с изъяном</span>
                <span className="mono" style={{ color: farm.crackedShare > 0.4 ? 'var(--blood)' : 'var(--bone-dim)' }}>
                  {Math.round(farm.crackedShare * 100)}% (вдвое дешевле)
                </span>
              </div>
              <div className="row-between" style={{ fontSize: '0.85rem' }}>
                <span className="text-dim">валом</span><span className="mono">{fmt(farm.gross)} ск.</span>
              </div>
              <div className="row-between" style={{ fontSize: '0.85rem' }}>
                <span className="text-dim">налог Дома</span><span className="mono" style={{ color: 'var(--blood)' }}>−{fmt(farm.tax)}</span>
              </div>
              <div className="row-between" style={{ fontSize: '0.85rem' }}>
                <span className="text-dim">корм и охрана</span><span className="mono" style={{ color: 'var(--blood)' }}>−{fmt(farm.upkeep)}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.6rem', fontSize: '1rem' }}>
              <Icon name="warning" size={16} style={{ color: 'var(--blood)' }} /> Что это стоит дракону
            </h3>
            <div className="stack" style={{ gap: '0.5rem', fontSize: '0.85rem' }}>
              <div className="row-between">
                <span className="text-dim">Ранг в начале / в конце</span>
                <span className="mono">{ROMAN[farm.dragonRankStart]} → <b style={{ color: farm.dragonRankEnd < farm.dragonRankStart ? 'var(--blood)' : 'var(--bone)' }}>{ROMAN[farm.dragonRankEnd]}</b></span>
              </div>
              <div className="row-between">
                <span className="text-dim">Ненависть</span>
                <span className="mono" style={{ color: farm.hatred >= 10 ? 'var(--blood)' : 'var(--bone)' }}>{farm.hatred}</span>
              </div>
              <div className="row-between">
                <span className="text-dim">Шанс срыва за срок</span>
                <span className="mono" style={{ color: farm.incident > 0.5 ? 'var(--blood)' : 'var(--bone)' }}>{Math.round(farm.incident * 100)}%</span>
              </div>
              {farm.drops.length > 0 ? (
                <div className="muted-box" style={{ padding: '0.6rem 0.7rem', fontSize: '0.8rem' }}>
                  <span className="text-dim">
                    Исток садится на {farm.drops.map((d) => `${d.week}-й неделе (до ${ROMAN[d.to]})`).join(', ')}.
                    {farm.dragonRankEnd <= 2 && farm.dragonRankStart >= 3 && ' К концу срока он забудет слова. Своё имя — последним.'}
                  </span>
                </div>
              ) : (
                <div className="muted-box" style={{ padding: '0.6rem 0.7rem', fontSize: '0.8rem' }}>
                  <span className="text-dim">За этот срок исток не садится: ресурса ({HEART_POOL.perRank * farm.dragonRankStart} съёмов) хватает.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="muted-box" style={{ fontSize: '0.82rem' }}>
          <b className="text-ember"><Icon name="dice" size={15} /> Риск за столом.</b> <span className="text-dim">{RISK.text}</span>
        </div>
      </div>
    </div>
  )
}

/* ================= ГРАФИК ================= */
function Chart({ farm, kill }) {
  const W = 620, H = 220, P = 34
  const pts = farm.timeline
  if (!pts.length) return null
  const maxY = Math.max(kill.net, ...pts.map((p) => p.net), 1)
  const minY = Math.min(0, ...pts.map((p) => p.net))
  const span = maxY - minY || 1
  const x = (w) => P + ((w - 1) / Math.max(1, pts.length - 1)) * (W - P - 12)
  const y = (v) => H - P - ((v - minY) / span) * (H - P - 16)

  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.week).toFixed(1)} ${y(p.net).toFixed(1)}`).join(' ')
  const area = `${line} L${x(pts[pts.length - 1].week).toFixed(1)} ${y(minY < 0 ? 0 : minY).toFixed(1)} L${x(1).toFixed(1)} ${y(minY < 0 ? 0 : minY).toFixed(1)} Z`

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Накопленный доход дойки по неделям">
      <defs>
        <linearGradient id="chgrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--ember)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--ember)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* сетка */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const v = minY + span * t
        return (
          <g key={t}>
            <line className="ch-grid" x1={P} y1={y(v)} x2={W - 12} y2={y(v)} strokeOpacity={t === 0 ? 0.6 : 0.25} />
            <text x={P - 6} y={y(v) + 3} textAnchor="end">{Math.round(v / 100) / 10}к</text>
          </g>
        )
      })}

      {/* падение ранга */}
      {farm.drops.map((d) => (
        <line key={d.week} className="ch-drop" x1={x(d.week)} y1={16} x2={x(d.week)} y2={H - P} />
      ))}

      <path className="ch-area" d={area} />
      <path className="ch-line" d={line} />
      <line className="ch-kill" x1={P} y1={y(kill.net)} x2={W - 12} y2={y(kill.net)} />
      <text x={W - 14} y={y(kill.net) - 6} textAnchor="end" fill="var(--gold-hot)">забой сегодня</text>

      {[1, Math.round(pts.length / 2), pts.length].map((w) => (
        <text key={w} x={x(w)} y={H - P + 16} textAnchor="middle">{w} нед</text>
      ))}
    </svg>
  )
}

/* ================= РЕЖИМЫ ================= */
function Modes() {
  return (
    <div className="stack" style={{ gap: '1.4rem' }}>
      <div className="grid grid-2">
        {HARVEST_MODES.map((m) => (
          <div key={m.key} className="card" style={{ borderLeft: `4px solid ${m.color}` }}>
            <div className="row-between" style={{ marginBottom: '0.4rem' }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: m.color }}>{m.name}</h3>
              <div className="row" style={{ gap: '0.3rem' }}>
                <span className="chip">ранг {m.rankShift === 0 ? '= дракона' : 'дракона −1'}</span>
                <span className="chip chip-ember">износ ×{m.wear}</span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{m.text}</p>
            <div className="muted-box" style={{ fontSize: '0.83rem' }}>
              <b className="text-ember">Цена.</b> <span className="text-dim">{m.cost}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2" style={{ gap: '1.2rem' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Что даёт дракон какого ранга</h3>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr><th>Дракон</th><th>Съём/нед</th><th>Выкладка</th><th>Сердечный</th><th>Ресурс</th></tr>
              </thead>
              <tbody>
                {YIELD_TABLE.map((r) => (
                  <tr key={r.rank}>
                    <td><b className="text-ember">{r.roman}</b> · {RANKS.find((x) => x.num === r.rank)?.name}</td>
                    <td className="mono">{ROMAN[r.weekly]} <span className="text-dim">({r.weeklyPrice} ск.)</span></td>
                    <td className="mono">{ROMAN[r.full]}</td>
                    <td className="mono" style={{ color: 'var(--gold-hot)' }}>{ROMAN[r.heart]} <span className="text-dim">({fmt(r.heartPrice)} ск.)</span></td>
                    <td className="mono text-dim">{r.pool} съёмов</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-dim" style={{ fontSize: '0.82rem', marginTop: '0.6rem' }}>{HEART_POOL.text}</p>
          <div className="muted-box" style={{ borderColor: 'var(--necro-deep)', fontSize: '0.86rem' }}>
            <b style={{ color: 'var(--necro)' }}><Icon name="skull" size={15} /> Не только про камни.</b>
            <span className="text-dim"> {HEART_POOL.cruel}</span>
          </div>
        </div>

        <div className="stack">
          <div>
            <h3 style={{ fontFamily: 'var(--font-title)' }}>Забой</h3>
            <div className="stack" style={{ gap: '0.5rem' }}>
              {[['Сердечный камень', KILL.heartRule], ['Как вырезают', KILL.cut], ['Туша', KILL.carcassNote], ['Если умер сам', KILL.ashNote]].map(([t, d]) => (
                <div key={t} className="muted-box" style={{ fontSize: '0.85rem' }}>
                  <b className="text-ember">{t}.</b> <span className="text-dim">{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: 'var(--font-title)' }}>Ненависть и срыв</h3>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Ненависть</th><th>Срыв/нед</th><th>Что происходит</th></tr></thead>
                <tbody>
                  {RISK.table.map((r) => (
                    <tr key={r.hate}>
                      <td className="mono">{r.hate}</td>
                      <td className="mono text-ember">{r.chance}</td>
                      <td className="text-dim">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-dim" style={{ fontSize: '0.82rem', marginTop: '0.5rem' }}>{RISK.escape}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Правила одной строкой</h3>
        <div className="grid grid-2">
          {FURNACE_RULES.map(([t, d]) => (
            <div key={t} className="card">
              <h4 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.2rem', color: 'var(--ember-hot)' }}>{t}</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ================= ЗАКОН ДЕСЯТИ ================= */
function TenLaw() {
  const [rank, setRank] = useState(2)
  const lower = Math.max(0, rank - 1)
  const massCost = RANK_PRICES[lower] * 10
  const direct = RANK_PRICES[rank]

  return (
    <div className="stack" style={{ gap: '1.4rem' }}>
      <div className="grid grid-2" style={{ gap: '2rem', alignItems: 'center' }}>
        <div>
          <span className="eyebrow">{TEN_LAW.title}</span>
          <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>Десять по массе, четыре по цене</h2>
          <p className="text-dim dropcap">{TEN_LAW.rule}</p>
          <p className="text-dim">{TEN_LAW.price}</p>
          <div className="muted-box" style={{ borderColor: 'var(--border-hot)', fontSize: '0.88rem' }}>
            <b className="text-ember">Отсюда весь рынок.</b> <span className="text-dim">{TEN_LAW.why}</span>
          </div>
          <div className="muted-box" style={{ marginTop: '0.6rem', fontSize: '0.88rem' }}>
            <b className="text-ember">Обратно не работает.</b> <span className="text-dim">{TEN_LAW.fission}</span>
          </div>
        </div>

        <Ornate style={{ padding: '1.6rem' }} color="var(--gold)" corner={40}>
          <div className="field" style={{ marginBottom: '1rem' }}>
            <label>Считаем камень ранга <b className="text-ember">{ROMAN[rank]}</b></label>
            <input type="range" min="1" max="6" value={rank} onChange={(e) => setRank(+e.target.value)} />
          </div>

          <div className="row" style={{ gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {Array.from({ length: 10 }, (_, i) => <Crystal key={i} size={18} color="var(--storm-hot)" pulse={false} />)}
            <span style={{ fontSize: '1.4rem', color: 'var(--bone-faint)', margin: '0 0.3rem' }}>=</span>
            <Crystal size={34} color="var(--gold-hot)" />
          </div>

          <div className="stack" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
            <div className="row-between">
              <span className="text-dim">10 камней ранга {ROMAN[lower]} стоят</span>
              <span className="mono" style={{ color: 'var(--storm-hot)' }}>{fmt(massCost)} ск.</span>
            </div>
            <div className="row-between">
              <span className="text-dim">1 камень ранга {ROMAN[rank]} стоит</span>
              <span className="mono" style={{ color: 'var(--gold-hot)' }}>{fmt(direct)} ск.</span>
            </div>
            <div className="row-between" style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--iron-dim)' }}>
              <span className="text-dim">переплата за дробность</span>
              <span className="mono text-ember">×{(massCost / direct).toFixed(1)}</span>
            </div>
          </div>
        </Ornate>
      </div>

      <div className="framed" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>
          <Icon name="anvil" size={18} /> Шихтовка: сплавить мелочь в ранг
        </h3>
        <div className="grid grid-2" style={{ gap: '1rem' }}>
          <div className="muted-box" style={{ fontSize: '0.88rem' }}>
            <b className="text-ember">Как.</b> <span className="text-dim">{FUSION.text}</span>
            <div style={{ marginTop: '0.5rem' }}><b className="text-ember">Провал.</b> <span className="text-dim">{FUSION.fail}</span></div>
          </div>
          <div className="muted-box" style={{ fontSize: '0.88rem' }}>
            <b className="text-ember">Считать деньги бессмысленно.</b> <span className="text-dim">{FUSION.math}</span>
            <div style={{ marginTop: '0.5rem' }}><b className="text-gold">Исключение.</b> <span className="text-dim">{FUSION.exception}</span></div>
          </div>
        </div>
      </div>

      <div className="muted-box">
        <b className="text-ember"><Icon name="coin" size={16} /> Где это в правилах.</b>
        <span className="text-dim"> Цены и модификаторы — на странице <Link to="/kristally">Кристаллы</Link>,
          металл и сплавы — в <Link to="/plavilnya">Плавильне</Link>, а что происходит с камнем в момент каста —
          на странице <Link to="/krugi">Круги</Link>.</span>
      </div>
    </div>
  )
}

/* ================= СЛУЧАИ ================= */
function Cases() {
  return (
    <div className="grid grid-2">
      {CASES.map((c) => {
        const r = compare(c.setup)
        const el = ELEMENTS.find((e) => e.key === c.setup.elementKey)
        return (
          <Ornate key={c.name} style={{ padding: '1.4rem' }} color={el.color} corner={36}>
            <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <Crystal size={26} color={el.color} />
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: el.color }}>{c.name}</h3>
                <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>
                  дракон {ROMAN[c.setup.rank]} · {c.setup.weeks} нед · {HARVEST_MODES.find((m) => m.key === c.setup.mode)?.name.toLowerCase()}
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{c.hook}</p>
            <div className="scales-bar" style={{ marginBottom: '0.6rem' }}>
              <div className="sb-milk" style={{ flexGrow: Math.max(6, Math.min(94, (r.farm.total / Math.max(1, r.farm.total + r.kill.net)) * 100)) }}>
                {fmt(r.farm.total)}
              </div>
              <div className="sb-kill" style={{ flexGrow: Math.max(6, 100 - (r.farm.total / Math.max(1, r.farm.total + r.kill.net)) * 100) }}>
                {fmt(r.kill.net)}
              </div>
            </div>
            <div className="muted-box" style={{ fontSize: '0.83rem' }}>
              <b className="text-ember">Итог.</b> <span className="text-dim">{r.verdict}</span>
              {r.farm.drops.length > 0 && (
                <div style={{ marginTop: '0.3rem' }} className="text-dim">
                  Ранг: {ROMAN[r.farm.dragonRankStart]} → {ROMAN[r.farm.dragonRankEnd]}, Ненависть {r.farm.hatred}.
                </div>
              )}
            </div>
          </Ornate>
        )
      })}
    </div>
  )
}
