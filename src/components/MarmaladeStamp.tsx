import { useId } from "react";

type Props = {
  className?: string;
};

/** A rubber-stamp style badge with a marmalade sandwich in the middle. */
export function MarmaladeStamp({ className }: Props) {
  const ringId = useId();

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id={ringId} d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
      </defs>

      <g fill="none" stroke="currentColor" opacity="0.8">
        <circle cx="60" cy="60" r="56" strokeWidth="3" />
        <circle cx="60" cy="60" r="51" strokeWidth="1" />
        <circle cx="60" cy="60" r="34" strokeWidth="1" />
      </g>
      <text fill="currentColor" opacity="0.8" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="'Courier Prime', 'Courier New', monospace">
        <textPath href={`#${ringId}`} startOffset="0">
          EMERGENCY ✦ MARMALADE ✦ SANDWICH ✦
        </textPath>
      </text>

      {/* Sandwich: back slice, marmalade oozing out, front slice */}
      <g transform="translate(60 60) rotate(-8) scale(1.05)" strokeLinejoin="round">
        <path
          d="M-12 13 L-12 -9 C-19 -10 -19 -22 -9 -22 C-5 -26 11 -26 15 -22 C25 -22 25 -10 18 -9 L18 13 Z"
          fill="#e2b66f"
          stroke="#8a5a22"
          strokeWidth="3"
        />
        <path
          d="M-17 8 L18 8 L18 18 Q15 25 12 18 Q9 27 5 18 Q1 24 -2 18 Q-6 26 -10 18 Q-13 23 -17 18 Z"
          fill="#f08a1c"
          stroke="#b85d06"
          strokeWidth="1"
        />
        <path
          d="M-15 16 L-15 -6 C-22 -7 -22 -19 -12 -19 C-8 -23 8 -23 12 -19 C22 -19 22 -7 15 -6 L15 16 Z"
          fill="#fbecc8"
          stroke="#b07434"
          strokeWidth="3.5"
        />
        <circle cx="-6" cy="-6" r="0.9" fill="#d9bb84" />
        <circle cx="5" cy="-10" r="0.9" fill="#d9bb84" />
        <circle cx="2" cy="4" r="0.9" fill="#d9bb84" />
        <circle cx="-4" cy="9" r="0.9" fill="#d9bb84" />
        <circle cx="8" cy="7" r="0.9" fill="#d9bb84" />
      </g>
    </svg>
  );
}
