type Props = {
  className?: string
  title?: string
}

/** An original, hand-drawn style illustration of a bear in a red hat and blue duffle coat. */
export function PaddingtonBear({ className, title = 'Paddington Bear' }: Props) {
  return (
    <svg className={className} viewBox="0 0 200 240" role="img" aria-label={title}>
      <title>{title}</title>
      {/* Duffle coat */}
      <path d="M38 240 L52 168 Q100 146 148 168 L162 240 Z" fill="#1f5fa8" />
      <path d="M100 160 L100 240" stroke="#174a85" strokeWidth="3" />
      <path d="M52 168 Q100 196 148 168 L140 160 Q100 178 60 160 Z" fill="#174a85" />
      {/* Toggles */}
      {[188, 208, 228].map((y) => (
        <g key={y}>
          <path d={`M92 ${y} H108`} stroke="#3a2a1a" strokeWidth="1.5" />
          <rect x="94" y={y - 3} width="12" height="6" rx="3" fill="#e6c58f" stroke="#8a6a3a" />
        </g>
      ))}
      {/* Luggage label */}
      <g transform="rotate(-12 140 200)">
        <path d="M122 186 L128 182" stroke="#6b5a40" strokeWidth="1" />
        <rect x="126" y="186" width="34" height="22" rx="2" fill="#fffaf0" stroke="#b8a888" />
        <circle cx="130" cy="197" r="1.6" fill="#b8a888" />
        <text x="145" y="194" fontSize="3.6" textAnchor="middle" fill="#333" fontFamily="serif">
          PLEASE LOOK
        </text>
        <text x="145" y="199" fontSize="3.6" textAnchor="middle" fill="#333" fontFamily="serif">
          AFTER THIS BEAR.
        </text>
        <text x="145" y="204" fontSize="3.6" textAnchor="middle" fill="#333" fontFamily="serif">
          THANK YOU.
        </text>
      </g>
      {/* Ears */}
      <circle cx="52" cy="98" r="17" fill="#7a4a22" />
      <circle cx="52" cy="98" r="9" fill="#b9814a" />
      <circle cx="148" cy="98" r="17" fill="#7a4a22" />
      <circle cx="148" cy="98" r="9" fill="#b9814a" />
      {/* Head */}
      <ellipse cx="100" cy="116" rx="52" ry="48" fill="#8b5a2b" />
      {/* Muzzle */}
      <ellipse cx="100" cy="136" rx="30" ry="22" fill="#d2a06a" />
      <ellipse cx="100" cy="124" rx="11" ry="8" fill="#1d1410" />
      <ellipse cx="96" cy="121" rx="3" ry="1.8" fill="#fff" opacity="0.6" />
      <path d="M100 132 V140 M88 142 Q100 152 112 142" stroke="#1d1410" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="78" cy="106" r="9" fill="#fff" />
      <circle cx="122" cy="106" r="9" fill="#fff" />
      <circle cx="80" cy="107" r="5" fill="#1d1410" />
      <circle cx="120" cy="107" r="5" fill="#1d1410" />
      <circle cx="82" cy="105" r="1.6" fill="#fff" />
      <circle cx="122" cy="105" r="1.6" fill="#fff" />
      {/* Bush hat */}
      <path d="M58 80 Q60 34 100 30 Q140 34 142 80 Z" fill="#c8102e" />
      <path d="M60 70 Q100 60 140 70 L141 78 Q100 68 59 78 Z" fill="#8e0b21" />
      <path d="M26 84 Q100 54 174 84 Q178 94 166 92 Q100 74 34 92 Q22 94 26 84 Z" fill="#d81b3a" />
      <path d="M34 92 Q100 74 166 92" stroke="#8e0b21" strokeWidth="2" fill="none" />
    </svg>
  )
}
