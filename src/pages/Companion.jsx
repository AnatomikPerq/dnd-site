import { usePersist } from '../lib/storage.js'
import { COMPANION_STAGES, COMPANION_MILESTONES, AIR_STANCES, BOND, BREEDS } from '../data/dragons.js'
import { Toast } from '../components/UI.jsx'
import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { WingDivider, PageCrest } from '../components/Ornaments.jsx'

const DEFAULT = {
  name: '', breed: 'Штормовые', stageIdx: 0, milestones: [], party: 3, notes: '',
}

export default function Companion() {
  const [c, setC] = usePersist('companion', DEFAULT)
  const [toast, setToast] = useState('')
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 1800) }

  const stage = COMPANION_STAGES[c.stageIdx]
  const breed = BREEDS.find((b) => b.name === c.breed)

  const toggleMilestone = (m) => {
    setC((p) => ({
      ...p,
      milestones: p.milestones.includes(m) ? p.milestones.filter((x) => x !== m) : [...p.milestones, m],
    }))
  }

  const advance = (dir) => {
    setC((p) => ({ ...p, stageIdx: Math.max(0, Math.min(COMPANION_STAGES.length - 1, p.stageIdx + dir)) }))
    flash(dir > 0 ? 'Дракон вырос!' : 'Стадия понижена')
  }

  return (
    <main className="page">
      <PageCrest
        eyebrow="Верстак · Трекер"
        sub="Дракон растёт <b className=&quot;text-ember&quot;>вехами</b>, а не опытом. Он — член отряда, а не вторая партия: держите его CR на 2–3 ниже уровня группы. Отмечайте события — данные сохраняются."
      >Дракон-компаньон</PageCrest>

      <div className="grid grid-sidebar">
        {/* Настройка */}
        <div className="stack">
          <div className="card stack">
            <div className="field">
              <label>Имя дракончика</label>
              <input value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} placeholder="Напр. Уголёк" />
            </div>
            <div className="field">
              <label>Порода</label>
              <select value={c.breed} onChange={(e) => setC({ ...c, breed: e.target.value })}>
                {BREEDS.map((b) => <option key={b.name} value={b.name}>{b.name} · {b.element}</option>)}
              </select>
            </div>
            {breed && <p className="text-dim" style={{ fontSize: '0.82rem', margin: 0 }}>{breed.look}</p>}
            <div className="field">
              <label>Средний уровень партии: <b className="text-ember">{c.party}</b></label>
              <input type="range" min="1" max="20" value={c.party} onChange={(e) => setC({ ...c, party: +e.target.value })} />
            </div>
          </div>

          <div className="muted-box">
            <b className="text-ember">Золотое правило баланса</b>
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', color: 'var(--bone-dim)' }}>
              Дракон занимает «слот» одного бойца (действует по связке, а не как отдельный герой).
              В данжах его размер — честное неудобство. Должен решать проблемы и создавать их поровну.
            </p>
          </div>
        </div>

        {/* Текущая стадия */}
        <div className="stack">
          {/* Прогресс стадий */}
          <div className="card">
            <div className="row-between" style={{ marginBottom: '1.2rem' }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>{c.name || 'Безымянный'} <span className="text-dim" style={{ fontSize: '0.7em', fontFamily: 'var(--font-body)' }}>· {stage.stage}</span></h3>
              <div className="row" style={{ gap: '0.4rem' }}>
                <button className="btn btn-sm" onClick={() => advance(-1)} disabled={c.stageIdx === 0}>◂</button>
                <button className="btn btn-sm btn-primary" onClick={() => advance(1)} disabled={c.stageIdx === COMPANION_STAGES.length - 1}>Вырасти ▸</button>
              </div>
            </div>

            {/* Дорожка стадий */}
            <div className="row" style={{ gap: 0, marginBottom: '1.5rem' }}>
              {COMPANION_STAGES.map((s, i) => (
                <div key={s.key} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                  <div style={{
                    height: 4, background: i <= c.stageIdx ? 'var(--ember)' : 'var(--iron-dim)',
                    boxShadow: i <= c.stageIdx ? '0 0 8px var(--ember)' : 'none',
                  }} />
                  <div style={{ marginTop: '0.5rem', fontSize: '1.3rem', filter: i <= c.stageIdx ? 'none' : 'grayscale(1) opacity(0.4)' }}>
                    <Icon name={['egg','dragon','wing','flame'][i]} size={24} />
                  </div>
                  <div className="mono" style={{ fontSize: '0.68rem', color: i === c.stageIdx ? 'var(--ember-hot)' : 'var(--bone-faint)' }}>{s.stage}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-2" style={{ gap: '0.8rem' }}>
              <StageStat label="Размер" value={stage.size} />
              <StageStat label="Ориентир силы" value={stage.power} />
              <StageStat label="Возможности" value={stage.abilities} full />
              <StageStat label="Обычно" value={stage.levels} />
            </div>
          </div>

          {/* Вехи */}
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Вехи роста <span className="text-dim" style={{ fontSize: '0.7em' }}>({c.milestones.length} отмечено)</span></h3>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.4rem' }}>
              {COMPANION_MILESTONES.map((m) => (
                <label key={m} className="row" style={{ gap: '0.5rem', cursor: 'pointer', padding: '0.5rem 0.7rem', background: c.milestones.includes(m) ? 'rgba(255,106,44,0.08)' : 'var(--ash-950)', borderRadius: 'var(--radius)', border: `1px solid ${c.milestones.includes(m) ? 'var(--border-hot)' : 'var(--iron-dim)'}` }}>
                  <input type="checkbox" style={{ width: 'auto' }} checked={c.milestones.includes(m)} onChange={() => toggleMilestone(m)} />
                  <span style={{ fontSize: '0.88rem', textDecoration: c.milestones.includes(m) ? 'none' : 'none' }}>{m}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="field card">
            <label>Заметки о драконе</label>
            <textarea rows={3} value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} placeholder="Характер, страхи, любимая пища, отношения с партией..." />
          </div>
        </div>
      </div>

      {/* Воздушный бой + Узы */}
      <div className="wing-sep"><WingDivider width={400} opacity={0.5} /></div>
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)' }}>Стойки воздушного боя</h3>
          <div className="stack" style={{ gap: '0.6rem' }}>
            {AIR_STANCES.map((s) => (
              <div key={s.name} className="card">
                <div className="row" style={{ gap: '0.6rem' }}>
                  <b className="text-storm" style={{ fontFamily: 'var(--font-title)', fontSize: '1.1rem' }}>{s.name}</b>
                  <span className="chip chip-storm">{s.tag}</span>
                </div>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="muted-box" style={{ marginTop: '0.8rem' }}>
            <b className="text-ember">Пикирование.</b> <span className="text-dim">Снижение 60+ фт: следующая атака с преимуществом и +2d6 урона; цель — спас Сил УС 8+бонус атаки или сбита с ног.</span>
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: 'var(--font-display)' }}>Узы (+3): побратимство</h3>
          <div className="stack" style={{ gap: '0.6rem' }}>
            {BOND.map((b) => (
              <div key={b.name} className="card" style={{ borderColor: 'rgba(232,193,74,0.3)' }}>
                <b className="text-gold" style={{ fontFamily: 'var(--font-title)' }}>{b.name}</b>
                <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Toast msg={toast} />
    </main>
  )
}

function StageStat({ label, value, full }) {
  return (
    <div className="muted-box" style={full ? { gridColumn: '1 / -1' } : undefined}>
      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ember-hot)', letterSpacing: '0.1em' }}>{label.toUpperCase()}</div>
      <div style={{ marginTop: '0.2rem', fontSize: '0.9rem' }}>{value}</div>
    </div>
  )
}
