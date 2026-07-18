import { mod, fmtMod, signed } from './UI.jsx'

const ABILITIES = [
  ['str', 'СИЛ', 'Сила'], ['dex', 'ЛОВ', 'Ловкость'], ['con', 'ТЕЛ', 'Телосложение'],
  ['int', 'ИНТ', 'Интеллект'], ['wis', 'МДР', 'Мудрость'], ['cha', 'ХАР', 'Харизма'],
]
const SKILLS = [
  ['Акробатика', 'dex'], ['Анализ', 'int'], ['Атлетика', 'str'], ['Восприятие', 'wis'],
  ['Выживание', 'wis'], ['Выступление', 'cha'], ['Запугивание', 'cha'], ['История', 'int'],
  ['Ловкость рук', 'dex'], ['Магия', 'int'], ['Медицина', 'wis'], ['Обман', 'cha'],
  ['Природа', 'int'], ['Проницательность', 'wis'], ['Религия', 'int'], ['Скрытность', 'dex'],
  ['Убеждение', 'cha'], ['Уход за животными', 'wis'],
]
const PROF = (lvl) => Math.ceil(lvl / 4) + 1

export default function CharacterSheet({ c }) {
  const prof = PROF(c.level)
  const s = c.scores
  const passivePerc = 10 + mod(s.wis) + (c.skillProf?.['Восприятие'] ? prof : 0)

  return (
    <div className="char-sheet">
      <div className="cs-head">
        <div>
          <h1 className="cs-name">{c.name || 'Безымянный герой'}</h1>
          <div className="cs-sub">{[c.race, c.cls].filter(Boolean).join(' · ') || 'раса и класс не выбраны'} · уровень {c.level}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'Cinzel Decorative, serif', fontSize: '0.85rem', color: '#6a3410' }}>ПЕПЕЛ И ЧЕШУЯ</div>
          <div style={{ fontSize: '0.72rem', color: '#6a5a40' }}>лист героя фронтира</div>
        </div>
      </div>

      {/* Характеристики */}
      <div className="cs-grid">
        {ABILITIES.map(([k, abbr]) => (
          <div key={k} className="cs-ability">
            <div className="n">{abbr}</div>
            <div className="v">{s[k]}</div>
            <div className="m">{fmtMod(s[k])}</div>
          </div>
        ))}
      </div>

      {/* Производные */}
      <div className="cs-stats">
        <div className="cs-stat"><div className="lbl">Бонус мастерства</div><div className="num">{signed(prof)}</div></div>
        <div className="cs-stat"><div className="lbl">Инициатива</div><div className="num">{signed(mod(s.dex))}</div></div>
        <div className="cs-stat"><div className="lbl">Пасс. Восприятие</div><div className="num">{passivePerc}</div></div>
        <div className="cs-stat"><div className="lbl">КД (без брони)</div><div className="num">{10 + mod(s.dex)}</div></div>
      </div>

      <div className="cs-cols">
        {/* Спасброски */}
        <div>
          <div className="cs-section-title">Спасброски</div>
          {ABILITIES.map(([k, , name]) => {
            const p = !!c.saveProf?.[k]
            return (
              <div key={k} className={`cs-line ${p ? 'prof' : ''}`}>
                <span>{p ? '◆' : '◇'} {name}</span>
                <b>{signed(mod(s[k]) + (p ? prof : 0))}</b>
              </div>
            )
          })}
        </div>

        {/* Навыки */}
        <div>
          <div className="cs-section-title">Навыки</div>
          {SKILLS.map(([name, ab]) => {
            const p = !!c.skillProf?.[name]
            return (
              <div key={name} className={`cs-line ${p ? 'prof' : ''}`}>
                <span>{p ? '◆' : '◇'} {name}</span>
                <b>{signed(mod(s[ab]) + (p ? prof : 0))}</b>
              </div>
            )
          })}
        </div>
      </div>

      <div className="cs-foot">
        ◆ — владение · Сгенерировано на Верстаке Мастера «Пепел и Чешуя». Метод: {methodName(c.method)}.
      </div>
    </div>
  )
}

function methodName(m) {
  return { pointbuy: 'point-buy 27', array: 'стандартный набор', roll: '4d6 отбросить наименьший', manual: 'ручной ввод' }[m] || m
}
