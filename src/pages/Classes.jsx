import { Link } from 'react-router-dom'
import { CLASSES } from '../data/classes.js'
import Icon from '../components/Icon.jsx'
import { PageCrest, Ornate } from '../components/Ornaments.jsx'

export default function Classes() {
  return (
    <main className="page">
      <PageCrest sub="Каждый класс получает драконий вектор — переосмысление и фирменный подкласс. Разница между воином и магом не «может/не может пользоваться кристаллами», а как он дробит камень: как бомбу или как кисть художника.">
        Классы
      </PageCrest>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '1.2rem' }}>
        {CLASSES.map((c) => (
          <Ornate key={c.name} style={{ padding: '1.5rem' }} corner={38}>
            <div className="row" style={{ gap: '0.9rem', alignItems: 'center', marginBottom: '0.4rem' }}>
              <span className={`ic-medallion ${c.caster ? 'storm' : ''}`}><Icon name={c.icon} size={26} /></span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>{c.name}</h3>
                <span className="mono text-ember" style={{ fontSize: '0.78rem' }}>{c.tag}</span>
              </div>
              {c.caster && <span className="chip chip-storm" style={{ marginLeft: 'auto' }}>заклинатель</span>}
              {!c.caster && <span className="chip" style={{ marginLeft: 'auto' }}>не-заклинатель</span>}
            </div>
            <p style={{ color: 'var(--bone-dim)', fontSize: '0.9rem' }}>{c.rework}</p>
            {c.subs.length > 0 && (
              <div className="stack" style={{ gap: '0.5rem', marginTop: '0.6rem' }}>
                {c.subs.map(([n, d]) => (
                  <div key={n} className="muted-box" style={{ fontSize: '0.86rem' }}>
                    <b className="text-ember">{n}.</b> <span className="text-dim">{d}</span>
                  </div>
                ))}
              </div>
            )}
          </Ornate>
        ))}
      </div>

      <div className="muted-box" style={{ marginTop: '2rem', borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="compassTool" size={17} /> Развилка на третьем уровне.</b>
        <span className="text-dim"> Всё, что выше, — это класс до третьего уровня. Дальше каждый раскалывается надвое:
          Крыло (за драконов) или Крюк (против), а потом ярусы 6, 10, 14 и 18 ведут ветку до легенды.
          Полное дерево с фишками, расчётом мощности и сравнением путей — на странице <Link to="/puti">Пути</Link>.</span>
      </div>

      <div className="muted-box" style={{ marginTop: '0.8rem', borderColor: 'var(--border-hot)' }}>
        <b className="text-ember"><Icon name="tools" size={17} /> Мультикласс и гибкость.</b>
        <span className="text-dim"> Система кристаллов едина для всех, поэтому любые сочетания работают из коробки:
          воин/гранильщик — «боевой инженер», плут/названый — «вор на службе дракона»,
          варвар/побратим — «всадник-берсерк». Поощряйте.</span>
      </div>
    </main>
  )
}
