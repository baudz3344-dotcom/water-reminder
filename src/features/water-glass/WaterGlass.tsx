type WaterGlassProps = {
  percent: number // từ 0 đến 100
}

const GLASS_PATH =
  'M20 20 L180 20 L160 270 Q158 280 148 280 L52 280 Q42 280 40 270 Z'

export default function WaterGlass({ percent }: WaterGlassProps) {
  const safePercent = Math.min(100, Math.max(0, percent))
  // Phần chứa nước cao 260 đơn vị (từ y = 20 đến y = 280)
  const hidden = ((100 - safePercent) / 100) * 260

  return (
    <svg
      viewBox="0 0 200 300"
      className="h-72 w-48"
      role="img"
      aria-label={`Ly nước đã đầy ${safePercent}%`}
    >
      <defs>
        <clipPath id="glass-clip">
          <path d={GLASS_PATH} />
        </clipPath>
      </defs>

      <path d={GLASS_PATH} className="fill-white" />

      <g clipPath="url(#glass-clip)">
        <rect
          x="0"
          y="20"
          width="200"
          height="260"
          className="fill-sky-400 transition-transform duration-700 ease-out"
          style={{ transform: `translateY(${hidden}px)` }}
        />
      </g>

      <path
        d={GLASS_PATH}
        className="fill-none stroke-sky-300"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  )
}