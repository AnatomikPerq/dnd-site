import { useState, useEffect } from 'react'
import { STATBLOCKS } from '../data/dragons.js'
import { fmtMod } from '../components/UI.jsx'
import {
  listSpells, getSpell, listMonsters, getMonster,
  SCHOOL_TO_CUT, DAMAGE_TO_ELEMENT,
} from '../lib/dnd5eapi.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const TABS = [
  { key: 'local', icon: 'dragon', label: 'Статблоки сеттинга' },
  { key: 'spells', icon: 'scroll', label: 'Заклинания (5e API)' },
  { key: 'monsters', icon: 'skull', label: 'Монстры-основы (5e API)' },
]

export default function Bestiary() {
  const [tab, setTab] = useState('local')
  return (
    <main className="page">
      <PageCrest
        eyebrow="Верстак · Справочник"
        sub="Готовые статблоки Сессии 1 плюс живая библиотека заклинаний и монстров из открытого D&amp;D 5e API — с автоматическим переводом школ в огранки и типов урона в стихии кристаллов."
      >Бестиарий</PageCrest>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}><Icon name={t.icon} size={16} /> {t.label}</button>
        ))}
      </div>

      {tab === 'local' && <LocalBlocks />}
      {tab === 'spells' && <SpellLibrary />}
      {tab === 'monsters' && <MonsterLibrary />}
    </main>
  )
}

/* ---------- СТАТБЛОКИ СЕТТИНГА ---------- */
function LocalBlocks() {
  const ABBR = ['СИЛ', 'ЛОВ', 'ТЕЛ', 'ИНТ', 'МДР', 'ХАР']
  const KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha']
  return (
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
                <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}><b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}</p>
              ))}
            </div>
          )}

          {s.actions.length > 0 && (
            <div style={{ marginTop: '0.6rem', paddingTop: '0.6rem', borderTop: '1px solid var(--ember)' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>ДЕЙСТВИЯ</div>
              {s.actions.map(([k, v], i) => (
                <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.86rem' }}><b className="text-ember" style={{ fontStyle: 'italic' }}>{k}.</b> {v}</p>
              ))}
            </div>
          )}

          <p style={{ marginTop: '0.8rem', marginBottom: 0, fontSize: '0.82rem', color: 'var(--bone-dim)', fontStyle: 'italic' }}>
            {s.tactics}
          </p>
        </div>
      ))}
    </div>
  )
}

/* ---------- БИБЛИОТЕКА ЗАКЛИНАНИЙ (API) ---------- */
function SpellLibrary() {
  const [all, setAll] = useState(null)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [detail, setDetail] = useState(null)
  const [loadingDetail, setLoadingDetail] = useState(false)

  useEffect(() => {
    listSpells().then(setAll).catch(() => setError(true))
  }, [])

  useEffect(() => {
    if (!selected) { setDetail(null); return }
    setLoadingDetail(true)
    getSpell(selected).then((d) => { setDetail(d); setLoadingDetail(false) }).catch(() => setLoadingDetail(false))
  }, [selected])

  if (error) return <ApiError what="заклинаний" />
  if (!all) return <Loading what="каталог заклинаний" />

  const filtered = query
    ? all.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())).slice(0, 60)
    : all.slice(0, 60)

  return (
    <div className="grid grid-sidebar">
      <div className="stack">
        <input placeholder="Поиск заклинания (англ.)…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <p className="text-dim" style={{ fontSize: '0.78rem', margin: 0 }}>Показано {filtered.length} из {all.length}. Названия из 5e API — на английском.</p>
        <div className="stack" style={{ gap: '0.2rem', maxHeight: '60vh', overflowY: 'auto' }}>
          {filtered.map((s) => (
            <button key={s.index} className={`btn btn-sm btn-ghost ${selected === s.index ? '' : ''}`}
              style={{ justifyContent: 'flex-start', textTransform: 'none', fontFamily: 'var(--font-body)', borderColor: selected === s.index ? 'var(--ember)' : undefined, color: selected === s.index ? 'var(--ember-hot)' : undefined }}
              onClick={() => setSelected(s.index)}>{s.name}</button>
          ))}
        </div>
      </div>

      <div>
        {!selected && <div className="muted-box" style={{ textAlign: 'center', padding: '3rem' }}><Icon name="scroll" size={42} style={{ opacity: 0.5 }} /><p className="text-dim">Выберите заклинание, чтобы увидеть его как кристальную форму.</p></div>}
        {loadingDetail && <Loading what="заклинание" />}
        {detail && !loadingDetail && <SpellDetail d={detail} />}
      </div>
    </div>
  )
}

