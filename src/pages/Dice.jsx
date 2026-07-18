import { useRef, useState } from 'react'
import { AIR_STANCES } from '../data/dragons.js'
import DiceArena, { throwDice, clearDice } from '../components/DiceArena.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest, WingDivider } from '../components/Ornaments.jsx'

const DICE = [4, 6, 8, 10, 12, 20, 100]
const STANCE_ICONS = { 'Небо': 'wing', 'Вираж': 'refresh', 'Клинч': 'claw' }
const NOTATION_RE = /^\s*(\d*)\s*[dк]\s*(\d+)\s*(?:([+-])\s*(\d+))?\s*$/i

export default function Dice() {
  const [sides, setSides] = useState(20)
  const [qty, setQty] = useState(1)
  const [log, setLog] = useState([])
  const [notation, setNotation] = useState('2d6+3')
  const [mode, setMode] = useState('normal')
  const [bonus, setBonus] = useState(3)
  const [dc, setDc] = useState(12)
  const [rolling, setRolling] = useState(false)
  const pending = useRef(null)

  const pushLog = (entry) => setLog((l) => [{ ...entry, ts: Date.now() }, ...l].slice(0, 14))

  /* Физика доложила: кости легли. Считаем итог по контексту броска. */
  const onResult = ({ rolls }) => {
    setRolling(false)
    const p = pending.current
    if (!p) return
    pending.current = null

    if (p.kind === 'notation') {
      const total = rolls.reduce((s, v) => s + v, 0) + p.mod
      pushLog({ kind: 'notation', label: p.label, rolls, total })
      return
    }

    // d20-бросок с преимуществом/помехой: две кости, берём нужную
    let nat, used = rolls
    if (p.advDis && rolls.length === 2) {
      nat = p.mode === 'adv' ? Math.max(...rolls) : Math.min(...rolls)
      used = [nat]
    } else {
      nat = rolls.length === 1 ? rolls[0] : null
    }
    const sum = used.reduce((s, v) => s + v, 0)
    const total = sum + p.bonus
    pushLog({
      kind: p.kind, label: p.label, rolls, nat, total,
      crit: p.sides === 20 && nat === 20,
      fumble: p.sides === 20 && nat === 1,
      success: total >= p.dc,
    })
  }

  const throwCurrent = () => {
    if (rolling) return
    const advDis = mode !== 'normal' && sides === 20 && qty === 1
    const n = advDis ? 2 : qty
    pending.current = {
      kind: 'die', sides, bonus, dc, mode, advDis,
      label: `${advDis ? (mode === 'adv' ? '2d20 преим.' : '2d20 помеха') : `${n}d${sides}`} ${bonus >= 0 ? '+' : ''}${bonus}`,
    }
    setRolling(true)
    throwDice(`${n}d${sides}`)
  }

  const throwCheck = () => {
    if (rolling) return
    const advDis = mode !== 'normal'
    pending.current = {
      kind: 'check', sides: 20, bonus, dc, mode, advDis,
      label: `Проверка ${bonus >= 0 ? '+' : ''}${bonus} vs УС ${dc}${advDis ? (mode === 'adv' ? ' (преим.)' : ' (помеха)') : ''}`,
    }
    setRolling(true)
    throwDice(advDis ? '2d20' : '1d20')
  }

  const throwNotation = () => {
    if (rolling) return
    const m = notation.match(NOTATION_RE)
    if (!m) { pushLog({ kind: 'error', label: `${notation} — не понял нотацию` }); return }
    const q = Math.min(Math.max(+(m[1] || 1), 1), 20)
    const s = +m[2]
    const mod = m[3] ? (m[3] === '-' ? -1 : 1) * +m[4] : 0
    if (!DICE.includes(s)) { pushLog({ kind: 'error', label: `d${s} — такой кости нет на столе (d4–d100)` }); return }
    pending.current = { kind: 'notation', mod, label: `${q}d${s}${mod ? (mod > 0 ? `+${mod}` : mod) : ''}` }
    setRolling(true)
    throwDice(`${q}d${s}`)
  }

  const last = log[0]

  return (
    <main className="page">
      <PageCrest sub="Возьмите кость в ладонь и швырните на стол. Настоящая физика: кости кувыркаются, бьются о стенки и ложатся выпавшей гранью вверх. Щёлкните по столу для повторного броска.">
        Кости Фронтира
      </PageCrest>

      {/* Выбор кости и количества */}
      <div className="die-picker" style={{ marginBottom: '0.8rem' }}>
        {DICE.map((d) => (
          <button key={d} className={`die-chip ${sides === d ? 'active' : ''}`} onClick={() => setSides(d)}>
            <Icon name={d === 6 ? 'dice' : 'd20'} size={22} />
            d{d}
          </button>
        ))}
        <div className="die-chip" style={{ cursor: 'default' }}>
          <div className="row" style={{ gap: '0.35rem', alignItems: 'center' }}>
            <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше костей">−</button>
            <b className="mono" style={{ color: 'var(--ember-hot)', minWidth: '1.2em', textAlign: 'center' }}>{qty}</b>
            <button className="qty-btn" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Больше костей">+</button>
          </div>
          костей
        </div>
      </div>

      {/* СТОЛ */}
      <DiceArena onResult={onResult} onThrow={throwCurrent} height={460}>
        <div className="dice-arena-hud">
          {rolling ? (
            <span className="mono text-dim">кости в воздухе…</span>
          ) : last && last.kind !== 'error' ? (
            <span style={{ fontFamily: 'var(--font-title)', fontSize: '1.15rem' }}>
              {last.crit && <span className="text-gold">Крит! </span>}
              {last.fumble && <span style={{ color: 'var(--blood)' }}>Провал! </span>}
              {last.rolls && <span className="mono text-dim">[{last.rolls.join(' · ')}] </span>}
              Итого <b className="text-ember mono" style={{ fontSize: '1.5rem' }}>{last.total}</b>
              {(last.kind === 'die' || last.kind === 'check') && (
                <span style={{ color: last.success ? 'var(--storm-hot)' : 'var(--bone-dim)' }}>
                  {' '}({last.success ? 'успех' : 'мимо'} vs УС {dc})
                </span>
              )}
            </span>
          ) : (
            <span className="mono text-dim">щёлкните по столу — d{sides} ждёт броска</span>
          )}
        </div>
      </DiceArena>

      <div className="row" style={{ justifyContent: 'center', gap: '0.6rem', marginTop: '0.9rem' }}>
        <button className="btn btn-primary" onClick={throwCurrent} disabled={rolling}>
          <Icon name="d20" size={17} /> Бросить {qty > 1 ? `${qty}×` : ''}d{sides}
        </button>
        <button className="btn btn-ghost" onClick={() => { clearDice(); }} disabled={rolling}>
          <Icon name="close" size={14} /> Убрать кости
        </button>
      </div>

      <div className="grid grid-2" style={{ marginTop: '1.4rem', alignItems: 'start' }}>
        <div className="stack">
          <div className="pill-nav" style={{ margin: 0 }}>
            <button className={`pill ${mode === 'normal' ? 'active' : ''}`} onClick={() => setMode('normal')}>Обычный</button>
            <button className={`pill ${mode === 'adv' ? 'active' : ''}`} onClick={() => setMode('adv')}>Преимущество</button>
            <button className={`pill ${mode === 'dis' ? 'active' : ''}`} onClick={() => setMode('dis')}>Помеха</button>
          </div>

          <div className="card forged">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>
              <Icon name="target" size={18} className="text-ember" /> Проверка против УС
            </h3>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <div className="field" style={{ width: 110 }}>
                <label>Бонус</label>
                <input type="number" value={bonus} onChange={(e) => setBonus(+e.target.value)} className="mono" />
              </div>
              <div className="field" style={{ width: 110 }}>
                <label>УС (DC)</label>
                <input type="number" value={dc} onChange={(e) => setDc(+e.target.value)} className="mono" />
              </div>
              <button className="btn btn-primary" onClick={throwCheck} disabled={rolling}>
                <Icon name="d20" size={16} /> Проверить
              </button>
            </div>
            <p className="text-dim" style={{ fontSize: '0.78rem', margin: '0.6rem 0 0' }}>
              Бросает физический d20 на стол (при преимуществе/помехе — два) и сверяет с УС.
            </p>
          </div>

          <div className="card forged">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>
              <Icon name="sparkle" size={18} className="text-ember" /> Произвольный бросок
            </h3>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <div className="field" style={{ flex: 1 }}>
                <label>Нотация (3d8+2, 8d6, 1d20)</label>
                <input value={notation} onChange={(e) => setNotation(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && throwNotation()} className="mono" />
              </div>
              <button className="btn btn-primary" onClick={throwNotation} disabled={rolling}>Бросить</button>
            </div>
          </div>
        </div>

        <div className="muted-box" style={{ minHeight: 200 }}>
          <div className="row-between">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0, marginBottom: '0.6rem' }}>
              <Icon name="scroll" size={17} className="text-ember" /> Журнал бросков
            </h3>
            {log.length > 0 && (
              <button className="btn btn-sm btn-ghost" onClick={() => setLog([])}>
                <Icon name="close" size={14} /> Очистить
              </button>
            )}
          </div>
          {log.length === 0 && <p className="text-dim" style={{ fontSize: '0.85rem' }}>Пока пусто. Стол ждёт первого броска.</p>}
          <div className="stack" style={{ gap: '0.2rem' }}>
            {log.map((l, i) => (
              <div key={i} className="row-between mono" style={{ fontSize: '0.82rem', padding: '0.3rem 0', borderBottom: '1px dashed var(--iron-dim)' }}>
                <span className="text-dim">{l.label}</span>
                <span>
                  {l.rolls && <span className="text-dim">[{l.rolls.join(',')}] </span>}
                  {l.nat != null && l.rolls?.length > 1 && <span className="text-dim">нат {l.nat} → </span>}
                  <b style={{ color: logColor(l) }}>{l.total ?? '—'}</b>
                  {(l.kind === 'check' || l.kind === 'die') && (
                    l.success
                      ? <Icon name="check" size={13} style={{ color: 'var(--storm-hot)', marginLeft: 4 }} />
                      : <Icon name="close" size={13} style={{ color: 'var(--ember)', marginLeft: 4 }} />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wing-sep"><WingDivider width={420} opacity={0.5} /></div>

      <h3 style={{ fontFamily: 'var(--font-display)', textAlign: 'center' }}>Стойки воздушного боя</h3>
      <p className="text-dim" style={{ textAlign: 'center' }}>В начале хода пары «всадник + дракон» выберите стойку.</p>
      <div className="grid grid-3">
        {AIR_STANCES.map((s) => (
          <div key={s.name} className="card forged">
            <div className="row" style={{ gap: '0.7rem', alignItems: 'center' }}>
              <span className="ic-medallion sm storm"><Icon name={STANCE_ICONS[s.name] || 'wing'} size={22} /></span>
              <div>
                <b className="text-storm" style={{ fontFamily: 'var(--font-title)', fontSize: '1.1rem' }}>{s.name}</b>
                <div className="chip chip-storm" style={{ marginLeft: '0.4rem' }}>{s.tag}</div>
              </div>
            </div>
            <p style={{ margin: '0.6rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{s.text}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

function logColor(l) {
  if (l.crit) return 'var(--gold-hot)'
  if (l.fumble) return 'var(--blood)'
  if (l.kind === 'check' || l.kind === 'die') return l.success ? 'var(--storm-hot)' : 'var(--ember-hot)'
  return 'var(--ember-hot)'
}
