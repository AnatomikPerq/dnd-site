import { useState, useMemo, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { DRAGONS, DRAGON_CLASSES, RANK_ROMAN } from '../data/bestiary.js'
import { RANKS, STATBLOCKS } from '../data/dragons.js'
import { ELEMENTS } from '../data/crystals.js'
import { fmtMod, DragonSilhouette } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const ABBR = ['СИЛ', 'ЛОВ', 'ТЕЛ', 'ИНТ', 'МДР', 'ХАР']
const KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha']

const CLASS_ICON = {
  strike: 'bolt', stoker: 'flame', boulder: 'mountain',
  sharp: 'dagger', tidal: 'wave', mystery: 'fog', tracker: 'search',
}

const EL = Object.fromEntries(ELEMENTS.map((e) => [e.key, e]))
const CLS = Object.fromEntries(DRAGON_CLASSES.map((c) => [c.key, c]))

export default function DragonBestiary() {
  const [query, setQuery] = useState('')
  const [rank, setRank] = useState(0)
  const [element, setElement] = useState('')
  const [cls, setCls] = useState('')
  const [zoom, setZoom] = useState(null)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return DRAGONS.filter((d) => {
      if (rank && d.rank !== rank) return false
      if (element && d.element !== element) return false
      if (cls && d.cls !== cls) return false
      if (q && !d.name.toLowerCase().includes(q) && !d.en.toLowerCase().includes(q)) return false
      return true
    })
  }, [query, rank, element, cls])

  return (
    <main className="page">
      <PageCrest
        eyebrow="Компендиум · Гнездовье"
        sub="Виды драконов Затерянных земель и Осколков: ранг по лестнице разума, стихия по породе, статблок по правилам. Крылья есть почти у всех — стихия Ветра только у тех, кто в небе действительно хозяин. И у каждого вида есть свой ключик: то, чем его берут вместо гарпуна."
      >Бестиарий драконов</PageCrest>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <input
          className="input"
          placeholder="Поиск по названию…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: '100%', marginBottom: '0.9rem' }}
        />

        <FilterRow label="РАНГ">
          <Chip active={rank === 0} onClick={() => setRank(0)}>Все ранги</Chip>
          {RANKS.map((r) => (
            <Chip key={r.num} active={rank === r.num} onClick={() => setRank(r.num)}>
              {r.rank} · {r.name}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="СТИХИЯ">
          <Chip active={!element} onClick={() => setElement('')}>Все стихии</Chip>
          {ELEMENTS.map((e) => (
            <Chip key={e.key} active={element === e.key} onClick={() => setElement(e.key)} color={e.color}>
              {e.name}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="КЛАСС">
          <Chip active={!cls} onClick={() => setCls('')}>Все классы</Chip>
          {DRAGON_CLASSES.map((c) => (
            <Chip key={c.key} active={cls === c.key} onClick={() => setCls(c.key)}>
              <Icon name={CLASS_ICON[c.key]} size={12} /> {c.name}
            </Chip>
          ))}
        </FilterRow>

        <p className="mono text-dim" style={{ fontSize: '0.75rem', margin: '0.8rem 0 0' }}>
          Найдено видов: {list.length} из {DRAGONS.length}. Эфир — не порода, а отсутствие своей стихии: такой в бестиарии ровно один.
        </p>
      </div>

      {cls && (
        <div className="muted-box" style={{ marginBottom: '1.5rem' }}>
          <b className="text-ember"><Icon name={CLASS_ICON[cls]} size={16} /> {CLS[cls].name}.</b>
          <span style={{ color: 'var(--bone-dim)' }}> {CLS[cls].note}</span>
        </div>
      )}

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {list.map((d) => <DragonCard key={d.id} d={d} onZoom={setZoom} />)}
      </div>

      {list.length === 0 && (
        <div className="muted-box" style={{ textAlign: 'center' }}>
          <span style={{ color: 'var(--bone-dim)' }}>Под такой запрос в Затерянных землях никого не водится.</span>
        </div>
      )}

      <SettingBlocks />

      {zoom && <Lightbox d={zoom} onClose={() => setZoom(null)} />}
    </main>
  )
}

/* ---------- ПРОСМОТР КАРТИНКИ ЦЕЛИКОМ ---------- */
function Lightbox({ d, onClose }) {
  const el = EL[d.element]

  // Esc закрывает, фон под окном не прокручивается
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  // Через портал: у страницы есть трансформированные предки, и fixed внутри них ломается
  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(8, 6, 5, 0.92)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '2rem 1rem', cursor: 'zoom-out',
      }}
    >
      <img
        src={d.img}
        alt={d.name}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '100%', maxHeight: '78vh', objectFit: 'contain',
          border: `1px solid ${el.color}`, borderRadius: 4, cursor: 'default',
        }}
      />

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-title)', fontSize: '1.3rem', color: el.color }}>{d.name}</div>
        <div className="mono text-dim" style={{ fontSize: '0.75rem' }}>
          {d.en} · ранг {RANK_ROMAN[d.rank]} · {el.name}
        </div>
      </div>

      <button className="btn" style={{ marginTop: '1rem' }} onClick={onClose}>
        <Icon name="close" size={15} /> Закрыть (Esc)
      </button>
    </div>,
    document.body,
  )
}

