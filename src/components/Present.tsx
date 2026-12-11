import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import paperUrl from '../assets/paddington-paper.svg'
import { PaddingtonBear } from './PaddingtonBear'
import './Present.css'

type Props = {
  onOpened: () => void
}

const COLS = 4
const ROWS = 3
const UNWRAP_MS = 2600
const REDUCED_MOTION_UNWRAP_MS = 400

// Deterministic pseudo-random so each piece flies off in a different (but stable) direction.
function scatter(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export function Present({ onOpened }: Props) {
  const [unwrapping, setUnwrapping] = useState(false)

  const pieces = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS
        const row = Math.floor(i / COLS)
        const dirX = col < COLS / 2 ? -1 : 1
        return {
          key: i,
          style: {
            '--col': col,
            '--row': row,
            '--tx': `${dirX * (120 + scatter(i, 1) * 260)}px`,
            '--ty': `${-80 + scatter(i, 2) * 420}px`,
            '--rot': `${(scatter(i, 3) - 0.5) * 540}deg`,
            '--delay': `${900 + scatter(i, 4) * 450}ms`,
          } as CSSProperties,
        }
      }),
    [],
  )

  const sparkles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        key: i,
        style: {
          '--angle': `${(360 / 18) * i}deg`,
          '--dist': `${140 + scatter(i, 5) * 120}px`,
          '--delay': `${1500 + scatter(i, 6) * 300}ms`,
        } as CSSProperties,
      })),
    [],
  )

  useEffect(() => {
    if (!unwrapping) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(onOpened, reduce ? REDUCED_MOTION_UNWRAP_MS : UNWRAP_MS)
    return () => window.clearTimeout(t)
  }, [unwrapping, onOpened])

  const paper = { '--paper': `url("${paperUrl}")` } as CSSProperties

  return (
    <div className="present-stage">
      <button
        type="button"
        className={`present ${unwrapping ? 'is-unwrapping' : ''}`}
        style={paper}
        onClick={() => setUnwrapping(true)}
        disabled={unwrapping}
        aria-label="Unwrap the present"
      >
        <span className="present__glow" aria-hidden="true" />
        <span className="present__inside" aria-hidden="true">
          <span className="present__rays" />
          <PaddingtonBear className="present__bear-peek" />
        </span>

        <span className="present__box" aria-hidden="true">
          {pieces.map((p) => (
            <span key={p.key} className="present__piece" style={p.style} />
          ))}
          <span className="ribbon ribbon--v" />
          <span className="ribbon ribbon--h" />
        </span>

        <span className="present__lid" aria-hidden="true">
          <span className="ribbon ribbon--lid" />
          <span className="bow">
            <span className="bow__loop bow__loop--l" />
            <span className="bow__loop bow__loop--r" />
            <span className="bow__tail bow__tail--l" />
            <span className="bow__tail bow__tail--r" />
            <span className="bow__knot" />
          </span>
        </span>

        <span className="present__tag" aria-hidden="true">
          <span>Tap to</span>
          <strong>unwrap!</strong>
        </span>

        {sparkles.map((s) => (
          <span key={s.key} className="sparkle" style={s.style} aria-hidden="true" />
        ))}
      </button>
    </div>
  )
}
