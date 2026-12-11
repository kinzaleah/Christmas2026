type Props = {
  value: string
  className?: string
  vertical?: boolean
}

/** A decorative barcode whose bar pattern is derived from `value`. */
export function Barcode({ value, className, vertical = false }: Props) {
  const bars: { x: number; w: number }[] = []
  let x = 0
  for (const ch of `*${value}*`) {
    const code = ch.charCodeAt(0)
    for (let bit = 0; bit < 6; bit++) {
      const w = ((code >> bit) & 1) + 1
      if (bit % 2 === 0) bars.push({ x, w })
      x += w + 1
    }
  }

  return (
    <svg
      className={className}
      viewBox={vertical ? `0 0 40 ${x}` : `0 0 ${x} 40`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {bars.map((b) =>
        vertical ? (
          <rect key={b.x} x="0" y={b.x} width="40" height={b.w} fill="#1b1b1b" />
        ) : (
          <rect key={b.x} x={b.x} y="0" width={b.w} height="40" fill="#1b1b1b" />
        ),
      )}
    </svg>
  )
}
