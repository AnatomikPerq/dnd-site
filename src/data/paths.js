// ПУТИ: движок деревьев развития.
// Пять ярусов — 3 / 6 / 10 / 14 / 18. На третьем персонаж выбирает сторону
// (Крыло — за драконов, Крюк — против), дальше ветка растёт по одной на ярус.

import { TREE_VOIN, TREE_VARVAR, TREE_PLUT, TREE_MONAH } from './paths-steel.js'
import { TREE_SLEDOPYT, TREE_DRUID, TREE_PALADIN, TREE_ZHREC } from './paths-wild.js'
import { TREE_VOLSHEBNIK, TREE_CHARODEY, TREE_KOLDUN, TREE_BARD, TREE_IZOBRETATEL } from './paths-arcane.js'

export const TREES = [
  TREE_VOIN, TREE_VARVAR, TREE_PLUT, TREE_MONAH,
  TREE_SLEDOPYT, TREE_DRUID, TREE_PALADIN, TREE_ZHREC,
  TREE_VOLSHEBNIK, TREE_CHARODEY, TREE_KOLDUN, TREE_BARD, TREE_IZOBRETATEL,
]

export const TREE_BY_KEY = Object.fromEntries(TREES.map((t) => [t.key, t]))

/* ---------- ЯРУСЫ ---------- */
export const TIERS = [
  { lvl: 3, name: 'Развилка', text: 'Сторона выбрана. С этого уровня он уже не «просто воин» — он за крыло или против крыла.' },
  { lvl: 6, name: 'Ремесло', text: 'Как именно он это делает. Два способа внутри своей стороны — дальше пути не сходятся.' },
  { lvl: 10, name: 'Мастерство', text: 'Приём, который в округе больше никто не повторит. Здесь персонаж становится известен.' },
  { lvl: 14, name: 'Клеймо', text: 'Слава и её цена. С этого уровня о нём знают враги — и знают, чего от него ждать.' },
  { lvl: 18, name: 'Легенда', text: 'То, за что имя попадёт в песни. Или в приговоры — иногда и туда, и туда.' },
]

export const TIER_LEVELS = TIERS.map((t) => t.lvl)

/* ---------- СТОРОНЫ ---------- */
export const SIDES = {
  pro: {
    key: 'pro', name: 'Крыло', full: 'За драконов', color: 'var(--storm-hot)', icon: 'wing',
    text: 'Он вкладывается в дракона: кормит, лечит, снимает узды, растит, летает. Сила такого персонажа — не в нём одном, и в этом её слабость и её размах.',
  },
  anti: {
    key: 'anti', name: 'Крюк', full: 'Против драконов', color: 'var(--blood)', icon: 'harpoon',
    text: 'Он умеет снимать крыло с неба. Гарпун, сеть, яд, печать, тишина — что угодно, лишь бы небо перестало быть чужим преимуществом.',
  },
  core: { key: 'core', name: 'Основа', full: 'Класс', color: 'var(--bone-dim)', icon: 'scales', text: '' },
}

/* ---------- ОСИ МОЩНОСТИ ---------- */
export const AXES = [
  { key: 'dmg', name: 'Урон', icon: 'sword', color: 'var(--ember-hot)', text: 'Сколько снимает за раунд и по скольким целям.' },
  { key: 'tank', name: 'Стойкость', icon: 'shield', color: 'var(--storm-hot)', text: 'Сколько держит сам и сколько держит за других.' },
  { key: 'ctrl', name: 'Контроль', icon: 'chain', color: 'var(--necro)', text: 'Насколько сильно диктует врагу, что тому делать.' },
  { key: 'util', name: 'Утилита', icon: 'tools', color: 'var(--gold-hot)', text: 'Всё, что решает сцены вне боя: разведка, снабжение, переговоры, взлом.' },
  { key: 'drake', name: 'Драконье', icon: 'dragon', color: 'var(--leaf)', text: 'Насколько билд завязан на драконов — в любую сторону. Высокое значение значит, что без драконов в сюжете половина фишек молчит.' },
]

export const AXIS_KEYS = AXES.map((a) => a.key)
const zero = () => ({ dmg: 0, tank: 0, ctrl: 0, util: 0, drake: 0 })

/* ---------- НАВИГАЦИЯ ПО ДЕРЕВУ ---------- */
export const nodesAt = (tree, lvl) => tree.nodes.filter((n) => n.lvl === lvl)
export const nodeById = (tree, id) => tree.nodes.find((n) => n.id === id)
export const childrenOf = (tree, id) => tree.nodes.filter((n) => n.parent === id)

// Цепочка от корня до узла
export function chainOf(tree, nodeId) {
  const out = []
  let cur = nodeById(tree, nodeId)
  while (cur) {
    out.unshift(cur)
    cur = cur.parent ? nodeById(tree, cur.parent) : null
  }
  return out
}

// Все четыре законченных пути класса
export function fullChains(tree) {
  return nodesAt(tree, 18).map((leaf) => chainOf(tree, leaf.id))
}

// Ветка, продолжающая цепочку до 18-го (первая попавшаяся) — для предпросмотра
export function extendChain(tree, nodeId) {
  let cur = nodeById(tree, nodeId)
  const out = []
  while (cur) {
    const kids = childrenOf(tree, cur.id)
    if (!kids.length) break
    cur = kids[0]
    out.push(cur)
  }
  return out
}

