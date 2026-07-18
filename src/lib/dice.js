// Броски костей и разбор нотации вида "2d6+3", "1d20", "d8"

export function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1
}

export function rollN(n, sides) {
  const rolls = []
  for (let i = 0; i < n; i++) rolls.push(rollDie(sides))
  return rolls
}

// Разбор "2d6+3" -> { count, sides, mod }
export function parseNotation(str) {
  const m = String(str).trim().toLowerCase().replace(/\s/g, '').match(/^(\d*)d(\d+)([+-]\d+)?$/)
  if (!m) return null
  return {
    count: m[1] ? parseInt(m[1], 10) : 1,
    sides: parseInt(m[2], 10),
    mod: m[3] ? parseInt(m[3], 10) : 0,
  }
}

export function roll(notation, { adv = false, dis = false } = {}) {
  const p = parseNotation(notation)
  if (!p) return null
  // Преимущество/помеха только для одиночного d20
  if ((adv || dis) && p.count === 1 && p.sides === 20) {
    const a = rollDie(20)
    const b = rollDie(20)
    const chosen = adv ? Math.max(a, b) : Math.min(a, b)
    return {
      rolls: [a, b],
      chosen,
      mod: p.mod,
      total: chosen + p.mod,
      notation,
      mode: adv ? 'преимущество' : 'помеха',
    }
  }
  const rolls = rollN(p.count, p.sides)
  const sum = rolls.reduce((s, r) => s + r, 0)
  return {
    rolls,
    mod: p.mod,
    total: sum + p.mod,
    notation,
    sides: p.sides,
    count: p.count,
  }
}

// d20-проверка против УС
export function check(bonus = 0, dc = 10, opts = {}) {
  const r = roll('1d20', opts)
  const total = r.chosen != null ? r.chosen + bonus : r.total + bonus - r.mod
  const nat = r.chosen != null ? r.chosen : r.rolls[0]
  return {
    ...r,
    bonus,
    dc,
    total,
    nat,
    success: total >= dc,
    crit: nat === 20,
    fumble: nat === 1,
  }
}
