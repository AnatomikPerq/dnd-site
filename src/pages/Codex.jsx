import { useState, useMemo } from 'react'
import { RANK_INFO, RANK_PRICES, ELEMENTS, CUTS, MISFIRE_TABLE, TECH } from '../data/crystals.js'
import { RANKS, TRUST_SCALE, AIR_STANCES } from '../data/dragons.js'
import Icon from '../components/Icon.jsx'
import { PageCrest } from '../components/Ornaments.jsx'

// Плоский индекс справочных статей для поиска
function buildIndex() {
  const items = []
  RANK_INFO.forEach((r) => items.push({
    cat: 'Кристаллы', title: `Кристалл ранга ${r.rank}`,
    text: `Ячейка ${r.slot}. Откуда: ${r.source}. Цена чистого: ${RANK_PRICES[r.rank] ?? '—'} сколов. ${r.note}`,
  }))
  ELEMENTS.forEach((e) => items.push({
    cat: 'Стихии', title: `${e.name} (${e.breed})`,
    text: `Множитель цены ×${e.mult}. ${e.note || ''}`,
  }))
  CUTS.forEach((c) => items.push({
    cat: 'Огранки', title: `${c.name} — ${c.school}`,
    text: `${c.img}${c.exotic ? ' Экзотическая огранка: +25% к цене.' : ''}`,
  }))
  MISFIRE_TABLE.forEach((m) => items.push({
    cat: 'Осечки (d6)', title: `${m.d6}. ${m.name}`,
    text: m.text,
  }))
  TECH.forEach((t) => items.push({ cat: 'Техника', title: t.name, text: `${t.cost}. ${t.text}` }))
  RANKS.forEach((r) => items.push({
    cat: 'Ранги драконов', title: `${r.rank} — ${r.name}`,
    text: `Разум: ${r.mind}. CR ${r.cr}. ${r.behavior}`,
  }))
  TRUST_SCALE.forEach((s) => items.push({
    cat: 'Шкала доверия', title: `${s.val > 0 ? '+' : ''}${s.val} — ${s.stage}`,
    text: s.desc,
  }))
  AIR_STANCES.forEach((s) => items.push({ cat: 'Воздушный бой', title: `Стойка «${s.name}» (${s.tag})`, text: s.text }))

  // Ключевые правила
  const RULES = [
    ['Правило каста', 'Ранг кристалла = уровень ячейки. Раздроби кристалл ранга N, чтобы наложить заклинание N уровня. Персонаж должен знать заклинание и иметь доступ к ячейкам этого уровня.'],
    ['Апкаст', 'Кристалл рангом выше можно потратить — заклинание считается наложенным на ранге кристалла. Кристалл ниже нужного ранга форму не потянет.'],
    ['Треснувший кристалл', '×0.5 цена. При использовании бросьте d20: при 1–4 — осечка (см. таблицу d6).'],
    ['Эфир', 'Универсальная стихия, подходит подо всё, но ×2 цена.'],
    ['Лечение', 'Только кристаллы Жизни (Зоревые), ×3 цена. Хилка в этом мире — роскошь.'],
    ['Заговоры', 'Не тратят кристаллы: фокусный осколок в оправе. Потерял фокус — оправить новый (10 сколов, час).'],
    ['Ритуалы', 'Без траты ранга, сжигают 1 скол крошки по контуру круга.'],
    ['Кристаллы не восстанавливаются', 'Это боеприпасы: покупают, находят, снимают с трупов, получают пайком.'],
    ['Протянутая рука', 'Раз в сцену: откажись от действия и защиты, протяни ладонь. Стадия −1+ → дракон касается: +1 без броска. −2 и ниже → моральный d20: 8+ уходит, 7− атакует.'],
    ['Цепь подчинения', 'Дракон подчиняется существу на 2+ ранга выше — глубже разума. Прирученный III даёт команды диким I.'],
    ['Пикирование', 'Снижение 60+ фт: следующая атака с преимуществом и +2d6; цель — спас Сил УС 8+бонус атаки или сбита с ног.'],
    ['Валюта', 'Скол = 1 зм. Полено = 50 сколов. Скол — осколок крошки в свинцовой оправе.'],
    ['Узда подавления', 'Кристалл Пепла II в раме, 400 сколов. Разряд при неповиновении: 2d8 молнии, недееспособность (Тел УС 13). Ранг IV+ не подчиняется.'],
    ['Два режима магии', 'А «Суровый»: только кристаллы, паёк 25–40 сколов/уровень/день + «последний козырь» раз в отдых. Б «Простой»: обычные ячейки 5e + кристаллы сверх.'],
  ]
  RULES.forEach(([t, d]) => items.push({ cat: 'Ключевые правила', title: t, text: d }))
  return items
}

export default function Codex() {
  const [q, setQ] = useState('')
  const index = useMemo(buildIndex, [])

  const filtered = useMemo(() => {
    if (!q.trim()) return index
    const s = q.toLowerCase()
    return index.filter((i) => i.title.toLowerCase().includes(s) || i.text.toLowerCase().includes(s) || i.cat.toLowerCase().includes(s))
  }, [q, index])

  const byCat = useMemo(() => {
    const map = {}
    filtered.forEach((i) => { (map[i.cat] = map[i.cat] || []).push(i) })
    return map
  }, [filtered])

  return (
    <main className="page">
      <PageCrest
        eyebrow="Компендиум · Быстрый доступ"
        sub="Поиск по всем правилам, ценам и таблицам мира. Наберите «осечка», «эфир», «пикирование», «узда» — что угодно."
      >Справочник</PageCrest>

      <input
        placeholder="Поиск по правилам, ценам, стихиям, рангам…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ fontSize: '1.05rem', padding: '0.8rem 1rem', marginBottom: '0.6rem' }}
      />
      <p className="text-dim" style={{ fontSize: '0.82rem' }}>Найдено статей: {filtered.length}</p>

      <div className="stack" style={{ gap: '2rem', marginTop: '1rem' }}>
        {Object.entries(byCat).map(([cat, items]) => (
          <div key={cat}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--ember-hot)', borderBottom: '1px solid var(--border-hot)', paddingBottom: '0.4rem' }}>{cat}</h3>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '0.6rem' }}>
              {items.map((i, idx) => (
                <div key={idx} className="muted-box">
                  <b style={{ fontFamily: 'var(--font-title)' }}>{i.title}</b>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.86rem', color: 'var(--bone-dim)' }}>{i.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="muted-box" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <Icon name="search" size={34} style={{ opacity: 0.5 }} />
            <p className="text-dim">Ничего не найдено по запросу «{q}». Попробуйте другое слово.</p>
          </div>
        )}
      </div>
    </main>
  )
}
