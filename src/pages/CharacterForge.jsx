import { useState, useMemo, useRef } from 'react'
import { usePersist } from '../lib/storage.js'
import { mod, fmtMod, signed, Toast } from '../components/UI.jsx'
import CharacterSheet from '../components/CharacterSheet.jsx'
import { RACES } from '../data/races.js'
import { CLASSES } from '../data/classes.js'
import { roll } from '../lib/dice.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

const ABILITIES = [
  { key: 'str', name: 'Сила', abbr: 'СИЛ' },
  { key: 'dex', name: 'Ловкость', abbr: 'ЛОВ' },
  { key: 'con', name: 'Телосложение', abbr: 'ТЕЛ' },
  { key: 'int', name: 'Интеллект', abbr: 'ИНТ' },
  { key: 'wis', name: 'Мудрость', abbr: 'МДР' },
  { key: 'cha', name: 'Харизма', abbr: 'ХАР' },
]

const SKILLS = [
  ['Акробатика', 'dex'], ['Анализ', 'int'], ['Атлетика', 'str'],
  ['Восприятие', 'wis'], ['Выживание', 'wis'], ['Выступление', 'cha'],
  ['Запугивание', 'cha'], ['История', 'int'], ['Ловкость рук', 'dex'],
  ['Магия', 'int'], ['Медицина', 'wis'], ['Обман', 'cha'],
  ['Природа', 'int'], ['Проницательность', 'wis'], ['Религия', 'int'],
  ['Скрытность', 'dex'], ['Убеждение', 'cha'], ['Уход за животными', 'wis'],
]

// Стоимость point-buy (5e)
const POINT_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }
const POINT_BUDGET = 27
const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8]

const PROF_BONUS = (lvl) => Math.ceil(lvl / 4) + 1

const EMPTY = {
  name: '',
  race: '',
  cls: '',
  level: 1,
  method: 'pointbuy',
  scores: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 },
  saveProf: {},
  skillProf: {},
}