/* ---------- МОЩНОСТЬ ---------- */
export function powerOf(tree, nodes, level = 20) {
  const sum = { ...tree.base }
  const taken = []
  for (const n of nodes) {
    if (n.lvl > level) continue
    taken.push(n)
    for (const k of AXIS_KEYS) sum[k] += n.power[k] || 0
  }
  const total = AXIS_KEYS.reduce((a, k) => a + sum[k], 0)
  const weight = Math.round(sum.dmg * 1.2 + sum.tank * 1.0 + sum.ctrl * 1.1 + sum.util * 0.7 + sum.drake * 0.8)
  return { ...sum, total, weight, taken, level }
}

// Максимум по каждой оси среди всех законченных билдов всех классов — для нормировки радара
export const AXIS_MAX = (() => {
  const m = zero()
  for (const tree of TREES) {
    for (const chain of fullChains(tree)) {
      const p = powerOf(tree, chain)
      for (const k of AXIS_KEYS) m[k] = Math.max(m[k], p[k])
    }
  }
  return m
})()

export const WEIGHT_MAX = (() => {
  let max = 0
  for (const tree of TREES) {
    for (const chain of fullChains(tree)) max = Math.max(max, powerOf(tree, chain).weight)
  }
  return max
})()

/* Профиль билда: две ведущие оси */
export function profileOf(power) {
  const sorted = AXIS_KEYS
    .map((k) => ({ k, v: power[k], rel: power[k] / (AXIS_MAX[k] || 1) }))
    .sort((a, b) => b.rel - a.rel)
  const names = { dmg: 'Урон', tank: 'Скала', ctrl: 'Тиски', util: 'Ключ', drake: 'Крыло' }
  const first = names[sorted[0].k]
  const second = names[sorted[1].k]
  return {
    label: `${first} · ${second}`,
    top: sorted.slice(0, 2).map((s) => s.k),
    verdict:
      sorted[0].rel > 0.85 ? 'Профиль экстремальный: в своей роли он лучший за столом и почти пустой во всём остальном.'
      : sorted[0].rel > 0.65 ? 'Профиль выраженный: у него есть чёткая работа в бою, и он делает её хорошо.'
      : 'Профиль ровный: везде крепкий середняк, нигде не провал.',
  }
}

/* Оценка «на каком уровне угрозы играет» */
export function threatOf(weight) {
  const r = weight / WEIGHT_MAX
  if (r < 0.35) return { name: 'Фронтир', text: 'Ловчие, стражники, дикие ранга I–II. Обычная жизнь Осколков.', color: 'var(--bone-dim)' }
  if (r < 0.55) return { name: 'Ротный', text: 'Держит бой против роты Ржавых Крюков или Гончей стаи.', color: 'var(--leaf)' }
  if (r < 0.75) return { name: 'Именной', text: 'О нём знают в Домах. Против него шлют не патруль, а отряд с именами.', color: 'var(--storm-hot)' }
  if (r < 0.9) return { name: 'Крыло', text: 'Сам по себе — военная единица. Старший дракон говорит с ним как с равным.', color: 'var(--ember-hot)' }
  return { name: 'Легенда', text: 'В его присутствии меняются планы Империи. Это уже не персонаж, это событие.', color: 'var(--gold-hot)' }
}

/* ---------- ПРАВИЛА ЗА СТОЛОМ ---------- */
export const PATH_RULES = [
  ['Ярусы', 'Развилки на 3, 6, 10, 14 и 18 уровнях. На каждом ярусе — ровно один выбор, и он не отменяется автоматически.'],
  ['Сторона', 'Выбор на 3-м уровне — сюжетный, а не механический. Мастер обязан заранее дать материал для обеих сторон: и спасённого дракона, и сожжённую деревню.'],
  ['Ветка не смешивается', 'Узел 6-го уровня открывает только свою ветку дальше. Никаких «взять фишку из соседней» — иначе все четыре пути превратятся в один.'],
  ['Перековка', 'Один раз за кампанию персонаж может сменить ветку — но не сторону. Это стоит уровня простоя, сцены и обычно кого-то из НИП.'],
  ['Смена стороны', 'Только через сюжет: смерть побратима, освобождение из печи, предательство Дома. Механически — полный сброс дерева и −1 уровень на восстановление. Такое должно случаться в кампании раз или ни разу.'],
  ['Мультикласс', 'Работает как обычно, но дерево считается по каждому классу отдельно и от его собственного уровня. Ярус 18-го уровня мультиклассеру почти недостижим — так и задумано.'],
  ['Мощность — не баланс', 'Числа на этой странице сравнивают билды между собой, а не обещают равенство. Разрыв в 10–15% нормален; разрыв вдвое означает, что мастеру пора подкрутить сцены, а не лист персонажа.'],
]

export const PATH_INTRO =
  'Уровни здесь дают медленно, и это осознанно: за время между третьим и шестым персонаж должен успеть узнать мир, увидеть печь изнутри и решить, на чьей он стороне. Дерево — не витрина способностей, а список вопросов, на которые игроку придётся ответить.'
