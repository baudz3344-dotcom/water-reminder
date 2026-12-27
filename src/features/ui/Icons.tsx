type IconProps = {
  className?: string
  size?: number
}

function baseProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
}

export function DropIcon({
  className,
  size = 24,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <svg {...baseProps(size)} fill={filled ? 'currentColor' : 'none'} className={className}>
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
  )
}

export function BellIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...baseProps(size)} className={className}>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

export function SlidersIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...baseProps(size)} className={className}>
      <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />
    </svg>
  )
}

export function UndoIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...baseProps(size)} className={className}>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
    </svg>
  )
}

export function CheckIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...baseProps(size)} className={className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function MoonIcon({ className, size = 24 }: IconProps) {
  return (
    <svg {...baseProps(size)} className={className}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}
