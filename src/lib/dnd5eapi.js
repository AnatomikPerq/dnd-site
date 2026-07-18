// Интеграция с открытым D&D 5e API (dnd5eapi.co)
// Используется для библиотеки заклинаний и монстров-основ.
// Всё кэшируется в памяти; при офлайне graceful-degrade.

const BASE = 'https://www.dnd5eapi.co/api'
const cache = new Map()

async function get(path) {
  if (cache.has(path)) return cache.get(path)
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`API ${res.status}`)
  const data = await res.json()
  cache.set(path, data)
  return data
}

export async function listSpells() {
  const data = await get('/spells')
  return data.results // [{index, name, url}]
}

export async function getSpell(index) {
  return get(`/spells/${index}`)
}

export async function listMonsters() {
  const data = await get('/monsters')
  return data.results
}

export async function getMonster(index) {
  return get(`/monsters/${index}`)
}

// Перевод школ магии на «огранки» сеттинга
export const SCHOOL_TO_CUT = {
  Evocation: 'Сырец (Воплощение)',
  Illusion: 'Призма (Иллюзия)',
  Transmutation: 'Спираль (Преобразование)',
  Abjuration: 'Панцирь (Ограждение)',
  Conjuration: 'Игла (Вызов)',
  Divination: 'Око (Прорицание)',
  Enchantment: 'Узел (Очарование)',
  Necromancy: 'Пепельная грань (Некромантия)',
}

// Тип урона -> нужная стихия кристалла
export const DAMAGE_TO_ELEMENT = {
  Fire: 'Огонь',
  Cold: 'Лёд',
  Lightning: 'Молния',
  Thunder: 'Молния',
  Acid: 'Яд',
  Poison: 'Яд',
  Radiant: 'Свет / Жизнь',
  Necrotic: 'Пепел',
  Force: 'Эфир',
  Bludgeoning: 'Камень',
  Piercing: 'Камень',
  Slashing: 'Камень',
}
