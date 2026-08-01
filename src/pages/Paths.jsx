import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  TREES, TREE_BY_KEY, TIERS, SIDES, AXES, AXIS_KEYS, AXIS_MAX, WEIGHT_MAX,
  nodesAt, nodeById, childrenOf, chainOf, fullChains, powerOf, profileOf, threatOf,
  PATH_RULES, PATH_INTRO,
} from '../data/paths.js'
import Icon from '../components/Icon.jsx'
import { PageCrest, Ornate } from '../components/Ornaments.jsx'
import { usePersist } from '../lib/storage.js'

const TABS = [
  { key: 'tree', icon: 'compassTool', label: 'Дерево' },
  { key: 'compare', icon: 'chart', label: 'Сравнение путей' },
  { key: 'rules', icon: 'scroll', label: 'Правила ярусов' },
]

/* Колонка каждого узла: 2 колонки на 3-м ярусе, 4 — дальше */
function columnsOf(tree) {
  const cols = new Map()
  const l3 = nodesAt(tree, 3)
  l3.forEach((n, i) => cols.set(n.id, i))
  let c = 0
  for (const p of l3) for (const kid of childrenOf(tree, p.id)) cols.set(kid.id, c++)
  for (const lvl of [10, 14, 18]) for (const n of nodesAt(tree, lvl)) cols.set(n.id, cols.get(n.parent))
  return cols
}

export default function Paths() {
  const [tab, setTab] = useState('tree')
  const [treeKey, setTreeKey] = useState('voin')
  const [picks, setPicks] = usePersist('paths', {})
  const [level, setLevel] = useState(20)

  const tree = TREE_BY_KEY[treeKey]

  return (
    <main className="page">
      <PageCrest
        eyebrow="Часть XIII · развилки"
        sub="На третьем уровне каждый класс раскалывается надвое: Крыло — за драконов, Крюк — против. Дальше ярусы 6, 10, 14 и 18 ведут ветку до конца, и ветки не сходятся. Выберите узел — дерево пересчитает мощность билда и покажет, во что персонаж превращается к легенде."
      >Пути</PageCrest>

      {/* выбор класса */}
      <div className="row" style={{ gap: '0.35rem', justifyContent: 'center', marginBottom: '1.2rem' }}>
        {TREES.map((t) => (
          <button
            key={t.key}
            className={`pill ${treeKey === t.key ? 'active' : ''}`}
            style={treeKey === t.key ? { color: t.color, borderColor: t.color } : undefined}
            onClick={() => setTreeKey(t.key)}
          >
            <Icon name={t.icon} size={14} /> {t.name}
          </button>
        ))}
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <Icon name={t.icon} size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'tree' && (
        <TreeView
          tree={tree}
          picked={picks[tree.key] || null}
          onPick={(id) => setPicks((p) => ({ ...p, [tree.key]: p[tree.key] === id ? null : id }))}
          level={level}
          setLevel={setLevel}
        />
      )}
      {tab === 'compare' && <CompareView tree={tree} />}
      {tab === 'rules' && <RulesView />}
    </main>
  )
}