function SpellDetail({ d }) {
  const cut = SCHOOL_TO_CUT[d.school?.name] || d.school?.name
  const dmgType = d.damage?.damage_type?.name
  const element = dmgType ? DAMAGE_TO_ELEMENT[dmgType] : null
  const rank = d.level

  return (
    <div className="statblock">
      <h3 className="text-ember">{d.name}</h3>
      <div className="sb-type">{d.level === 0 ? 'Заговор' : `${d.level} уровень`} · {d.school?.name}</div>

      <div className="muted-box" style={{ marginBottom: '1rem', borderColor: 'var(--border-hot)' }}>
        <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>ПЕРЕВОД В СИСТЕМУ «ПЕПЕЛ И ЧЕШУЯ»</div>
        <div className="sb-line"><b>Нужен кристалл:</b> {rank === 0 ? 'заговор — фокусный осколок (не тратится)' : `ранг ${rank}`}</div>
        <div className="sb-line"><b>Огранка:</b> {cut}</div>
        {element && <div className="sb-line"><b>Стихия:</b> <span className="text-ember">{element}</span> (по типу урона {dmgType})</div>}
        {!element && <div className="sb-line"><b>Стихия:</b> <span className="text-dim">по духу (мастер трактует щедро) или эфир ×2</span></div>}
      </div>

      <div className="sb-line"><b>Время накладывания:</b> {d.casting_time}</div>
      <div className="sb-line"><b>Дистанция:</b> {d.range}</div>
      <div className="sb-line"><b>Длительность:</b> {d.duration}</div>
      <div className="sb-line"><b>Компоненты:</b> {(d.components || []).join(', ')}</div>
      {d.classes?.length > 0 && <div className="sb-line"><b>Классы:</b> {d.classes.map((c) => c.name).join(', ')}</div>}

      <div style={{ marginTop: '0.8rem' }}>
        {(d.desc || []).map((p, i) => <p key={i} style={{ fontSize: '0.88rem', color: 'var(--bone-soft)' }}>{p}</p>)}
      </div>
      {d.higher_level?.length > 0 && (
        <div className="muted-box">
          <b className="text-ember">На высших рангах (апкаст):</b>
          {d.higher_level.map((p, i) => <p key={i} style={{ margin: '0.3rem 0 0', fontSize: '0.86rem' }}>{p}</p>)}
        </div>
      )}
    </div>
  )
}

