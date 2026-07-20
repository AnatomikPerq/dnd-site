import { useMemo } from 'react'

// Летящие вверх угли + оседающий пепел — атмосфера кузни/пожара
export default function Embers({ count = 30, ashCount = 14 }) {
  const bits = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = 1 + Math.random() * 3
      const isStorm = Math.random() > 0.82 // редкие «штормовые» голубые искры
      const isGold = !isStorm && Math.random() > 0.88 // и совсем редкие золотые
      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration: 9 + Math.random() * 16,
        delay: Math.random() * 18,
        drift: (Math.random() - 0.5) * 160,
        storm: isStorm,
        gold: isGold,
      }
    })
  }, [count])

  const ash = useMemo(() => {
    return Array.from({ length: ashCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1.5 + Math.random() * 2,
      duration: 20 + Math.random() * 18,
      delay: Math.random() * 24,
      drift: (Math.random() - 0.5) * 120,
    }))
  }, [ashCount])

  return (
    <div className="embers" aria-hidden="true">
      {bits.map((b) => (
        <span
          key={b.id}
          className="ember"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            '--drift': `${b.drift}px`,
            background: b.storm ? 'var(--storm-hot)' : b.gold ? 'var(--gold-hot)' : 'var(--ember-hot)',
            boxShadow: b.storm
              ? '0 0 6px 1px var(--storm)'
              : b.gold
                ? '0 0 6px 1px var(--gold)'
                : '0 0 6px 1px var(--ember)',
          }}
        />
      ))}
      {ash.map((a) => (
        <span
          key={`a${a.id}`}
          className="ashbit"
          style={{
            left: `${a.left}%`,
            width: `${a.size}px`,
            height: `${a.size}px`,
            animationDuration: `${a.duration}s`,
            animationDelay: `${a.delay}s`,
            '--drift': `${a.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
