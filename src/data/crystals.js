// КРИСТАЛЛЫ: полная система из Части IV

// Базовые цены чистого кристалла по рангу (сколы = зм)
export const RANK_PRICES = {
  0: 1,      // крошка (за щепоть)
  1: 30,
  2: 120,
  3: 500,
  4: 2000,
  5: 8000,
  6: 25000,  // только по лицензии Дома
}

export const RANK_INFO = [
  { rank: 0, slot: 'заговоры/быт', source: 'отходы огранки, «выдох» печей', note: '1 за щепоть' },
  { rank: 1, slot: '1', source: 'печной от драконов I–II', note: '' },
  { rank: 2, slot: '2', source: 'печной II–III', note: '' },
  { rank: 3, slot: '3', source: 'печной III / сердечный от II', note: '' },
  { rank: 4, slot: '4', source: 'печной IV / сердечный от III', note: '' },
  { rank: 5, slot: '5', source: 'печной V / сердечный от IV', note: '' },
  { rank: 6, slot: '6', source: 'сердечный от V', note: 'свободная продажа запрещена' },
  { rank: 7, slot: '7–9', source: 'Первородные и реликвии богов', note: 'не продаются' },
]

// Стихии (породы драконов) и их цвет
export const ELEMENTS = [
  { key: 'fire',  name: 'Огонь',  css: 'el-fire',  color: 'var(--ember-hot)', breed: 'Огнезевы', mult: 1 },
  { key: 'ice',   name: 'Лёд',    css: 'el-ice',   color: 'var(--storm-hot)', breed: 'Хладобоки', mult: 1 },
  { key: 'water', name: 'Вода',   css: 'el-water', color: 'var(--tide)',      breed: 'Волногривы', mult: 1 },
  { key: 'storm', name: 'Молния', css: 'el-storm', color: '#b9a4ff',          breed: 'Штормовые', mult: 1 },
  { key: 'stone', name: 'Камень', css: 'el-stone', color: '#c9a877',          breed: 'Камнегрызы', mult: 1 },
  { key: 'wind',  name: 'Ветер',  css: 'el-wind',  color: '#cfd8dc',          breed: 'Ветрокрылы', mult: 1 },
  { key: 'grass', name: 'Трава',  css: 'el-grass', color: 'var(--leaf)',      breed: 'Корнероги', mult: 1 },
  { key: 'venom', name: 'Яд',     css: 'el-venom', color: 'var(--venom)',     breed: 'Гнилодыхи', mult: 1 },
  { key: 'life',  name: 'Свет / Жизнь', css: 'el-light', color: 'var(--gold-hot)', breed: 'Зоревые', mult: 3, note: 'единственный источник лечения; ×3 цена' },
  { key: 'ash',   name: 'Пепел / Тьма', css: 'el-ash', color: 'var(--necro)', breed: 'Пепельники', mult: 0.5, note: 'только магия смерти; оборот запрещён (×0.5, но тюрьма)' },
  { key: 'ether', name: 'Эфир',   css: '',         color: 'var(--gold)',      breed: '— (универсальный)', mult: 2, note: 'подходит подо всё; ×2 цена' },
]

// Огранки = школы магии (Часть IV)
export const CUTS = [
  { key: 'raw',     name: 'Сырец',           school: 'Воплощение',    img: 'Грубая друза. Стихия бьёт напрямую: шары, лучи, волны.', exotic: false },
  { key: 'prism',   name: 'Призма',          school: 'Иллюзия',       img: 'Плоские зеркальные грани. Свет и звук преломляются в морок.', exotic: true },
  { key: 'spiral',  name: 'Спираль',         school: 'Преобразование',img: 'Витой камень. Сила течёт, меняя вещество и тело.', exotic: true },
  { key: 'shell',   name: 'Панцирь',         school: 'Ограждение',    img: 'Огранён внутрь себя. Сила держит, а не бьёт: щиты, купола.', exotic: true },
  { key: 'needle',  name: 'Игла',            school: 'Вызов',         img: 'Длинный однолучевой скол. Слуги из стихии, туманный шаг, врата.', exotic: true },
  { key: 'eye',     name: 'Око',             school: 'Прорицание',    img: 'Сфера с пузырьком дыхания. Смотреть сквозь дым, лёд, тьму, время.', exotic: true },
  { key: 'knot',    name: 'Узел',            school: 'Очарование',    img: 'Восьмигранный узел. Резонанс с чужой волей. Полузапрещена.', exotic: true },
  { key: 'ashcut',  name: 'Пепельная грань', school: 'Некромантия',   img: 'Только на пепельных. Тень в камне слушается. Запрещена везде.', exotic: true },
]

