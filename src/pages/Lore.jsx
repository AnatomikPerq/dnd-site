import { useState } from 'react'
import { GEOGRAPHY, CONTINENTS, EPOCHS, POWERS, FACTIONS, GODS, DM_SECRETS, ACTS } from '../data/world.js'
import { Spoiler } from '../components/UI.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const SECTIONS = [
  { key: 'geo', label: 'География' },
  { key: 'world', label: 'Большой мир' },
  { key: 'history', label: 'История' },
  { key: 'empire', label: 'Империя' },
  { key: 'factions', label: 'Фракции' },
  { key: 'gods', label: 'Боги' },
  { key: 'arcs', label: 'Арки и секреты' },
]

const toneClass = { ember: 'chip-ember', storm: 'chip-storm', gold: 'chip-gold', venom: 'chip-venom', necro: 'chip-necro' }

export default function Lore() {
  const [sec, setSec] = useState('geo')
  return (
    <main className="page">
      <PageCrest
        eyebrow="Компендиум"
        sub="Суровый северный континент: фьорды, чёрные ельники, короткое лето. Его сердце — Империя Драккенфол, «Драконье Падение». Чем дальше на север, тем ближе небо драконов."
      >Мир Вардхейма</PageCrest>

      <div className="pill-nav">
        {SECTIONS.map((s) => (
          <button key={s.key} className={`pill ${sec === s.key ? 'active' : ''}`} onClick={() => setSec(s.key)}>{s.label}</button>
        ))}
      </div>

      {sec === 'geo' && (
        <div className="grid grid-auto">
          {GEOGRAPHY.map((g) => (
            <div key={g.name} className="card">
              <div className="chip chip-ember" style={{ marginBottom: '0.6rem' }}>{g.tag}</div>
              <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.4rem' }}>{g.name}</h3>
              <p style={{ margin: 0, color: 'var(--bone-dim)', fontSize: '0.9rem' }}>{g.text}</p>
            </div>
          ))}
        </div>
      )}

      {sec === 'world' && (
        <>
          <p className="text-dim" style={{ maxWidth: 760 }}>
            <b className="text-ember">Наследие Первого.</b> Когда-то люди были слабейшим видом мира.
            Потом кузнец Кальдер убил дракона, сковал из его жеоды броню и повёл двенадцать воинов
            через материк. После его смерти двенадцать разделились на три клана — и разрезали
            континент на три равных удела. Всё, что на картах, выросло из той ночи Раздела.
          </p>
          <div className="grid grid-auto">
            {CONTINENTS.map((c) => (
              <div key={c.name} className="card">
                <div className="chip chip-storm" style={{ marginBottom: '0.6rem' }}>{c.tag}</div>
                <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.4rem' }}>{c.name}</h3>
                <p style={{ margin: 0, color: 'var(--bone-dim)', fontSize: '0.9rem' }}>{c.text}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {sec === 'history' && (
        <div className="timeline">
          {EPOCHS.map((e, i) => (
            <div key={e.name} className="card" style={{ position: 'relative', marginBottom: '1rem', borderLeft: '3px solid var(--ember)' }}>
              <div className="row" style={{ gap: '0.8rem', alignItems: 'baseline' }}>
                <span className="mono text-ember" style={{ fontSize: '1.4rem' }}>{['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ'][i]}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>{e.name}</h3>
                  <span className="mono text-dim" style={{ fontSize: '0.78rem' }}>{e.when}</span>
                </div>
              </div>
              <p style={{ margin: '0.6rem 0 0', color: 'var(--bone-dim)' }}>{e.text}</p>
            </div>
          ))}
        </div>
      )}

      {sec === 'empire' && (
        <>
          <p className="text-dim" style={{ maxWidth: 720 }}>
            <b className="text-ember">Пепельный Трон.</b> Император — фигура сакральная; настоящую политику
            делают те, кто контролирует кристаллы. Трон держится на балансе сил ниже.
          </p>
          <div className="grid grid-2">
            {POWERS.map((p) => (
              <div key={p.name} className="card">
                <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.4rem' }}>{p.name}</h3>
                <p style={{ margin: 0, color: 'var(--bone-dim)', fontSize: '0.9rem' }}>{p.text}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {sec === 'factions' && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Фракция</th><th>Хочет</th><th>Метод</th><th>Лицо для партии</th></tr></thead>
            <tbody>
              {FACTIONS.map((f) => (
                <tr key={f.name}>
                  <td><span className={`chip ${toneClass[f.tone] || ''}`}>{f.name}</span></td>
                  <td>{f.wants}</td>
                  <td className="text-dim">{f.method}</td>
                  <td className="text-dim">{f.face}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sec === 'gods' && (
        <>
          <p className="text-dim" style={{ maxWidth: 720 }}>
            Пантеон намеренно «покемоновский»: спящий творец Хроннир и поколение его первенцев —
            добрых и злых, что действуют не напрямую, а через знамения, сны и Первородных.
          </p>
          <div className="grid grid-2">
            {GODS.map((g) => (
              <div key={g.name} className="card" style={{ borderTop: `3px solid ${g.color}` }}>
                <div className="row-between">
                  <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, color: g.color }}>{g.name}</h3>
                  <span className="chip">{g.domains}</span>
                </div>
                <div style={{ fontStyle: 'italic', color: 'var(--bone-dim)', fontSize: '0.9rem', margin: '0.2rem 0 0.6rem' }}>{g.title} · {g.sphere}</div>
                <p style={{ margin: 0, color: 'var(--bone-soft)', fontSize: '0.9rem' }}>{g.text}</p>
                <div className="mono text-dim" style={{ fontSize: '0.72rem', marginTop: '0.6rem' }}>{g.align}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {sec === 'arcs' && (
        <div className="stack" style={{ gap: '1.5rem' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)' }}>Три акта кампании</h3>
            <div className="grid grid-3">
              {ACTS.map((a) => (
                <div key={a.num} className="card">
                  <div className="row" style={{ gap: '0.6rem', alignItems: 'baseline' }}>
                    <span className="mono text-ember" style={{ fontSize: '1.6rem' }}>{a.num}</span>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>{a.name}</h3>
                      <span className="chip chip-ember">уровни {a.levels}</span>
                    </div>
                  </div>
                  <p style={{ margin: '0.6rem 0 0', fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{a.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: 'var(--font-display)' }}>Секреты мастера</h3>
            <p className="text-dim" style={{ marginTop: '-0.5rem' }}>Не показывать игрокам. Разверните на свой страх и риск.</p>
            <div className="stack">
              {DM_SECRETS.map((s) => (
                <Spoiler key={s.title} title={s.title}>
                  <p style={{ margin: '0.8rem 0 0' }}>{s.text}</p>
                </Spoiler>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