/* ================= ДЕРЕВО ================= */
function TreeView({ tree, picked, onPick, level, setLevel }) {
  const [hover, setHover] = useState(null)
  const cols = useMemo(() => columnsOf(tree), [tree])

  const activeId = hover || picked
  const chain = activeId ? chainOf(tree, activeId) : []
  const chainIds = new Set(chain.map((n) => n.id))
  const power = powerOf(tree, chain, level)
  const prof = profileOf(power)
  const threat = threatOf(power.weight)
  const detail = activeId ? nodeById(tree, activeId) : null
  const side = detail ? SIDES[detail.side] : null

  const rowNodes = (lvl) => nodesAt(tree, lvl).slice().sort((a, b) => cols.get(a.id) - cols.get(b.id))
  const centers2 = [100, 300]
  const centers4 = [50, 150, 250, 350]

  return (
    <div className="grid grid-tree" style={{ gap: '1.3rem' }}>
      {/* --- ДЕРЕВО --- */}
      <div className="stack" style={{ gap: '0.5rem' }}>
        <div className="row-between" style={{ marginBottom: '0.2rem' }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', color: tree.color }}>
              <Icon name={tree.icon} size={22} /> {tree.name}
            </h2>
            <span className="mono text-dim" style={{ fontSize: '0.74rem' }}>{tree.tag}</span>
          </div>
          <div className="row" style={{ gap: '0.5rem' }}>
            {Object.values(SIDES).filter((s) => s.key !== 'core').map((s) => (
              <span key={s.key} className="chip" style={{ color: s.color, borderColor: s.color }}>
                <Icon name={s.icon} size={12} /> {s.name} — {s.full.toLowerCase()}
              </span>
            ))}
          </div>
        </div>

        <p className="text-dim" style={{ fontSize: '0.9rem', margin: '0 0 0.4rem' }}>{tree.intro}</p>

        <div className="tree">
          {/* ярус 3 */}
          <TierLabel tier={TIERS[0]} />
          <div className="tree-row cols2">
            {rowNodes(3).map((n) => (
              <NodeCard key={n.id} n={n} tree={tree} on={chainIds.has(n.id)} dim={activeId && !chainIds.has(n.id)}
                level={level} onPick={onPick} setHover={setHover} picked={picked} />
            ))}
          </div>

          {/* развилка 3 → 6 */}
          <svg className="tree-link" viewBox="0 0 400 46" preserveAspectRatio="none">
            {rowNodes(6).map((n) => {
              const px = centers2[cols.get(n.parent)]
              const cx = centers4[cols.get(n.id)]
              return (
                <path key={n.id} vectorEffect="non-scaling-stroke"
                  className={chainIds.has(n.id) ? 'on' : ''}
                  d={`M${px} 0 V16 H${cx} V46`} />
              )
            })}
          </svg>

          <TierLabel tier={TIERS[1]} />
          <div className="tree-row cols4">
            {rowNodes(6).map((n) => (
              <NodeCard key={n.id} n={n} tree={tree} on={chainIds.has(n.id)} dim={activeId && !chainIds.has(n.id)}
                level={level} onPick={onPick} setHover={setHover} picked={picked} />
            ))}
          </div>

          {[10, 14, 18].map((lvl, i) => (
            <div key={lvl}>
              <svg className="tree-link" viewBox="0 0 400 40" preserveAspectRatio="none">
                {rowNodes(lvl).map((n) => (
                  <path key={n.id} vectorEffect="non-scaling-stroke"
                    className={chainIds.has(n.id) ? 'on' : ''}
                    d={`M${centers4[cols.get(n.id)]} 0 V40`} />
                ))}
              </svg>
              <TierLabel tier={TIERS[i + 2]} />
              <div className="tree-row cols4">
                {rowNodes(lvl).map((n) => (
                  <NodeCard key={n.id} n={n} tree={tree} on={chainIds.has(n.id)} dim={activeId && !chainIds.has(n.id)}
                    level={level} onPick={onPick} setHover={setHover} picked={picked} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- ПАНЕЛЬ --- */}
      <div className="stack" style={{ gap: '0.9rem', position: 'sticky', top: '76px' }}>
        <div className="card">
          <div className="field">
            <label>Уровень персонажа: <b className="text-ember">{level}</b></label>
            <input type="range" min="3" max="20" value={level} onChange={(e) => setLevel(+e.target.value)} />
            <span className="text-dim" style={{ fontSize: '0.74rem' }}>
              Считаются только узлы, до которых он дорос: {power.taken.length} из 5.
            </span>
          </div>
        </div>

        {detail ? (
          <Ornate style={{ padding: '1.2rem' }} color={side.color} corner={34}>
            <div className="row" style={{ gap: '0.6rem', alignItems: 'center', marginBottom: '0.4rem' }}>
              <span className="chip" style={{ color: side.color, borderColor: side.color }}>
                <Icon name={side.icon} size={12} /> {side.name}
              </span>
              <span className="chip">уровень {detail.lvl}</span>
            </div>
            <h3 style={{ margin: '0 0 0.15rem', fontFamily: 'var(--font-display)', color: side.color }}>{detail.name}</h3>
            <div className="mono text-dim" style={{ fontSize: '0.72rem', marginBottom: '0.5rem' }}>{detail.tag}</div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-soft)' }}>{detail.text}</p>
            {!picked && <div className="text-dim" style={{ fontSize: '0.74rem', marginTop: '0.6rem' }}>Кликните, чтобы закрепить путь.</div>}
          </Ornate>
        ) : (
          <div className="muted-box">
            <span className="text-dim" style={{ fontSize: '0.88rem' }}>
              Наведите на узел, чтобы посмотреть фишку, и кликните, чтобы собрать путь целиком.
              Выбор сохраняется в браузере.
            </span>
          </div>
        )}

        <div className="framed" style={{ padding: '1.1rem' }}>
          <div className="row-between" style={{ marginBottom: '0.4rem' }}>
            <span className="eyebrow" style={{ margin: 0 }}>Мощность билда</span>
            <span className="mono" style={{ fontSize: '0.72rem', color: threat.color }}>{threat.name}</span>
          </div>

          <Radar power={power} tree={tree} color={activeId ? SIDES[detail.side].color : 'var(--iron-light)'} />

          <div className="stack" style={{ gap: '0.4rem', marginTop: '0.6rem' }}>
            {AXES.map((a) => (
              <div key={a.key}>
                <div className="row-between" style={{ fontSize: '0.74rem', marginBottom: '0.15rem' }}>
                  <span className="text-dim"><Icon name={a.icon} size={12} style={{ color: a.color }} /> {a.name}</span>
                  <span className="mono" style={{ color: a.color }}>{power[a.key]}</span>
                </div>
                <div className="axbar" style={{ color: a.color }}>
                  <i style={{ width: `${Math.min(100, (power[a.key] / (AXIS_MAX[a.key] || 1)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="row-between" style={{ marginTop: '0.8rem', paddingTop: '0.7rem', borderTop: '1px solid var(--iron-dim)' }}>
            <div>
              <div className="mono text-dim" style={{ fontSize: '0.68rem' }}>БОЕВОЙ ВЕС</div>
              <div className="big-num" style={{ fontSize: '1.6rem' }}>{power.weight}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono text-dim" style={{ fontSize: '0.68rem' }}>ПРОФИЛЬ</div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '1rem' }}>{prof.label}</div>
            </div>
          </div>

          <p className="text-dim" style={{ fontSize: '0.78rem', margin: '0.6rem 0 0' }}>{prof.verdict}</p>
          <div className="muted-box" style={{ marginTop: '0.5rem', padding: '0.55rem 0.7rem', fontSize: '0.78rem' }}>
            <b style={{ color: threat.color }}>{threat.name}.</b> <span className="text-dim">{threat.text}</span>
          </div>
        </div>

        {chain.length > 0 && (
          <div className="card">
            <div className="eyebrow" style={{ margin: '0 0 0.5rem' }}>Путь целиком</div>
            <div className="stack" style={{ gap: '0.3rem' }}>
              {chain.map((n) => (
                <div key={n.id} className="row-between" style={{ fontSize: '0.82rem', opacity: n.lvl > level ? 0.4 : 1 }}>
                  <span><span className="mono text-dim">{n.lvl}</span> {n.name}</span>
                  <span className="mono text-dim">{AXIS_KEYS.reduce((s, k) => s + n.power[k], 0)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function TierLabel({ tier }) {
  return (
    <div className="row" style={{ gap: '0.6rem', margin: '0.2rem 0 0.4rem' }}>
      <span className="mono" style={{ fontSize: '0.66rem', letterSpacing: '0.2em', color: 'var(--ember)', textTransform: 'uppercase' }}>
        {tier.lvl} · {tier.name}
      </span>
      <span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, var(--iron-dim), transparent)' }} />
    </div>
  )
}

function NodeCard({ n, tree, on, dim, level, onPick, setHover, picked }) {
  const side = SIDES[n.side]
  return (
    <button
      className={`tree-node ${on ? 'on' : ''} ${dim ? 'off' : ''}`}
      style={{ '--node-color': side.color, opacity: n.lvl > level ? 0.45 : undefined }}
      onClick={() => onPick(n.id)}
      onMouseEnter={() => setHover(n.id)}
      onMouseLeave={() => setHover(null)}
    >
      <span className="tn-lvl">
        <Icon name={side.icon} size={11} style={{ color: side.color }} /> ур. {n.lvl}
      </span>
      <span className="tn-name">{n.name}</span>
      <span className="tn-tag">{n.tag}</span>
      {picked === n.id && <span className="tn-mark"><Icon name="pin" size={13} /></span>}
    </button>
  )
}

/* ================= РАДАР ================= */
function Radar({ power, tree, color }) {
  const R = 76, C = 100
  const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length
  const at = (i, v) => [C + R * v * Math.cos(ang(i)), C + R * v * Math.sin(ang(i))]

  const ghost = useMemo(() => {
    const chains = fullChains(tree)
    const avg = {}
    for (const k of AXIS_KEYS) avg[k] = chains.reduce((s, c) => s + powerOf(tree, c)[k], 0) / chains.length
    return avg
  }, [tree])

  const poly = (vals) =>
    AXES.map((a, i) => at(i, Math.min(1.05, (vals[a.key] || 0) / (AXIS_MAX[a.key] || 1))).map((v) => v.toFixed(1)).join(',')).join(' ')

  return (
    <svg className="radar" viewBox="0 0 200 200" width="100%" height="200" style={{ color }}>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <polygon key={t} className="rd-grid" points={AXES.map((_, i) => at(i, t).map((v) => v.toFixed(1)).join(',')).join(' ')} strokeOpacity={t === 1 ? 0.6 : 0.25} />
      ))}
      {AXES.map((_, i) => {
        const [x, y] = at(i, 1)
        return <line key={i} className="rd-axis" x1={C} y1={C} x2={x} y2={y} />
      })}
      <polygon className="rd-ghost" points={poly(ghost)} />
      <polygon className="rd-shape" points={poly(power)} />
      {AXES.map((a, i) => {
        const [x, y] = at(i, 1.24)
        return (
          <text key={a.key} x={x} y={y + 3} textAnchor={x > C + 6 ? 'start' : x < C - 6 ? 'end' : 'middle'} fill={a.color}>
            {a.name}
          </text>
        )
      })}
    </svg>
  )
}

/* ================= СРАВНЕНИЕ ================= */
function CompareView({ tree }) {
  const chains = useMemo(() => fullChains(tree), [tree])
  const data = chains.map((c) => ({ chain: c, power: powerOf(tree, c), leaf: c[c.length - 1] }))
  const maxWeight = Math.max(...data.map((d) => d.power.weight))

  return (
    <div className="stack" style={{ gap: '1.2rem' }}>
      <p className="text-dim" style={{ margin: 0 }}>
        Четыре законченных пути {tree.name.toLowerCase()}а на 18-м уровне. Числа сравнивают билды между собой,
        а не обещают равенство: разрыв в 10–15% нормален, разрыв вдвое — повод подкрутить сцены, а не лист персонажа.
      </p>

      <div className="grid grid-4" style={{ gap: '0.8rem' }}>
        {data.map((d) => {
          const side = SIDES[d.leaf.side]
          const prof = profileOf(d.power)
          const threat = threatOf(d.power.weight)
          return (
            <div key={d.leaf.id} className="card" style={{ borderTop: `3px solid ${side.color}` }}>
              <div className="row" style={{ gap: '0.4rem', marginBottom: '0.3rem' }}>
                <span className="chip" style={{ color: side.color, borderColor: side.color }}>
                  <Icon name={side.icon} size={11} /> {side.name}
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.1rem', fontFamily: 'var(--font-title)', fontSize: '1rem' }}>{d.leaf.name}</h3>
              <div className="mono text-dim" style={{ fontSize: '0.68rem', marginBottom: '0.6rem' }}>
                {d.chain.map((n) => n.name).join(' → ')}
              </div>

              <div className="stack" style={{ gap: '0.3rem', marginBottom: '0.7rem' }}>
                {AXES.map((a) => (
                  <div key={a.key}>
                    <div className="row-between" style={{ fontSize: '0.68rem' }}>
                      <span className="text-dim">{a.name}</span>
                      <span className="mono" style={{ color: a.color }}>{d.power[a.key]}</span>
                    </div>
                    <div className="axbar" style={{ color: a.color, height: 5 }}>
                      <i style={{ width: `${Math.min(100, (d.power[a.key] / (AXIS_MAX[a.key] || 1)) * 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="row-between" style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--iron-dim)' }}>
                <div>
                  <div className="mono text-dim" style={{ fontSize: '0.62rem' }}>ВЕС</div>
                  <div className="mono" style={{ fontSize: '1.3rem', color: d.power.weight === maxWeight ? 'var(--gold-hot)' : 'var(--bone)' }}>
                    {d.power.weight}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono text-dim" style={{ fontSize: '0.62rem' }}>ПРОФИЛЬ</div>
                  <div style={{ fontFamily: 'var(--font-title)', fontSize: '0.82rem' }}>{prof.label}</div>
                  <div className="mono" style={{ fontSize: '0.66rem', color: threat.color }}>{threat.name}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Все классы: вес сильнейшего пути</h3>
        <div className="stack" style={{ gap: '0.45rem' }}>
          {TREES.map((t) => {
            const best = Math.max(...fullChains(t).map((c) => powerOf(t, c).weight))
            return (
              <div key={t.key} className="row" style={{ gap: '0.8rem' }}>
                <span style={{ width: 130, fontFamily: 'var(--font-title)', fontSize: '0.86rem', color: t.key === tree.key ? t.color : 'var(--bone-dim)' }}>
                  <Icon name={t.icon} size={13} /> {t.name}
                </span>
                <div className="axbar" style={{ flex: 1, color: t.color }}>
                  <i style={{ width: `${(best / WEIGHT_MAX) * 100}%` }} />
                </div>
                <span className="mono text-dim" style={{ width: 34, textAlign: 'right', fontSize: '0.8rem' }}>{best}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ================= ПРАВИЛА ================= */
function RulesView() {
  return (
    <div className="stack" style={{ gap: '1.4rem' }}>
      <div className="muted-box" style={{ borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="scroll" size={16} /> Зачем так медленно.</b>
        <span className="text-dim"> {PATH_INTRO}</span>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {TIERS.map((t, i) => (
          <div key={t.lvl} className="card forged" style={{ textAlign: 'center' }}>
            <div className="big-num" style={{ color: 'var(--ember-hot)' }}>{t.lvl}</div>
            <h3 style={{ fontFamily: 'var(--font-title)', margin: '0.2rem 0 0.3rem' }}>{t.name}</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--bone-dim)' }}>{t.text}</p>
            <div className="mono text-dim" style={{ fontSize: '0.66rem', marginTop: '0.5rem' }}>
              {i === 0 ? '2 узла' : i === 1 ? '4 узла' : 'по 1 на ветку'}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        {Object.values(SIDES).filter((s) => s.key !== 'core').map((s) => (
          <Ornate key={s.key} style={{ padding: '1.4rem' }} color={s.color} corner={38}>
            <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.4rem' }}>
              <span className="ic-medallion" style={{ color: s.color, borderColor: s.color }}><Icon name={s.icon} size={24} /></span>
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', color: s.color }}>{s.name}</h3>
                <span className="mono text-dim" style={{ fontSize: '0.72rem' }}>{s.full}</span>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--bone-soft)' }}>{s.text}</p>
          </Ornate>
        ))}
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Как это ведётся за столом</h3>
        <div className="grid grid-2">
          {PATH_RULES.map(([t, d]) => (
            <div key={t} className="card">
              <h4 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.2rem', color: 'var(--ember-hot)' }}>{t}</h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-title)' }}>Оси мощности</h3>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          {AXES.map((a) => (
            <div key={a.key} className="muted-box">
              <b style={{ color: a.color }}><Icon name={a.icon} size={15} /> {a.name}</b>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.84rem', color: 'var(--bone-dim)' }}>{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="muted-box">
        <b className="text-ember"><Icon name="tools" size={16} /> Рядом.</b>
        <span className="text-dim"> Общее описание классов — на странице <Link to="/klassy">Классы</Link>,
          дары дракону-компаньону по уровням — в <Link to="/simbioz">Симбиозе</Link>,
          а фишки с чернилами и печатями подробно расписаны в <Link to="/krugi">Кругах</Link>.</span>
      </div>
    </div>
  )
}