/* ---------- БИБЛИОТЕКА МОНСТРОВ (API) ---------- */
function MonsterLibrary() {
  const [all, setAll] = useState(null)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [detail, setDetail] = useState(null)

  useEffect(() => { listMonsters().then(setAll).catch(() => setError(true)) }, [])
  useEffect(() => {
    if (!selected) { setDetail(null); return }
    getMonster(selected).then(setDetail).catch(() => {})
  }, [selected])

  if (error) return <ApiError what="монстров" />
  if (!all) return <Loading what="каталог монстров" />

  const filtered = query ? all.filter((m) => m.name.toLowerCase().includes(query.toLowerCase())).slice(0, 60) : all.slice(0, 60)

  return (
    <div className="grid grid-sidebar">
      <div className="stack">
        <input placeholder="Поиск монстра-основы (напр. veteran, scout)…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <p className="text-dim" style={{ fontSize: '0.78rem', margin: 0 }}>НИП Сессии 1 берутся из основ: veteran (Вран, Векс), scout (Ллаэн, ловчие), thug (Грета), bandit, commoner.</p>
        <div className="stack" style={{ gap: '0.2rem', maxHeight: '60vh', overflowY: 'auto' }}>
          {filtered.map((m) => (
            <button key={m.index} className="btn btn-sm btn-ghost" style={{ justifyContent: 'flex-start', textTransform: 'none', fontFamily: 'var(--font-body)', borderColor: selected === m.index ? 'var(--ember)' : undefined, color: selected === m.index ? 'var(--ember-hot)' : undefined }} onClick={() => setSelected(m.index)}>{m.name}</button>
          ))}
        </div>
      </div>
      <div>
        {!selected && <div className="muted-box" style={{ textAlign: 'center', padding: '3rem' }}><Icon name="skull" size={42} style={{ opacity: 0.5 }} /><p className="text-dim">Выберите монстра-основу для НИП.</p></div>}
        {selected && !detail && <Loading what="монстра" />}
        {detail && <MonsterDetail d={detail} />}
      </div>
    </div>
  )
}

function MonsterDetail({ d }) {
  const ABBR = [['СИЛ', 'strength'], ['ЛОВ', 'dexterity'], ['ТЕЛ', 'constitution'], ['ИНТ', 'intelligence'], ['МДР', 'wisdom'], ['ХАР', 'charisma']]
  return (
    <div className="statblock">
      <h3 className="text-ember">{d.name}</h3>
      <div className="sb-type">{d.size} {d.type}, {d.alignment}</div>
      <div className="sb-line"><b>КД</b> {Array.isArray(d.armor_class) ? d.armor_class.map(a => a.value).join('/') : d.armor_class} · <b>Хиты</b> {d.hit_points} ({d.hit_dice})</div>
      <div className="sb-line"><b>Скорость</b> {Object.entries(d.speed || {}).map(([k, v]) => `${k} ${v}`).join(', ')}</div>
      <div className="sb-line"><b>CR</b> {d.challenge_rating} · <b>Опыт</b> {d.xp}</div>
      <div className="sb-abilities">
        {ABBR.map(([ab, key]) => (
          <div key={key}>
            <div className="sb-ab-name">{ab}</div>
            <div className="sb-ab-val">{d[key]}</div>
            <div className="sb-ab-mod">{fmtMod(d[key])}</div>
          </div>
        ))}
      </div>
      {d.special_abilities?.length > 0 && (
        <div style={{ marginTop: '0.6rem' }}>
          {d.special_abilities.map((a, i) => <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.84rem' }}><b className="text-ember" style={{ fontStyle: 'italic' }}>{a.name}.</b> {a.desc}</p>)}
        </div>
      )}
      {d.actions?.length > 0 && (
        <div style={{ marginTop: '0.6rem', paddingTop: '0.6rem', borderTop: '1px solid var(--ember)' }}>
          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>ДЕЙСТВИЯ</div>
          {d.actions.map((a, i) => <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.84rem' }}><b className="text-ember" style={{ fontStyle: 'italic' }}>{a.name}.</b> {a.desc}</p>)}
        </div>
      )}
    </div>
  )
}

/* ---------- служебные ---------- */
function Loading({ what }) {
  return <div className="muted-box" style={{ textAlign: 'center', padding: '2.5rem' }}><Icon name="crystal" size={34} className="crystal-svg" style={{ color: "var(--ember)" }} /><p className="text-dim">Загружаю {what}…</p></div>
}
function ApiError({ what }) {
  return (
    <div className="muted-box" style={{ textAlign: 'center', padding: '2.5rem', borderColor: 'var(--forge)' }}>
      <Icon name="signal" size={34} className="text-ember" />
      <p className="text-dim">Не удалось загрузить каталог {what} из D&amp;D 5e API. Проверьте подключение к интернету — статблоки сеттинга работают офлайн.</p>
    </div>
  )
}