// Модификаторы цены
export const PRICE_MODS = {
  cracked: 0.5,       // треснувший
  exoticCut: 1.25,    // экзотическая огранка (+25%)
}

// Расчёт цены кристалла
export function crystalPrice({ rank, elementKey = 'fire', cutKey = 'raw', cracked = false, quantity = 1 }) {
  const base = RANK_PRICES[rank] ?? 0
  const el = ELEMENTS.find((e) => e.key === elementKey) || ELEMENTS[0]
  const cut = CUTS.find((c) => c.key === cutKey) || CUTS[0]
  let price = base * el.mult
  if (cut.exotic) price *= PRICE_MODS.exoticCut
  if (cracked) price *= PRICE_MODS.cracked
  return {
    each: Math.round(price),
    total: Math.round(price) * quantity,
    breakdown: {
      base,
      element: el.name,
      elementMult: el.mult,
      cut: cut.name,
      cutMult: cut.exotic ? PRICE_MODS.exoticCut : 1,
      cracked,
      crackedMult: cracked ? PRICE_MODS.cracked : 1,
    },
  }
}

// Таблица осечек треснувшего кристалла (Приложение Б, d6)
export const MISFIRE_TABLE = [
  { d6: 1, name: 'Разрыв в руках', text: 'Камень детонирует: (ранг)d6 урона своей стихией владельцу, спас Лов УС 12 — половина. Заклинание не происходит.' },
  { d6: 2, name: 'Сорвалось с ладони', text: 'Эффект уходит в случайную точку в 30 фт (d8 — направление).' },
  { d6: 3, name: 'Полсилы', text: 'Заклинание срабатывает: половина урона / длительности / дальности.' },
  { d6: 4, name: 'Вспышка', text: 'Заклинание срабатывает, но кастующий ослеплён до конца своего следующего хода.' },
  { d6: 5, name: 'Резонансный визг', text: 'Заклинание срабатывает; все в 300 фт слышат вой камня и знают место кастующего. Все драконы в миле — тоже.' },
  { d6: 6, name: 'Пшик', text: 'Пыль мёртвая. Камень потрачен впустую. Досадно — и всё.' },
]

// Кристаллы без магии — техника мира (Часть IV)
export const TECH = [
  { name: 'Оружейное гнездо', cost: '50 сколов (врезка)', text: 'Кристалл I–III раскалывается бонусным действием при попадании: +1d6 урона стихии за ранг. Дворфийская «обойма» (200) — 3 камня.' },
  { name: 'Осколочная граната', cost: 'кристалл + 20%', text: 'Бросок 30 фт, радиус 10 фт (15 для III+), спас Лов УС 11+ранг, урон (2×ранг)d6, при успехе половина.' },
  { name: 'Лампа', cost: '2 скола / щепоть', text: 'Свет 15 фт на месяц. Кристалл I в фонаре — 30 фт на год. Так сияет Кальдерхейм.' },
  { name: 'Батареи и машины', cost: '—', text: 'Кристалл в дробилке, стачиваемый микродозами: лифты, помпы, «ползуны», шоковые узды. Дворфийская монополия.' },
]

// Валюта
export const CURRENCY = {
  unit: 'скол',
  desc: 'осколок стандартизированной крошки в свинцовой оправе. 1 скол = 1 зм.',
  bar: 'полено = 50 сколов',
}
