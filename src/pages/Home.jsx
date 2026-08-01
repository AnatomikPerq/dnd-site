import { Link } from 'react-router-dom'
import { DragonSilhouette, Crystal } from '../components/UI.jsx'
import Icon from '../components/Icon.jsx'
import { WingDivider, ScaleDivider, DragonCrest, ScaleField, WingWatermark, Ornate } from '../components/Ornaments.jsx'

const PILLARS = [
  { icon: 'furnace', title: 'Жестокость обыденна', text: 'Зло здесь — не тёмный властелин, а квартальный отчёт Печного Дома. Люди греются кристальными лампами и не думают, откуда свет.' },
  { icon: 'dragon', title: 'Дракон — это личность', text: 'Любая сцена с драконом ранга III и выше — это сцена с персонажем, а не с монстром. У него есть желания, страх, гордость и память.' },
  { icon: 'hand', title: 'Приручение — отношения', text: 'Доверие зарабатывается поступками, а не броском. Порабощение возможно, работает — и всегда аукается.' },
  { icon: 'crystal', title: 'Магия конечна и осязаема', text: 'Каждое заклинание — раздавленный в ладонях кристалл, за которым стоит чьё-то дыхание. Игроки должны чувствовать вес этого.' },
]

const TOOLS = [
  { to: '/puti', icon: 'compassTool', title: 'Пути: дерево развития', desc: 'Развилки на 3, 6, 10, 14 и 18 уровнях. Крыло или Крюк, 4 законченных билда на класс, расчёт мощности и сравнение.', tag: 'Дерево', tone: 'gold' },
  { to: '/krugi', icon: 'orb', title: 'Магические круги', desc: 'Чертёжный стол: чернила из камня, девять фигур, печати на коже, усиления. Круг рисуется на глазах.', tag: 'Конструктор', tone: 'storm' },
  { to: '/pech', icon: 'furnace', title: 'Печь: доить или убить', desc: 'Доход по неделям против сердечного камня: износ истока, Ненависть, риск срыва, график и вердикт.', tag: 'Калькулятор', tone: '' },
  { to: '/kuznica', icon: 'anvil', title: 'Кузница персонажа', desc: 'Расчёт характеристик: point-buy, стандартный набор, модификаторы, спасброски, печать листа.', tag: 'Калькулятор', tone: '' },
  { to: '/kristally', icon: 'crystal', title: 'Кристаллы', desc: 'Цены по рангам и стихиям, помощник каста, бросок осечки, урон гнёзд и гранат.', tag: 'Калькулятор', tone: 'storm' },
  { to: '/doverie', icon: 'dragon', title: 'Шкала Доверия', desc: 'Трекер драконов −3…+3, журнал поступков, «протянутая рука». Сохраняется.', tag: 'Трекер', tone: 'gold' },
  { to: '/kompanon', icon: 'egg', title: 'Дракон-компаньон', desc: 'Рост по вехам: от дракончика до взрослого. Стойки полёта и механика Уз.', tag: 'Трекер', tone: 'venom' },
  { to: '/simbioz', icon: 'claw', title: 'Симбиоз', desc: 'Классовые дары дракону: новый дар каждые два уровня. Считает КД, урон, доверие и перки пары.', tag: 'Калькулятор', tone: 'gold' },
  { to: '/plavilnya', icon: 'ingot', title: 'Плавильня', desc: 'Сплавы драконьего дыхания: от серянки до жеодита. Класс металла = ранг дракона. Цена, свойства, брак.', tag: 'Калькулятор', tone: '' },
  { to: '/kosti', icon: 'dice', title: 'Кости', desc: 'Объёмный бросок с кувырком, проверки против УС, преимущество и помеха.', tag: 'Инструмент', tone: 'necro' },
  { to: '/vstrechi', icon: 'target', title: 'Встречи на Осколках', desc: 'Генератор случайных встреч по тирам: локация, кто, осложнение, знамение, добыча.', tag: 'Генератор', tone: '' },
  { to: '/bestiariy', icon: 'book', title: 'Бестиарий', desc: 'Статблоки сеттинга плюс библиотека заклинаний и монстров из D&D 5e API.', tag: 'Справочник', tone: 'storm' },
]

