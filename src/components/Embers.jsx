import { useMemo } from 'react'

// Летящие вверх угли — атмосфера кузни/пожара
export default function Embers({ count = 26 }) {
  const bits = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = 1 + Math.random() * 3
      const isStorm = Math.random() > 0.82 // редкие «штормовые» голубые искры
      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration: 9 + Math.random() * 16,
        delay: Math.random() * 18,
        drift: (Math.random() - 0.5) * 160,
        storm: isStorm,
      }
    })
  }, [count])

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
            background: b.storm ? 'var(--storm-hot)' : 'var(--ember-hot)',
            boxShadow: b.storm
              ? '0 0 6px 1px var(--storm)'
              : '0 0 6px 1px var(--ember)',
          }}
        />
      ))}
    </div>
  )
}
