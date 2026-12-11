import { useMemo, type CSSProperties } from 'react'

const FLAKES = 60

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.17 + salt * 13.73) * 10000
  return x - Math.floor(x)
}

export function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKES }, (_, i) => ({
        key: i,
        style: {
          left: `${rand(i, 1) * 100}%`,
          '--size': `${2 + rand(i, 2) * 5}px`,
          '--duration': `${8 + rand(i, 3) * 10}s`,
          '--delay': `${-rand(i, 4) * 18}s`,
          '--drift': `${(rand(i, 5) - 0.5) * 120}px`,
          opacity: 0.4 + rand(i, 6) * 0.6,
        } as CSSProperties,
      })),
    [],
  )

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f) => (
        <span key={f.key} className="snowflake" style={f.style} />
      ))}
    </div>
  )
}