const LORE = [
  { to: '/karta', icon: 'compass', title: 'Карта Осколков', text: 'Интерактивный атлас архипелага: порт, кланы, заставы, гнездовья.' },
  { to: '/drakony', icon: 'dragon', title: 'Драконы', text: 'Ранги разума, породы-стихии, биология истока, приручение и полёт.' },
  { to: '/stihii', icon: 'bolt', title: 'Стихии', text: 'Десять стихий, колесо контр, дуэльный калькулятор, гибриды и стихийные острова.' },
  { to: '/klassy', icon: 'sword', title: 'Классы', text: '13 классов, переработанных под драконов и кристаллы.' },
  { to: '/sessiya-1', icon: 'scroll', title: 'Сессия 1', text: '«Пепельный Контракт» — 9 сцен, 6 прологов, секреты мастера.' },
]

export default function Home() {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="hero">
        <div className="hero-bg">
          <DragonSilhouette
            style={{
              position: 'absolute', top: '4%', right: '-6%',
              width: 'min(780px, 80vw)', opacity: 0.85,
              animation: 'floatSlow 9s ease-in-out infinite',
            }}
          />
          {/* Дальний дракон пересекает небо раз в минуту */}
          <div className="hero-flyer">
            <DragonSilhouette style={{ width: 220 }} />
          </div>
          <div className="hero-fog f1" />
          <div className="hero-fog f2" />
          <ScaleField opacity={0.035} style={{ color: 'var(--bone)' }} />
        </div>
        <div className="hero-lightning" />
        <div className="hero-glow" />

        <div className="hero-inner">
          <div className="fade-up" style={{ marginBottom: '0.6rem' }}>
            <DragonCrest size={104} color="var(--ember)" opacity={0.95} />
          </div>
          <span className="eyebrow fade-up">Кампания тёмного фэнтези · D&amp;D 5e</span>
          <h1 className="fade-up">
            <span className="title-ash">ПЕПЕЛ</span>
            <span className="amp"> &amp; </span>
            <span className="title-scale">ЧЕШУЯ</span>
          </h1>
          <div className="fade-up-2" style={{ margin: '0.4rem 0 1rem' }}>
            <WingDivider width={520} opacity={0.7} />
          </div>
          <p className="hero-tagline fade-up-2">
            Мир, где магию добывают из драконов — а драконы это помнят.
            Люди победили не мечом, а печью. Двести лет спустя небо собирается мстить.
          </p>
          <div className="hero-cta fade-up-3">
            <Link to="/mir" className="btn btn-primary"><Icon name="compass" size={17} /> Войти в мир</Link>
            <Link to="/kuznica" className="btn"><Icon name="anvil" size={17} /> Создать персонажа</Link>
            <Link to="/sessiya-1" className="btn"><Icon name="scroll" size={17} /> Запустить Сессию 1</Link>
          </div>

          <blockquote className="hero-quote fade-up-3">
            «Небо принадлежало им. Мы отняли его по осколку.»
            <cite>— надпись над воротами Кальдерхейма</cite>
          </blockquote>
        </div>
      </section>

      {/* ===================== ИНСТРУМЕНТЫ ===================== */}
      <section className="section" style={{ position: 'relative' }}>
        <WingWatermark side="left" top="4%" size={680} opacity={0.04} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-head crest-head">
            <span className="eyebrow">Верстак мастера</span>
            <h2>Инструменты кампании</h2>
            <p>Живая механика: считает, бросает, помнит. Всё, что нужно за столом.</p>
            <div className="wing-sep" style={{ margin: '1.2rem 0 0' }}><ScaleDivider /></div>
          </div>

          <div className="grid grid-auto">
            {TOOLS.map((t) => (
              <Link key={t.to} to={t.to} className="tool-tile ornate">
                <span className={`ic-medallion ${t.tone}`}><Icon name={t.icon} size={26} /></span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span className="tile-tag">{t.tag} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== СТОЛПЫ ===================== */}
      <section className="section scaled" style={{ background: 'linear-gradient(180deg, transparent, rgba(12,12,16,0.7), transparent)' }}>
        <ScaleField opacity={0.04} style={{ color: 'var(--ember)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-head">
            <span className="eyebrow">Тон и правда мира</span>
            <h2>Четыре столпа</h2>
            <p>Проверяйте каждую сессию по ним — на них держится тёмное фэнтези «Пепла и Чешуи».</p>
          </div>

          <div className="grid grid-2">
            {PILLARS.map((p, i) => (
              <Ornate key={i} style={{ padding: '1.4rem 1.5rem' }} corner={38}>
                <div className="row" style={{ gap: '1rem', alignItems: 'flex-start' }}>
                  <span className="ic-medallion"><Icon name={p.icon} size={26} /></span>
                  <div>
                    <h3 style={{ margin: '0 0 0.3rem', fontFamily: 'var(--font-title)' }}>{p.title}</h3>
                    <p style={{ margin: 0, color: 'var(--bone-dim)' }}>{p.text}</p>
                  </div>
                </div>
              </Ornate>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== ЭКОНОМИКА КРИСТАЛЛОВ ===================== */}
      <section className="section" style={{ position: 'relative' }}>
        <WingWatermark side="right" top="8%" size={700} opacity={0.04} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="grid grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow">Двигатель конфликта</span>
              <h2 style={{ fontFamily: 'var(--font-display)' }}>Жестокая арифметика Домов</h2>
              <p className="text-dim dropcap">
                Внутри каждого дракона растёт <b className="text-ember">исток</b> — живой орган-жеода, в котором
                зверь копит стихию всю жизнь. Живого дракона «доят» в печи годами. Но мёртвый даёт
                <b className="text-gold"> сердечный кристалл</b> — джекпот на ранг выше — сразу.
              </p>
              <p className="text-dim">
                Дракон ранга III в печи приносит 3–4 кристалла в год и живёт лет десять. Его сердечный
                кристалл стоит как четыре годовых «удоя» — сразу. Когда цены растут, Дома «списывают
                поголовье». Никакой злобы. Только бухгалтерия.
              </p>
              <Link to="/kristally" className="btn btn-storm" style={{ marginTop: '0.5rem' }}>
                <Icon name="crystal" size={17} /> Кристальный калькулятор
              </Link>
            </div>

            <Ornate style={{ padding: '2rem 1.5rem' }} color="var(--gold)">
              <div className="row" style={{ gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { c: 'var(--ember)', t: 'ПЕЧНОЙ', s: 'ранг = ранг' },
                  { c: 'var(--gold-hot)', t: 'СЕРДЕЧНЫЙ', s: 'ранг +1' },
                  { c: 'var(--necro)', t: 'ПЕПЕЛЬНЫЙ', s: 'ранг −1' },
                ].map((x) => (
                  <div key={x.t} style={{ textAlign: 'center' }}>
                    <Crystal size={54} color={x.c} />
                    <div className="mono" style={{ marginTop: '0.6rem', fontSize: '0.72rem', color: 'var(--bone-dim)' }}>
                      {x.t}<br />{x.s}
                    </div>
                  </div>
                ))}
              </div>
            </Ornate>
          </div>
        </div>
      </section>

      {/* ===================== КОМПЕНДИУМ ===================== */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Компендиум</span>
            <h2>Знание о мире</h2>
            <div className="wing-sep" style={{ margin: '1rem 0 0' }}><WingDivider width={400} opacity={0.55} /></div>
          </div>
          <div className="grid grid-4">
            {LORE.map((l) => (
              <Link key={l.to} to={l.to} className="card forged" style={{ textAlign: 'center' }}>
                <span className="ic-medallion" style={{ margin: '0 auto 0.6rem' }}><Icon name={l.icon} size={26} /></span>
                <h3 style={{ fontFamily: 'var(--font-title)', margin: '0 0 0.3rem' }}>{l.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bone-dim)' }}>{l.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