export default function CharacterForge() {
  const [chars, setChars] = usePersist('characters', [])
  const [c, setC] = useState(EMPTY)
  const [toast, setToast] = useState('')
  const [showSheet, setShowSheet] = useState(false)
  const fileRef = useRef(null)

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 1800) }

  // Экспорт текущего персонажа в JSON-файл
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(c.name || 'персонаж').replace(/\s+/g, '_')}.json`
    a.click()
    URL.revokeObjectURL(url)
    flash('Персонаж выгружен в JSON')
  }

  const importJSON = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        if (data.scores) { setC({ ...EMPTY, ...data }); flash('Персонаж загружен из файла') }
        else flash('Файл не похож на персонажа')
      } catch { flash('Не удалось прочитать файл') }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const setScore = (key, val) => {
    val = Math.max(1, Math.min(30, val))
    setC((p) => ({ ...p, scores: { ...p.scores, [key]: val } }))
  }
  const bump = (key, d) => setScore(key, c.scores[key] + d)

  const race = RACES.find((r) => r.name === c.race)
  const prof = PROF_BONUS(c.level)

  // Point-buy подсчёт
  const pointsUsed = useMemo(() => {
    if (c.method !== 'pointbuy') return 0
    return ABILITIES.reduce((sum, a) => {
      const s = c.scores[a.key]
      return sum + (POINT_COST[s] ?? (s > 15 ? 99 : 0))
    }, 0)
  }, [c.scores, c.method])
  const pointsLeft = POINT_BUDGET - pointsUsed

  const applyStandardArray = () => {
    const s = {}
    ABILITIES.forEach((a, i) => { s[a.key] = STANDARD_ARRAY[i] })
    setC((p) => ({ ...p, method: 'array', scores: s }))
    flash('Стандартный набор разложен — переставьте под концепт')
  }

  const rollAll = () => {
    const s = {}
    ABILITIES.forEach((a) => {
      // 4d6 отбросить наименьший
      const four = [roll('1d6'), roll('1d6'), roll('1d6'), roll('1d6')].map((r) => r.total)
      four.sort((x, y) => x - y)
      s[a.key] = four[1] + four[2] + four[3]
    })
    setC((p) => ({ ...p, method: 'roll', scores: s }))
    flash('4d6, отброшен наименьший — брошено для всех')
  }

  const resetPointBuy = () => {
    setC((p) => ({ ...p, method: 'pointbuy', scores: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 } }))
  }

  const toggle = (map, key) => setC((p) => ({ ...p, [map]: { ...p[map], [key]: !p[map][key] } }))

  const saveChar = () => {
    if (!c.name.trim()) { flash('Дайте персонажу имя'); return }
    const entry = { ...c, id: Date.now() }
    setChars((prev) => [entry, ...prev])
    flash(`«${c.name}» сохранён в свиток`)
  }

  const loadChar = (entry) => { setC(entry); window.scrollTo({ top: 0, behavior: 'smooth' }); flash(`«${entry.name}» загружен`) }
  const delChar = (id) => setChars((prev) => prev.filter((x) => x.id !== id))

  // Итоговые значения с расовыми бонусами? — В сеттинге стандартные расы 5e,
  // расовые +к характеристикам варьируются; оставляем ручной ввод + черту сеттинга.
  const initiative = mod(c.scores.dex)

  return (
    <main className="page">
      <PageCrest
        eyebrow="Верстак · Калькулятор"
        sub="Разложите характеристики методом на выбор, выберите расу и класс сеттинга — верстак посчитает модификаторы, спасброски, навыки и бонус мастерства. Персонажей можно сохранять."
      >Кузница персонажа</PageCrest>

      <div className="grid grid-sidebar">
        {/* ЛЕВАЯ КОЛОНКА: ввод */}
        <div className="stack">
          <div className="card">
            <div className="field">
              <label>Имя персонажа</label>
              <input value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} placeholder="Напр. Аста Свободная" />
            </div>
            <div className="row" style={{ marginTop: '1rem' }}>
              <div className="field" style={{ flex: 1 }}>
                <label>Раса</label>
                <select value={c.race} onChange={(e) => setC({ ...c, race: e.target.value })}>
                  <option value="">— выбрать —</option>
                  {RACES.map((r) => <option key={r.name} value={r.name}>{r.name}</option>)}
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label>Класс</label>
                <select value={c.cls} onChange={(e) => setC({ ...c, cls: e.target.value })}>
                  <option value="">— выбрать —</option>
                  {CLASSES.map((cl) => <option key={cl.name} value={cl.name}>{cl.name} · {cl.tag}</option>)}
                </select>
              </div>
            </div>
            <div className="field" style={{ marginTop: '1rem' }}>
              <label>Уровень: <b className="text-ember">{c.level}</b> · бонус мастерства {signed(prof)}</label>
              <input type="range" min="1" max="20" value={c.level}
                onChange={(e) => setC({ ...c, level: +e.target.value })} />
            </div>
          </div>

          {/* Черта расы сеттинга */}
          {race && (
            <div className="muted-box">
              <div className="chip chip-ember" style={{ marginBottom: '0.6rem' }}>{race.tag}</div>
              <p style={{ margin: '0 0 0.6rem', fontSize: '0.9rem', color: 'var(--bone-dim)' }}>{race.place}</p>
              {race.feature && (
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  <b className="text-ember">Черта сеттинга — {race.feature[0]}:</b> {race.feature[1]}
                </p>
              )}
            </div>
          )}

          {/* Сохранённые */}
          {/* Лист персонажа и обмен файлами */}
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)', marginTop: 0 }}>Лист персонажа</h3>
            <div className="row" style={{ gap: '0.4rem' }}>
              <button className="btn btn-primary btn-sm" onClick={() => setShowSheet(true)}><Icon name="sheet" size={15} /> Лист / печать / PDF</button>
              <button className="btn btn-sm" onClick={exportJSON}><Icon name="download" size={15} /> JSON</button>
              <button className="btn btn-sm" onClick={() => fileRef.current?.click()}><Icon name="upload" size={15} /> Загрузить</button>
              <input ref={fileRef} type="file" accept="application/json" onChange={importJSON} style={{ display: 'none' }} />
            </div>
            <p className="text-dim" style={{ fontSize: '0.78rem', margin: '0.6rem 0 0' }}>
              Лист откроется как пергамент — из него можно распечатать или сохранить в PDF через диалог печати браузера.
            </p>
          </div>

          <div className="card">
            <div className="row-between">
              <h3 style={{ fontFamily: 'var(--font-title)', margin: 0 }}>Свиток героев</h3>
              <button className="btn btn-primary btn-sm" onClick={saveChar}><Icon name="sword" size={15} /> Сохранить</button>
            </div>
            {chars.length === 0 && <p className="text-dim" style={{ fontSize: '0.85rem', marginTop: '0.8rem' }}>Пока пусто. Сохранённые персонажи хранятся в этом браузере.</p>}
            <div className="stack" style={{ marginTop: '0.8rem', gap: '0.5rem' }}>
              {chars.map((e) => (
                <div key={e.id} className="row-between" style={{ padding: '0.5rem 0.7rem', background: 'var(--ash-950)', borderRadius: 'var(--radius)', border: '1px solid var(--iron-dim)' }}>
                  <div style={{ fontSize: '0.9rem' }}>
                    <b>{e.name}</b>
                    <span className="text-dim"> · {e.race || '?'} {e.cls || ''} ур.{e.level}</span>
                  </div>
                  <div className="row" style={{ gap: '0.4rem' }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => loadChar(e)}>↺</button>
                    <button className="btn btn-sm btn-ghost" onClick={() => delChar(e.id)}><Icon name="close" size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА: характеристики + производные */}
        <div className="stack">
          {/* Метод генерации */}
          <div className="card">
            <div className="row-between" style={{ marginBottom: '1rem' }}>
              <div className="pill-nav" style={{ margin: 0 }}>
                <button className={`pill ${c.method === 'pointbuy' ? 'active' : ''}`} onClick={resetPointBuy}>Point-buy (27)</button>
                <button className={`pill ${c.method === 'array' ? 'active' : ''}`} onClick={applyStandardArray}>Стандартный набор</button>
                <button className={`pill ${c.method === 'roll' ? 'active' : ''}`} onClick={rollAll}>Бросить 4d6</button>
                <button className={`pill ${c.method === 'manual' ? 'active' : ''}`} onClick={() => setC({ ...c, method: 'manual' })}>Вручную</button>
              </div>
              {c.method === 'pointbuy' && (
                <div className="chip chip-ember" title="Осталось очков покупки">
                  Очки: {pointsLeft} / {POINT_BUDGET}
                </div>
              )}
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.8rem' }}>
              {ABILITIES.map((a) => {
                const s = c.scores[a.key]
                const m = mod(s)
                const overBudget = c.method === 'pointbuy' && (POINT_COST[s] === undefined)
                return (
                  <div key={a.key} className="framed" style={{ padding: '0.9rem', textAlign: 'center' }}>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ember-hot)', letterSpacing: '0.1em' }}>{a.abbr}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--bone-dim)', marginBottom: '0.4rem' }}>{a.name}</div>
                    <div className="big-num" style={{ color: overBudget ? 'var(--blood)' : 'var(--bone)' }}>{s}</div>
                    <div style={{ fontSize: '1.1rem', color: m >= 0 ? 'var(--storm-hot)' : 'var(--bone-dim)', fontFamily: 'var(--font-mono)' }}>
                      {fmtMod(s)}
                    </div>
                    <div className="stepper" style={{ marginTop: '0.5rem' }}>
                      <button onClick={() => bump(a.key, -1)}>−</button>
                      <span className="val">{s}</span>
                      <button onClick={() => bump(a.key, +1)}>+</button>
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="text-dim" style={{ fontSize: '0.8rem', marginTop: '0.9rem', marginBottom: 0 }}>
              {c.method === 'pointbuy' && 'Point-buy: значения 8–15, бюджет 27 очков. Красным — вне диапазона покупки.'}
              {c.method === 'array' && 'Стандартный набор 15/14/13/12/10/8 — переставьте степпером под концепт.'}
              {c.method === 'roll' && '4d6, отброшен наименьший. Нажмите «Бросить 4d6» ещё раз для нового расклада.'}
              {c.method === 'manual' && 'Ручной ввод: любые значения 1–30 (для НИП, монстров, гомбрю).'}
            </p>
          </div>

          {/* Производные характеристики */}
          <div className="grid grid-3">
            <Derived label="Инициатива" value={signed(initiative)} sub="мод. Ловкости" />
            <Derived label="Пассивное Восприятие" value={10 + mod(c.scores.wis) + (c.skillProf['Восприятие'] ? prof : 0)} sub="10 + Мдр (+ мастерство)" />
            <Derived label="Бонус мастерства" value={signed(prof)} sub={`уровень ${c.level}`} />
          </div>

          {/* Спасброски */}
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)' }}>Спасброски</h3>
            <p className="text-dim" style={{ fontSize: '0.82rem', marginTop: '-0.4rem' }}>Отметьте владения (обычно два из класса).</p>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
              {ABILITIES.map((a) => {
                const bonus = mod(c.scores[a.key]) + (c.saveProf[a.key] ? prof : 0)
                return (
                  <label key={a.key} className="row" style={{ gap: '0.5rem', cursor: 'pointer', padding: '0.4rem 0.6rem', background: 'var(--ash-950)', borderRadius: 'var(--radius)', border: '1px solid var(--iron-dim)' }}>
                    <input type="checkbox" style={{ width: 'auto' }} checked={!!c.saveProf[a.key]} onChange={() => toggle('saveProf', a.key)} />
                    <span style={{ flex: 1 }}>{a.name}</span>
                    <b className="mono" style={{ color: 'var(--ember-hot)' }}>{signed(bonus)}</b>
                  </label>
                )
              })}
            </div>
          </div>

          {/* Навыки */}
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-title)' }}>Навыки</h3>
            <p className="text-dim" style={{ fontSize: '0.82rem', marginTop: '-0.4rem' }}>Отметьте владения — бонус посчитается автоматически.</p>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.35rem' }}>
              {SKILLS.map(([name, ab]) => {
                const bonus = mod(c.scores[ab]) + (c.skillProf[name] ? prof : 0)
                return (
                  <label key={name} className="row" style={{ gap: '0.5rem', cursor: 'pointer', padding: '0.35rem 0.6rem', fontSize: '0.9rem' }}>
                    <input type="checkbox" style={{ width: 'auto' }} checked={!!c.skillProf[name]} onChange={() => toggle('skillProf', name)} />
                    <span style={{ flex: 1 }}>{name} <span className="text-dim mono" style={{ fontSize: '0.7rem' }}>({ABILITIES.find(x => x.key === ab).abbr})</span></span>
                    <b className="mono" style={{ color: c.skillProf[name] ? 'var(--ember-hot)' : 'var(--bone-dim)' }}>{signed(bonus)}</b>
                  </label>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Оверлей листа персонажа (печать/PDF) */}
      {showSheet && (
        <div className="sheet-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowSheet(false) }}>
          <div style={{ width: 'min(820px, 96vw)' }}>
            <div className="sheet-toolbar">
              <button className="btn btn-primary" onClick={() => window.print()}><Icon name="printer" size={16} /> Печать / Сохранить PDF</button>
              <button className="btn" onClick={() => setShowSheet(false)}><Icon name="close" size={15} /> Закрыть</button>
            </div>
            <CharacterSheet c={c} />
          </div>
        </div>
      )}

      <Toast msg={toast} />
    </main>
  )
}

function Derived({ label, value, sub }) {
  return (
    <div className="framed" style={{ padding: '1.1rem', textAlign: 'center' }}>
      <div style={{ fontSize: '0.78rem', color: 'var(--bone-dim)', letterSpacing: '0.05em' }}>{label}</div>
      <div className="big-num" style={{ margin: '0.3rem 0' }}>{value}</div>
      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--bone-faint)' }}>{sub}</div>
    </div>
  )
}
