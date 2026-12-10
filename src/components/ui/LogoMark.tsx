interface LogoMarkProps {
  className?: string
  inverted?: boolean
}

/**
 * 20px rounded-square formed from 3 offset violet bars/nodes
 * designed as a "K" abstraction made of connected nodes.
 */
export function LogoMark({ className = 'h-5 w-5', inverted = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        width="20"
        height="20"
        rx="5"
        fill={inverted ? '#222222' : '#171717'}
      />
      <rect x="4" y="4" width="2.5" height="12" rx="1.25" fill="#7957E8" />
      <rect
        x="9"
        y="4.5"
        width="6.5"
        height="2.5"
        rx="1.25"
        transform="rotate(35 9 4.5)"
        fill="#7957E8"
      />
      <rect
        x="8.5"
        y="13.5"
        width="6.5"
        height="2.5"
        rx="1.25"
        transform="rotate(-35 8.5 13.5)"
        fill="#EEE9FF"
      />
      <circle cx="5.25" cy="10" r="1.5" fill="#FFFFFF" />
      <circle cx="14.5" cy="5.5" r="1.5" fill="#7957E8" />
      <circle cx="14.5" cy="14.5" r="1.5" fill="#7957E8" />
    </svg>
  )
}
