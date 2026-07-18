import { useState } from 'react'
import { TIERS, LOCATIONS, CREATURES, COMPLICATIONS, OMENS, LOOT } from '../data/encounters.js'
import { rollDie } from '../lib/dice.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Взвешенный выбор существа с учётом тира
function pickCreature(tier) {
  const pool = []
  CREATURES.filter((c) => c.tiers.includes(tier)).forEach((c) => {
    for (let i = 0; i < c.w; i++) pool.push(c)
  })
  return pick(pool)
}

const KIND_META = {
  dragon:   { label: 'Дракон', chip: 'chip-storm', icon: 'dragon' },
  imperial: { label: 'Империя', chip: 'chip-ember', icon: 'gear' },
  outlaw:   { label: 'Отребье', chip: 'chip-necro', icon: 'dagger' },
  folk:     { label: 'Люди края', chip: 'chip-venom', icon: 'fish' },
}

export default function Encounters() {
  const [tier, setTier] = useState(1)
  const [enc, setEnc] = useState(null)
  const [history, setHistory] = useState([])

  const generate = () => {
    const creature = pickCreature(tier)
    const e = {
      id: Date.now(),
      tier,
      location: pick(LOCATIONS),
      creature,
      complication: pick(COMPLICATIONS),
      omen: pick(OMENS),
      loot: pick(LOOT),
      d20: rollDie(20),
    }
    setEnc(e)
    setHistory((h) => [e, ...h].slice(0, 6))
  }

  const meta = enc ? KIND_META[enc.creature.kind] : null

  return (
    <main className="page">
      <PageCrest
        eyebrow="Верстак · Генератор"
        sub="Северный архипелаг — фронтир, где начнётся война. Бросьте встречу: локация, кто/что, осложнение, знамение и след. Всё выдержано в трёх арифметиках мира — Дом считает деньги, кланы считают своих, драконы считают обиды."
      >Встречи на Осколках</PageCrest>

      {/* Выбор тира */}
      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        {TIERS.map((t) => (
          <button key={t.id}
            className="card"
            style={{
              textAlign: 'left', cursor: 'pointer',
              borderColor: tier === t.id ? 'var(--ember)' : 'var(--iron-dim)',
              background: tier === t.id ? 'linear-gradient(160deg, rgba(255,106,44,0.1), var(--ash-900))' : undefined,
            }}
            onClick={() => setTier(t.id)}>
            <div className="row-between">
              <b style={{ fontFamily: 'var(--font-title)', color: tier === t.id ? 'var(--ember-hot)' : 'var(--bone)' }}>{t.name}</b>
              <span className="chip chip-ember">ур. {t.levels}</span>
            </div>
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', color: 'var(--bone-dim)' }}>{t.desc}</p>
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2rem' }} onClick={generate}>
          <Icon name="d20" size={18} /> Бросить встречу
        </button>
      </div>

      {/* Результат */}
      {!enc && (
        <div className="muted-box" style={{ textAlign: 'center', padding: '3rem' }}>
          <Icon name="compass" size={44} style={{ opacity: 0.5 }} />
          <p className="text-dim">Выберите тир опасности и бросьте встречу. Мир, который движется сам, — половина атмосферы тёмного фэнтези.</p>
        </div>
      )}

      {enc && (
        <div className="panel fade-up" style={{ padding: '1.8rem', borderColor: 'var(--border-hot)' }}>
          <div className="row-between" style={{ marginBottom: '1.2rem' }}>
            <div className="row" style={{ gap: '0.5rem' }}>
              <span className="chip chip-ember">{TIERS.find((t) => t.id === enc.tier).name}</span>
              <span className={`chip ${meta.chip}`}><Icon name={meta.icon} size={13} /> {meta.label}</span>
              {enc.creature.rank && <span className="chip chip-storm">Ранг {enc.creature.rank}</span>}
              {enc.creature.cr !== '—' && <span className="chip">CR {enc.creature.cr}</span>}
            </div>
            <button className="btn btn-sm" onClick={generate}><Icon name="refresh" size={14} /> Ещё</button>
          </div>

          <EncRow icon="pin" label="Локация" text={enc.location} />
          <EncRow icon={meta.icon} label="Встреча" text={enc.creature.t} highlight />
          <EncRow icon="warning" label="Осложнение" text={enc.complication} />
          <EncRow icon="orb" label="Знамение" text={<>{enc.omen.t} <span className="text-dim" style={{ fontSize: '0.82rem' }}>— {enc.omen.hint}</span></>} />
          <EncRow icon="coin" label="След / добыча" text={enc.loot} />

          <div className="muted-box" style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
            <b className="text-ember">Реакция (d20 = {enc.d20}):</b>{' '}
            <span className="text-dim">
              {enc.d20 <= 5 && 'Враждебно — нападёт или бежит с боем.'}
              {enc.d20 > 5 && enc.d20 <= 10 && 'Настороженно — держит дистанцию, готово к худшему.'}
              {enc.d20 > 10 && enc.d20 <= 15 && 'Нейтрально — можно говорить, если найти язык.'}
              {enc.d20 > 15 && 'Расположено — есть шанс на союз, сделку или милосердие.'}
            </span>
          </div>
        </div>
      )}

      {/* История */}
      {history.length > 1 && (
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ fontFamily: 'var(--font-title)' }}>Прошлые броски</h3>
          <div className="stack" style={{ gap: '0.4rem' }}>
            {history.slice(1).map((h) => (
              <div key={h.id} className="row" style={{ gap: '0.6rem', padding: '0.5rem 0.7rem', background: 'var(--ash-900)', borderRadius: 'var(--radius)', border: '1px solid var(--iron-dim)', fontSize: '0.85rem' }}>
                <span className={`chip ${KIND_META[h.creature.kind].chip}`}><Icon name={KIND_META[h.creature.kind].icon} size={13} /></span>
                <span className="text-dim" style={{ flex: 1 }}>{h.creature.t}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}

function EncRow({ icon, label, text, highlight }) {
  return (
    <div className="row" style={{ gap: '0.9rem', alignItems: 'flex-start', padding: '0.7rem 0', borderBottom: '1px dashed var(--iron-dim)' }}>
      <span className="ic-medallion sm"><Icon name={icon} size={20} /></span>
      <div style={{ flex: 1 }}>
        <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ember-hot)', letterSpacing: '0.12em' }}>{label.toUpperCase()}</div>
        <div style={{ marginTop: '0.15rem', fontSize: highlight ? '1.05rem' : '0.95rem', color: highlight ? 'var(--bone)' : 'var(--bone-soft)', fontFamily: highlight ? 'var(--font-title)' : undefined }}>{text}</div>
      </div>
    </div>
  )
}