/* ---------- КАРТОЧКА ВИДА ---------- */
function DragonCard({ d, onZoom }) {
  const [open, setOpen] = useState(false)
  const [noImg, setNoImg] = useState(false)
  const el = EL[d.element]
  const rank = RANKS[d.rank - 1]

  return (
    <div className="card" style={{ borderTop: `3px solid ${el.color}`, display: 'flex', flexDirection: 'column' }}>
      <div
        onClick={() => !noImg && onZoom(d)}
        title={noImg ? undefined : 'Открыть целиком'}
        style={{
          height: 170, marginBottom: '0.9rem', borderRadius: 4, overflow: 'hidden',
          background: 'var(--iron-dark, #14110f)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', position: 'relative',
          cursor: noImg ? 'default' : 'zoom-in',
        }}
      >
        {!noImg ? (
          <img
            src={d.img}
            alt={d.name}
            onError={() => setNoImg(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ textAlign: 'center', opacity: 0.45 }}>
            <DragonSilhouette style={{ width: 130, height: 90, color: el.color }} />
            <div className="mono text-dim" style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}>
              {d.img.split('/').pop()}
            </div>
          </div>
        )}
      </div>

      <h3 style={{ fontFamily: 'var(--font-title)', margin: 0, color: el.color }}>{d.name}</h3>
      <div className="mono text-dim" style={{ fontSize: '0.72rem', marginBottom: '0.6rem' }}>{d.en}</div>

      <div className="row" style={{ gap: '0.3rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
        <span className="chip" style={{ color: 'var(--gold)', borderColor: 'var(--iron-dim)' }}>
          Ранг {RANK_ROMAN[d.rank]} · {rank.name}
        </span>
        <span className="chip" style={{ color: el.color, borderColor: 'var(--iron-dim)' }}>{el.name}</span>
        <span className="chip" style={{ borderColor: 'var(--iron-dim)' }}>
          <Icon name={CLASS_ICON[d.cls]} size={12} /> {CLS[d.cls].name}
        </span>
        <span className="chip" style={{ borderColor: 'var(--iron-dim)' }}>{d.size}</span>
      </div>

      <p style={{ margin: '0 0 0.6rem', fontSize: '0.87rem', color: 'var(--bone-dim)' }}>{d.look}</p>
      <p style={{ margin: '0 0 0.6rem', fontSize: '0.87rem', color: 'var(--bone-dim)' }}>{d.habits}</p>

      <div className="muted-box" style={{ padding: '0.6rem 0.8rem', marginBottom: '0.7rem' }}>
        <b className="text-ember" style={{ fontSize: '0.8rem' }}><Icon name="hand" size={14} /> Ключ.</b>{' '}
        <span style={{ fontSize: '0.85rem', color: 'var(--bone-dim)' }}>{d.key}</span>
      </div>

      <button className="btn" style={{ marginTop: 'auto' }} onClick={() => setOpen((v) => !v)}>
        <Icon name={open ? 'close' : 'scroll'} size={15} /> {open ? 'Свернуть статблок' : 'Статблок'}
      </button>

      {open && <Block d={d} el={el} />}
    </div>
  )
}

/* ---------- СТАТБЛОК ---------- */
function Block({ d, el }) {
  const b = d.block
  return (
    <div className="statblock" style={{ marginTop: '0.9rem' }}>
      <h3 className={el.css}>{d.name}</h3>
      <div className="sb-type">
        {d.size} дракон ранга {RANK_ROMAN[d.rank]} · порода {el.breed}
      </div>
      <div className="sb-line"><b>КД</b> {b.ac} · <b>Хиты</b> {b.hp}</div>
      <div className="sb-line"><b>Скорость</b> {b.speed}</div>

      <div className="sb-abilities">
        {KEYS.map((k, i) => (
          <div key={k}>
            <div className="sb-ab-name">{ABBR[i]}</div>
            <div className="sb-ab-val">{b.abilities[k]}</div>
            <div className="sb-ab-mod">{fmtMod(b.abilities[k])}</div>
          </div>
        ))}
      </div>

      {b.lines.map(([k, v], i) => (
        <div key={i} className="sb-line"><b>{k}:</b> <span>{v}</span></div>
      ))}

      {b.traits.length > 0 && (
        <div style={{ marginTop: '0.8rem' }}>
          {b.traits.map(([k, v], i) => (
            <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}>
              <b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}
            </p>
          ))}
        </div>
      )}

      <div style={{ marginTop: '0.6rem', paddingTop: '0.6rem', borderTop: '1px solid var(--ember)' }}>
        <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
          ДЕЙСТВИЯ
        </div>
        {b.actions.map(([k, v], i) => (
          <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}>
            <b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}
          </p>
        ))}
      </div>

      <p style={{ marginTop: '0.8rem', marginBottom: '0.6rem', fontSize: '0.82rem', color: 'var(--bone-dim)', fontStyle: 'italic' }}>
        {b.tactics}
      </p>

      <div className="muted-box" style={{ padding: '0.6rem 0.8rem' }}>
        <b className="text-gold" style={{ fontSize: '0.8rem' }}><Icon name="eye" size={14} /> Мастеру.</b>{' '}
        <span style={{ fontSize: '0.85rem', color: 'var(--bone-dim)' }}>{d.note}</span>
      </div>
    </div>
  )
}

