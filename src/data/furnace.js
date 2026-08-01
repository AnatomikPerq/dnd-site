// ПЕЧЬ: экономика дыхания. Доить или убить — главный расчёт мира.
//
// Два режима съёма примиряют старую формулу «печной = ранг дракона» с еженедельной дойкой:
//   штатный съём (каждую неделю)  → камень ранга дракона МИНУС один: печь берёт излишек;
//   полная выкладка (раз в месяц) → камень ранга дракона, но стачивает исток втрое быстрее.
// Сердечный камень (забой) — ранг дракона ПЛЮС один. Пепельный (труп, умерший сам) — минус один.

import { RANK_PRICES, ELEMENTS } from './crystals.js'

export const ROMAN = ['—', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

/* ---------- ЗАКОН ДЕСЯТИ ---------- */
export const TEN_LAW = {
  title: 'Закон Кальдера, он же правило десяти',
  rule: 'По массе осевшего дыхания камень ранга N равен десяти камням ранга N−1. Так считают печники: «полено на ранг».',
  price: 'Цена при этом растёт всего вчетверо за ранг. Значит, единица силы в крупном камне в два с половиной раза дешевле, чем в мелочи.',
  why: 'Отсюда весь рынок: Дома продают мелочь простолюдину втридорога, а крупняк держат у себя. Бедный маг всегда переплачивает — не за камень, за дробность.',
  fission: 'Обратно не работает. Расколотый камень — это пыль, а не десять камней помельче: решётка ломается, дыхание уходит в воздух. Дробление ради наживы — байка для новичков.',
}

// Шихтовка (сплав мелочи в камень рангом выше)
export const FUSION = {
  need: 10,
  waste: 2,
  text: 'Шихтовка: 12 камней ранга N−1 в тигле под драконьим жаром дают 1 камень ранга N (десять по закону, два в потери). Проверка Аркана или инструментов гранильщика УС 12 + ранг, час на ранг.',
  fail: 'Провал — шихта спекается в треснувший камень. Провал на 5+ — вся закладка в пыль.',
  math: 'Считать деньги при этом бессмысленно: 12 камней I ранга стоят 360 сколов, а камень II — 120. Шихтуют не ради выгоды, а когда ранг нужен здесь и сейчас, а купить негде.',
  exception: 'Исключение — Гранильщик (волшебник): он видит решётку и сплавляет два камня в один ранг выше. Именно поэтому Дома платят гранильщикам столько, сколько платят.',
}

/* ---------- РЕЖИМЫ СЪЁМА ---------- */
// wear — сколько единиц ресурса истока сгорает; hatred — прирост Ненависти за неделю
export const HARVEST_MODES = [
  {
    key: 'gentle',
    name: 'Вольный съём',
    short: 'дракон дышит сам',
    perWeek: 0.5,
    rankShift: -1,
    wear: 1,
    hatred: 0,
    crackedBase: 0,
    needTrust: true,
    color: 'var(--storm-hot)',
    text: 'Раз в две недели, по согласию, без узды. Камень всегда чистый: спокойное дыхание садится ровно. Требует Доверие +2 и выше — либо изобретателя-Печника с переносной печью.',
    cost: 'Вдвое медленнее, зато дракон остаётся союзником, а не станком.',
  },
  {
    key: 'standard',
    name: 'Штатный съём',
    short: 'как у Домов',
    perWeek: 1,
    rankShift: -1,
    wear: 1,
    hatred: 0.25,
    crackedBase: 0,
    color: 'var(--ember-hot)',
    text: 'Классика печей: стержни снимают раз в неделю, как соты. Дракон под уздой, кормлен, осмотрен. Гуманность здесь — форма технического обслуживания.',
    cost: 'Ненависть +1 в месяц. Дракон помнит каждую неделю.',
  },
  {
    key: 'full',
    name: 'Полная выкладка',
    short: 'раз в месяц до дна',
    perWeek: 1,
    rankShift: -1,
    wear: 1,
    hatred: 0.25,
    cycle: { every: 4, rankShift: 0, wear: 3, hatred: 1 },
    crackedBase: 0.15,
    color: 'var(--gold-hot)',
    text: 'Штатный съём плюс раз в четыре недели — выжимка до дна: дракона держат в жерле, пока не пойдёт кровь с дымом. Камень выходит ранга самого дракона — тот самый «печной = ранг» из прейскуранта Дома.',
    cost: 'Каждая выкладка стачивает исток втрое и добавляет Ненависти +1. Часть камней идёт с изъяном.',
  },
  {
    key: 'squeeze',
    name: 'Выжимание',
    short: 'списать поголовье',
    perWeek: 2,
    rankShift: -1,
    wear: 3,
    hatred: 2,
    crackedBase: 0.6,
    breaks: true,
    color: 'var(--blood)',
    text: 'Два съёма в неделю, без отдыха и почти без корма. Так поступают, когда цена на камень взлетела, а дракона всё равно решено списать до конца сезона.',
    cost: 'Почти всё выходит треснувшим, Ненависть +2 в неделю, дракон ломается за месяцы. После такого исток гаснет и сердечный камень выходит на ранг ниже.',
  },
]

/* ---------- СОСТОЯНИЕ ДРАКОНА ---------- */
export const CONDITIONS = [
  { key: 'healthy', name: 'Здоров и сыт', cracked: 0, color: 'var(--leaf)', text: 'Чистые камни. Дорого в корме, дёшево в браке.' },
  { key: 'tired', name: 'Измучен', cracked: 0.3, color: 'var(--gold)', text: 'Треть камней с изъяном: дыхание идёт рывками.' },
  { key: 'broken', name: 'Сломлен', cracked: 0.7, color: 'var(--blood)', text: 'Почти всё в брак. Печная песня из такой камеры — та, которую Слушающие зовут плачем.' },
]

/* ---------- СОДЕРЖАНИЕ (сколов в неделю) ---------- */
export const UPKEEP = {
  //          ранг:  I   II   III   IV    V
  feed:      { 1: 3, 2: 8, 3: 20, 4: 55, 5: 150 },
  guard:     { 1: 2, 2: 6, 3: 18, 4: 60, 5: 200 },
  yokeCost: 400,
  yokeNote: 'Узда подавления — 400 сколов у Дома по лицензии. Без неё штатный съём и выжимание невозможны: дракон просто не дышит в жерло.',
}

/* ---------- НАЛОГИ И ЛИЦЕНЗИИ ---------- */
export const TAX = {
  furnace: 0.2,
  heart: 0.3,
  text: 'Лицензированная печь платит Дому 20% с оборота печных камней и 30% с сердечного. Нелицензированная не платит ничего — до первой проверки: конфискация поголовья, штраф вдесятеро, хозяину — верёвка.',
}

/* ---------- РЕСУРС ИСТОКА ---------- */
export const HEART_POOL = {
  perRank: 20,
  text: 'Исток не бездонный. Ресурс дракона — 20 съёмов на каждый его ранг. Когда ресурс выбран, дракон садится на ранг: исток мельчает, дыхание слабеет, печной камень идёт рангом ниже.',
  cruel: 'И это не только про камни. Ранг дракона — это его разум. Когтистый, который «сел» до Гончей, забывает слова. Своё имя — последним. Старые печные драконы потому и тупые звери, что их выдоили до звериного.',
}

/* ---------- РИСК ---------- */
export const RISK = {
  text: 'Каждую неделю бросайте d100: срыв случается при результате не больше Ненависти × 3. Срыв — по таблице сломленного дракона (Часть VII): бьётся и получает разряд, атакует ближайшего или воет так, что слышат все драконы в миле.',
  escape: 'На Ненависти 10 узда больше не держит волю: дракон ждёт первой ошибки. Снимете узду — нападёт насмерть и никогда не станет союзником.',
  table: [
    { hate: '1–2', chance: '3–6%', note: 'Огрызается, портит стержни. Неделя съёма впустую.' },
    { hate: '3–5', chance: '9–15%', note: 'Пробует крыло на прочность решётки. Ремонт: 50 сколов.' },
    { hate: '6–9', chance: '18–27%', note: 'Калечит надзирателя. Дом требует объяснений.' },
    { hate: '10+', chance: '30%+', note: 'Ждёт. Просто ждёт. И однажды дожидается.' },
  ],
}

/* ---------- ЧТО ДАЁТ ЗАБОЙ ---------- */
export const KILL = {
  heartRule: 'Сердечный камень — ранг дракона плюс один. Это и есть джекпот: исток, который зверь копил всю жизнь, целиком и сразу.',
  cut: 'Вырезать исток — час работы и проверка Медицины или Природы УС 15. Провал — камень выходит треснувшим (вдвое дешевле). Плут-Свежеватель делает это за минуту и без броска.',
  carcass: 0.12,
  carcassNote: 'Туша идёт в дело: чешуя на броню, кость на рукояти, зубы на наконечники, кровь на флюс. Ещё примерно 12% от цены сердечного камня — и неделя разделки.',
  ashNote: 'Если дракон умер сам — от старости, ран или печи — исток гаснет наполовину: пепельный камень ранга дракона минус один. Потому Дома и не ждут естественной смерти.',
}

/* ---------- ВСПОМОГАТЕЛЬНОЕ ---------- */
const clampRank = (r) => Math.max(0, Math.min(7, r))
export const heartRankOf = (dragonRank) => clampRank(dragonRank + 1)
export const priceOf = (rank, elMult = 1, cracked = false) =>
  Math.round((RANK_PRICES[clampRank(rank)] ?? 0) * elMult * (cracked ? 0.5 : 1))

export const elementMult = (key) => ELEMENTS.find((e) => e.key === key)?.mult ?? 1

/* ============================================================
   РАСЧЁТ: неделя за неделей
   ============================================================ */
export function farmPlan({
  rank = 3,
  weeks = 52,
  mode = 'standard',
  condition = 'tired',
  elementKey = 'fire',
  licensed = true,
}) {
  const m = HARVEST_MODES.find((x) => x.key === mode) || HARVEST_MODES[1]
  const cond = CONDITIONS.find((c) => c.key === condition) || CONDITIONS[1]
  const elMult = elementMult(elementKey)
  const crackedShare = Math.min(0.95, cond.cracked + (m.crackedBase || 0))

  let dragonRank = rank
  let pool = HEART_POOL.perRank * rank
  let hatred = 0
  let gross = 0
  let upkeep = 0
  let stoneCount = 0
  let carry = 0 // накопитель для дробной выработки вольного съёма
  const byRank = {}
  const timeline = []
  const drops = []

  for (let w = 1; w <= weeks; w++) {
    // содержание
    upkeep += (UPKEEP.feed[dragonRank] ?? 200) + (UPKEEP.guard[dragonRank] ?? 250)

    // выработка недели
    carry += m.perWeek
    const stones = Math.floor(carry)
    carry -= stones
    for (let i = 0; i < stones; i++) {
      const r = clampRank(dragonRank + m.rankShift)
      const clean = priceOf(r, elMult, false)
      const dirty = priceOf(r, elMult, true)
      gross += clean * (1 - crackedShare) + dirty * crackedShare
      stoneCount++
      byRank[r] = (byRank[r] || 0) + 1
      pool -= m.wear
    }
    hatred += m.hatred

    // месячная выкладка
    if (m.cycle && w % m.cycle.every === 0) {
      const r = clampRank(dragonRank + m.cycle.rankShift)
      const clean = priceOf(r, elMult, false)
      const dirty = priceOf(r, elMult, true)
      gross += clean * (1 - crackedShare) + dirty * crackedShare
      stoneCount++
      byRank[r] = (byRank[r] || 0) + 1
      pool -= m.cycle.wear
      hatred += m.cycle.hatred
    }

    // исток сел
    while (pool <= 0 && dragonRank > 1) {
      dragonRank--
      drops.push({ week: w, to: dragonRank })
      pool += HEART_POOL.perRank * dragonRank
    }

    timeline.push({ week: w, gross: Math.round(gross), net: Math.round(gross * (licensed ? 1 - TAX.furnace : 1) - upkeep), rank: dragonRank })
  }

  const tax = licensed ? gross * TAX.furnace : 0
  const net = gross - tax - upkeep
  // Ненависть — шкала 0–10 из Части VII: на десятке узда уже не держит волю
  const hate = Math.min(10, Math.round(hatred * 10) / 10)
  const incident = Math.min(0.95, 1 - Math.pow(1 - Math.min(0.3, hate * 0.03), Math.max(1, weeks)))

  // сколько будет стоить сердце ПОСЛЕ дойки
  const endHeart = killPlan({ rank: dragonRank, elementKey, licensed, squeezed: !!m.breaks })

  return {
    mode: m,
    cond,
    weeks,
    stoneCount,
    byRank,
    gross: Math.round(gross),
    tax: Math.round(tax),
    upkeep: Math.round(upkeep),
    net: Math.round(net),
    hatred: hate,
    incident,
    dragonRankStart: rank,
    dragonRankEnd: dragonRank,
    drops,
    crackedShare,
    timeline,
    endHeart,
    total: Math.round(net + endHeart.net),
    perWeek: Math.round(net / Math.max(1, weeks)),
  }
}

/* Забой прямо сейчас */
export function killPlan({ rank = 3, elementKey = 'fire', licensed = true, squeezed = false, butcher = true }) {
  const elMult = elementMult(elementKey)
  const hr = clampRank(heartRankOf(rank) - (squeezed ? 1 : 0))
  const heart = priceOf(hr, elMult, false)
  const carcass = butcher ? Math.round(heart * KILL.carcass) : 0
  const gross = heart + carcass
  const tax = licensed ? gross * TAX.heart : 0
  return {
    heartRank: hr,
    heart,
    carcass,
    gross: Math.round(gross),
    tax: Math.round(tax),
    net: Math.round(gross - tax),
    squeezed,
  }
}

/* Сравнение двух путей — то самое решение за столом */
export function compare(params) {
  const farm = farmPlan(params)
  const kill = killPlan({ rank: params.rank, elementKey: params.elementKey, licensed: params.licensed })
  const ratio = kill.net > 0 ? farm.total / kill.net : 0
  // недель до окупаемости забоя
  let breakEven = null
  for (const t of farm.timeline) {
    if (t.net >= kill.net) { breakEven = t.week; break }
  }
  return {
    farm,
    kill,
    ratio: Math.round(ratio * 100) / 100,
    breakEven,
    verdict:
      ratio >= 1.6 ? 'Доить. Разница такая, что Дом построит вокруг этого дракона посёлок.'
      : ratio >= 1.05 ? 'Доить, но впритык: любая неделя простоя съедает выгоду.'
      : ratio >= 0.95 ? 'Паритет. Решает не бухгалтерия, а совесть — или срок сдачи заказа.'
      : 'Забой выгоднее. Именно так Дома и «списывают поголовье», когда цена подскочила.',
  }
}

/* ---------- СПРАВКА: ЧТО ДАЁТ КАКОЙ ДРАКОН ---------- */
export const YIELD_TABLE = [1, 2, 3, 4, 5].map((r) => ({
  rank: r,
  roman: ROMAN[r],
  weekly: clampRank(r - 1),
  full: r,
  heart: heartRankOf(r),
  ash: clampRank(r - 1),
  weeklyPrice: priceOf(clampRank(r - 1)),
  heartPrice: priceOf(heartRankOf(r)),
  pool: HEART_POOL.perRank * r,
}))

/* ---------- ПРАВИЛА ОДНОЙ СТРОКОЙ ---------- */
export const FURNACE_RULES = [
  ['Штатный съём', 'Раз в неделю, камень ранга дракона минус один. Это «излишек» дыхания — то, что печь берёт, не убивая.'],
  ['Полная выкладка', 'Раз в месяц, камень ранга самого дракона. Стачивает исток втрое. Прейскурант Дома пишут по ней — отсюда и старая формула «печной = ранг».'],
  ['Сердечный камень', 'Ранг дракона плюс один, сразу и целиком. Цена быстрых денег: дракона больше нет.'],
  ['Пепельный камень', 'Ранг минус один. Снимают с того, кто умер сам. Половина истока гаснет вместе со зверем.'],
  ['Ресурс истока', '20 съёмов на ранг. Выбрали — дракон сел на ранг: и в камне, и в разуме.'],
  ['Чистота', 'Камень чист ровно настолько, насколько цел дракон. Треснувший — вдвое дешевле и с осечкой на d20 ≤ 4.'],
  ['Закон десяти', 'Камень ранга N = десять камней ранга N−1 по массе, но всего вчетверо по цене. Мелочь всегда переплачена.'],
  ['Стихия решает', 'Зоревой в печи — состояние: жизнь идёт втрое дороже. Поэтому их и выбили почти всех.'],
]

/* ---------- ГОТОВЫЕ СЦЕНАРИИ ДЛЯ СТОЛА ---------- */
export const CASES = [
  {
    name: 'Соседский Гончий',
    setup: { rank: 2, weeks: 36, mode: 'standard', condition: 'tired', elementKey: 'fire', licensed: true },
    hook: 'Ржавые Крюки держат в сарае Гончую и предлагают партии долю. Тридцать шесть недель — и ни неделей больше: на сороковой её ресурс кончится, она сядет до Дикаря, и сердечный камень разом подешевеет вчетверо. Двиньте ползунок за 40 недель — вся выгода исчезнет на глазах.',
  },
  {
    name: 'Когтистая под уздой',
    setup: { rank: 3, weeks: 78, mode: 'full', condition: 'tired', elementKey: 'storm', licensed: true },
    hook: 'Печь Дома в Скельдвике. Полтора года выкладки — и она забудет, как её зовут. Партия знает её имя.',
  },
  {
    name: 'Зоревая в подвале',
    setup: { rank: 3, weeks: 52, mode: 'gentle', condition: 'healthy', elementKey: 'life', licensed: false },
    hook: 'Последняя Зоревая, о которой знают четверо. Вольный съём, никакой лицензии. Лечение для целого фронтира — и смертный приговор всем причастным.',
  },
  {
    name: 'Списание поголовья',
    setup: { rank: 4, weeks: 26, mode: 'squeeze', condition: 'broken', elementKey: 'ice', licensed: true },
    hook: 'Цена на камень взлетела, Дом выжимает Старшего до конца квартала. Полгода — и от мудреца остаётся мясо. Считать при этом никто не стал: выжимание уничтожает стоимость, забой в первый же день дал бы больше. Дом сжигает актив ради выручки этого квартала — и это самая человеческая деталь во всём сеттинге.',
  },
]
