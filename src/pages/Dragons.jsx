import { useState } from 'react'
import { RANKS, BREEDS, YOKE } from '../data/dragons.js'
import { RACES } from '../data/races.js'
import { Crystal } from '../components/UI.jsx'
import { ELEMENTS } from '../data/crystals.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const SECTIONS = [
  { key: 'ranks', label: 'Ранги разума' },
  { key: 'breeds', label: 'Породы' },
  { key: 'biology', label: 'Биология' },
  { key: 'races', label: 'Расы мира' },
  { key: 'yoke', label: 'Порабощение' },
]

const rankColor = ['#c9a877', '#cfd8dc', 'var(--storm-hot)', 'var(--gold-hot)', '#b9a4ff', 'var(--ember-hot)']

export default function Dragons() {
  const [sec, setSec] = useState('ranks')
  return (
    <main className="page">
      <PageCrest
        eyebrow="Компендиум"
        sub="Ключевая идея сеттинга: сила и разум дракона растут вместе. Ранг — это и мощь, и степень личности. Убийство дикаря ранга I — охота; убийство Когтистого ранга III — уже убийство."
      >Драконы</PageCrest>

      <div className="pill-nav">
        {SECTIONS.map((s) => (
          <button key={s.key} className={`pill ${sec === s.key ? 'active' : ''}`} onClick={() => setSec(s.key)}>{s.label}</button>
        ))}
      </div>

      {sec === 'ranks' && (
        <div className="stack">
          {RANKS.map((r, i) => (
            <div key={r.rank} className="panel" style={{ padding: '1.4rem 1.5rem', borderLeft: `4px solid ${rankColor[i]}` }}>
              <div className="row" style={{ gap: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{ textAlign: 'center', minWidth: 70 }}>
                  <div className="mono" style={{ fontSize: '2rem', color: rankColor[i], lineHeight: 1 }}>{r.rank}</div>
                  <div className="chip" style={{ marginTop: '0.4rem' }}>CR {r.cr}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="row-between">
                    <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, color: rankColor[i] }}>{r.name}</h3>
                    <span className="chip chip-ember">Разум: {r.mind}</span>
                  </div>
                  <p style={{ margin: '0.5rem 0 0', color: 'var(--bone-dim)' }}>{r.behavior}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="muted-box" style={{ borderColor: 'var(--border-hot)' }}>
            <b className="text-ember"><Icon name="chain" size={17} /> Цепь подчинения.</b>
            <p style={{ margin: '0.4rem 0 0', color: 'var(--bone-dim)' }}>
              Дракон подчиняется существу на два и более ранга выше — это вшито глубже разума. Партия
              с прирученным Когтистым (III) получает преимущество на влияние на Дикарей (I) и может
              отдавать им простые команды. Старший (IV) одним рыком разворачивает стаю Гончих.
              Так же Владыки Крыла Возмездия собирают армии буквально голосом.
            </p>
          </div>
        </div>
      )}

      {sec === 'breeds' && (
        <div className="grid grid-auto">
          {BREEDS.map((b) => {
            const el = ELEMENTS.find((e) => e.name === b.element || e.name.startsWith(b.element))
            const color = el?.color || 'var(--ember)'
            return (
              <div key={b.name} className="card" style={{ borderTop: `3px solid ${color}` }}>
                <div className="row" style={{ gap: '0.8rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <Crystal size={28} color={color} pulse={false} />
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }} className={b.css}>{b.name}</h3>
                    <span className="mono text-dim" style={{ fontSize: '0.75rem' }}>Стихия: {b.element}</span>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{b.look}</p>
              </div>
            )
          })}
        </div>
      )}

      {sec === 'biology' && (
        <div className="grid grid-2" style={{ alignItems: 'start' }}>
          <div className="stack">
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Исток и дыхание</h3>
              <p style={{ color: 'var(--bone-dim)' }}>
                Внутри каждого дракона, за грудиной, растёт <b className="text-ember">исток</b> — живой
                орган-жеода, полый кристаллический узел, в котором зверь копит свою стихию всю жизнь.
                Дыхание — это выброс силы истока через глотку. Чем старше дракон, тем крупнее и чище исток.
              </p>
            </div>
            <div className="card" style={{ borderColor: 'var(--forge)' }}>
              <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Печь: почему это ад</h3>
              <p style={{ color: 'var(--bone-dim)', fontSize: '0.92rem' }}>
                Здоровый, «спокойный» дракон даёт чистые кристаллы. Измученный — <b>треснувшие</b>.
                Поэтому хорошие надзиратели драконов берегут — как берегут станок, не как берегут душу.
                Гуманность здесь — форма технического обслуживания. Самая тёмная деталь сеттинга.
              </p>
              <p style={{ margin: 0, fontStyle: 'italic', color: 'var(--bone-faint)', fontSize: '0.88rem' }}>
                «Если ночью прижаться ухом к остывшей печи, слышно, как кристаллы гудят в тон дыханию
                дракона в клетке. Слушающие говорят: это не гул. Это плач.»
              </p>
            </div>
          </div>

          <div className="stack">
            {[
              { c: 'var(--ember)', t: 'Печной кристалл', d: 'Живого дракона заставляют дышать в печь — дыхание оседает кристаллами ранга, равного рангу дракона. Доят годами, но качество падает.' },
              { c: 'var(--gold-hot)', t: 'Сердечный кристалл', d: 'Исток убитого дракона за десятилетия спрессовал силу — даёт один кристалл на ранг выше самого дракона. Одноразовый джекпот. За ними охотятся Жнецы.' },
              { c: 'var(--necro)', t: 'Пепельный кристалл', d: 'Исток умершего своей смертью дракона деградирует: ранг падает на единицу, в камне остаётся некротическая «тень». Единственный источник магии смерти. Оборот запрещён.' },
            ].map((x) => (
              <div key={x.t} className="card" style={{ borderLeft: `3px solid ${x.c}` }}>
                <div className="row" style={{ gap: '0.8rem', alignItems: 'center' }}>
                  <Crystal size={32} color={x.c} pulse={false} />
                  <h3 style={{ fontFamily: 'var(--font-title)', margin: 0, color: x.c }}>{x.t}</h3>
                </div>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {sec === 'races' && (
        <div className="stack">
          {RACES.map((r) => (
            <div key={r.name} className="panel" style={{ padding: '1.5rem' }}>
              <div className="row-between" style={{ marginBottom: '0.6rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', margin: 0 }} className={r.css}>{r.name}</h3>
                <span className="chip chip-ember">{r.tag}</span>
              </div>
              <p style={{ color: 'var(--bone-dim)', fontSize: '0.92rem' }}>{r.place}</p>
              {r.roots.length > 0 && (
                <div className="grid grid-3" style={{ gap: '0.6rem', margin: '0.8rem 0' }}>
                  {r.roots.map(([n, d]) => (
                    <div key={n} className="muted-box" style={{ fontSize: '0.84rem' }}><b className="text-ember">{n}.</b> {d}</div>
                  ))}
                </div>
              )}
              {r.feature && (
                <p style={{ margin: '0.4rem 0', fontSize: '0.9rem' }}><b className="text-ember">Черта сеттинга — {r.feature[0]}:</b> <span className="text-dim">{r.feature[1]}</span></p>
              )}
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.86rem', color: 'var(--bone-faint)' }}><b>Крючки:</b> {r.hooks}</p>
            </div>
          ))}
        </div>
      )}

      {sec === 'yoke' && (
        <div className="stack">
          <div className="muted-box" style={{ borderColor: 'var(--necro-deep)' }}>
            <p style={{ margin: 0, color: 'var(--bone-dim)' }}>
              Порабощение существует, работает и честно доступно — иначе выбор игроков фальшив.
              Итог по балансу: <b>рабство — быстро и дёшево, дружба — долго и дорого</b>; но раб слабее,
              опаснее и закрывает половину дверей мира. Мир запомнит.
            </p>
          </div>
          {[
            [YOKE.name, YOKE.cost, YOKE.rules],
            ['Сломленный дракон', '', YOKE.broken],
            ['Счётчик Ненависти', '', YOKE.hatred],
          ].map(([t, c, d]) => (
            <div key={t} className="card" style={{ borderLeft: '3px solid var(--necro)' }}>
              <div className="row-between">
                <h3 style={{ fontFamily: 'var(--font-title)', margin: 0, color: 'var(--necro)' }}>{t}</h3>
                {c && <span className="chip chip-necro">{c}</span>}
              </div>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{d}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