/* ---------- СТАТБЛОКИ СЕТТИНГА (перенесены из Справочника) ---------- */
function SettingBlocks() {
  return (
    <section style={{ marginTop: '2.5rem' }}>
      <h2 style={{ fontFamily: 'var(--font-title)', color: 'var(--gold)' }}>
        <Icon name="anvil" size={20} /> Статблоки сеттинга
      </h2>
      <p style={{ color: 'var(--bone-dim)', marginTop: 0, fontSize: '0.9rem' }}>
        Готовые блоки Сессии 1 и снаряжение сцены — то, что уже стоит на столе.
      </p>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {STATBLOCKS.map((s) => (
          <div key={s.id} className="statblock">
            <h3 className={s.element}>{s.name}</h3>
            <div className="sb-type">{s.subtitle}</div>
            <div className="sb-line"><b>КД</b> {s.ac} · <b>Хиты</b> {s.hp}</div>
            <div className="sb-line"><b>Скорость</b> {s.speed}</div>
            {s.cr !== '—' && <div className="sb-line"><b>CR</b> {s.cr} ({s.xp} опыта)</div>}

            {s.abilities && (
              <div className="sb-abilities">
                {KEYS.map((k, i) => (
                  <div key={k}>
                    <div className="sb-ab-name">{ABBR[i]}</div>
                    <div className="sb-ab-val">{s.abilities[k]}</div>
                    <div className="sb-ab-mod">{fmtMod(s.abilities[k])}</div>
                  </div>
                ))}
              </div>
            )}

            {s.lines.map(([k, v], i) => (
              <div key={i} className="sb-line"><b>{k}:</b> <span>{v}</span></div>
            ))}

            {s.traits.length > 0 && (
              <div style={{ marginTop: '0.8rem' }}>
                {s.traits.map(([k, v], i) => (
                  <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}>
                    <b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}
                  </p>
                ))}
              </div>
            )}

            {s.actions.length > 0 && (
              <div style={{ marginTop: '0.6rem', paddingTop: '0.6rem', borderTop: '1px solid var(--ember)' }}>
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
                  ДЕЙСТВИЯ
                </div>
                {s.actions.map(([k, v], i) => (
                  <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}>
                    <b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}
                  </p>
                ))}
              </div>
            )}

            <p style={{ marginTop: '0.8rem', marginBottom: 0, fontSize: '0.82rem', color: 'var(--bone-dim)', fontStyle: 'italic' }}>
              {s.tactics}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- МЕЛОЧИ ---------- */
function FilterRow({ label, children }) {
  return (
    <div className="row" style={{ gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.5rem' }}>
      <span className="mono text-dim" style={{ fontSize: '0.7rem', minWidth: 64, letterSpacing: '0.12em' }}>{label}</span>
      {children}
    </div>
  )
}

function Chip({ active, onClick, color, children }) {
  return (
    <button
      className={`tab ${active ? 'active' : ''}`}
      onClick={onClick}
      style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem', color: active ? undefined : color }}
    >
      {children}
    </button>
  )
}
