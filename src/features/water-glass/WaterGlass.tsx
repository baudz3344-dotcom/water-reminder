type WaterGlassProps = {
  percent: number // từ 0 đến 100 (vượt 100 vẫn nhận, ly chỉ đầy tối đa)
  drunkMl: number
  goalMl: number
}

// Hình học của ly (đơn vị theo viewBox 340 x 336)
const CX = 170
const TOP_Y = 28
const BOTTOM_Y = 306
const TOP_HALF = 80
const BOTTOM_HALF = 60
const CORNER = 16
const WATER_TOP_Y = 40 // mặt nước khi ly đầy
const WATER_BOTTOM_Y = 292 // đáy phần chứa nước
const WATER_HEIGHT = WATER_BOTTOM_Y - WATER_TOP_Y

const GLASS_PATH = [
  `M${CX - TOP_HALF} ${TOP_Y}`,
  `L${CX + TOP_HALF} ${TOP_Y}`,
  `L${CX + BOTTOM_HALF} ${BOTTOM_Y - CORNER}`,
  `Q${CX + BOTTOM_HALF} ${BOTTOM_Y} ${CX + BOTTOM_HALF - CORNER} ${BOTTOM_Y}`,
  `L${CX - BOTTOM_HALF + CORNER} ${BOTTOM_Y}`,
  `Q${CX - BOTTOM_HALF} ${BOTTOM_Y} ${CX - BOTTOM_HALF} ${BOTTOM_Y - CORNER}`,
  'Z',
].join(' ')

const INNER_TOP_HALF = TOP_HALF - 5
const INNER_BOTTOM_HALF = BOTTOM_HALF - 5

const INNER_PATH = [
  `M${CX - INNER_TOP_HALF} ${TOP_Y}`,
  `L${CX + INNER_TOP_HALF} ${TOP_Y}`,
  `L${CX + INNER_BOTTOM_HALF} ${WATER_BOTTOM_Y - 12}`,
  `Q${CX + INNER_BOTTOM_HALF} ${WATER_BOTTOM_Y} ${CX + INNER_BOTTOM_HALF - 12} ${WATER_BOTTOM_Y}`,
  `L${CX - INNER_BOTTOM_HALF + 12} ${WATER_BOTTOM_Y}`,
  `Q${CX - INNER_BOTTOM_HALF} ${WATER_BOTTOM_Y} ${CX - INNER_BOTTOM_HALF} ${WATER_BOTTOM_Y - 12}`,
  'Z',
].join(' ')

// Tạo đường sóng: mỗi chu kỳ gồm một đỉnh và một đáy, phần dưới sóng được tô kín để thành khối nước
function wavePath(period: number, amplitude: number, periods: number): string {
  let d = 'M0 0'
  for (let i = 0; i < periods; i++) {
    const x0 = i * period
    d += ` Q${x0 + period / 4} ${-amplitude * 2} ${x0 + period / 2} 0 T${x0 + period} 0`
  }
  return `${d} V360 H0 Z`
}

const FRONT_WAVE = wavePath(120, 5, 5)
const BACK_WAVE = wavePath(96, 6, 6)

// Vị trí thành ly bên trái/phải ở độ cao y (thành ly hơi loe ra ở trên)
function wallLeftX(y: number): number {
  return CX - TOP_HALF + ((y - TOP_Y) / (BOTTOM_Y - TOP_Y)) * (TOP_HALF - BOTTOM_HALF)
}
function wallRightX(y: number): number {
  return CX + TOP_HALF - ((y - TOP_Y) / (BOTTOM_Y - TOP_Y)) * (TOP_HALF - BOTTOM_HALF)
}

const MARKS = [25, 50, 75, 100]

function formatMl(value: number): string {
  return (Math.round(value / 50) * 50).toLocaleString('vi-VN')
}

export default function WaterGlass({ percent, drunkMl, goalMl }: WaterGlassProps) {
  const safePercent = Math.min(100, Math.max(0, percent))
  const reached = percent >= 100
  // Nước hạ xuống bao nhiêu so với lúc đầy. Ở 0% hạ thêm một đoạn để sóng ẩn hẳn dưới đáy.
  const levelOffset = (1 - safePercent / 100) * WATER_HEIGHT
  const waterOffset = safePercent <= 0 ? WATER_HEIGHT + 24 : levelOffset

  const surfaceY = WATER_TOP_Y + levelOffset
  const tagText = `${drunkMl.toLocaleString('vi-VN')} ml`
  const tagWidth = 22 + tagText.length * 8.4
  const tagX = wallRightX(surfaceY) + 12

  const frontId = reached ? 'waterFrontDone' : 'waterFront'
  const backId = reached ? 'waterBackDone' : 'waterBack'
  const slide = 'transition-transform duration-1000 ease-out'

  return (
    <svg
      viewBox="0 0 340 336"
      className="w-full max-w-[340px] overflow-visible"
      role="img"
      aria-label={`Ly nước đã uống ${drunkMl} trên ${goalMl} ml, đạt ${percent}% mục tiêu`}
    >
      <defs>
        <clipPath id="glass-inner">
          <path d={INNER_PATH} />
        </clipPath>

        <linearGradient id="glassFill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.48" />
        </linearGradient>

        <linearGradient id="waterFront" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="230">
          <stop offset="0" stopColor="#7fe3e2" />
          <stop offset="0.4" stopColor="#2fb4cb" />
          <stop offset="1" stopColor="#0a7592" />
        </linearGradient>
        <linearGradient id="waterBack" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="230">
          <stop offset="0" stopColor="#b6f1ec" />
          <stop offset="1" stopColor="#5fd0d6" />
        </linearGradient>
        <linearGradient id="waterFrontDone" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="230">
          <stop offset="0" stopColor="#8df0cd" />
          <stop offset="0.35" stopColor="#38c9a3" />
          <stop offset="1" stopColor="#0f8f7b" />
        </linearGradient>
        <linearGradient id="waterBackDone" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="230">
          <stop offset="0" stopColor="#c6f7e3" />
          <stop offset="1" stopColor="#73dcc0" />
        </linearGradient>

        <filter id="soft-shadow" x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Bóng đổ dưới đáy ly */}
      <ellipse cx={CX} cy={BOTTOM_Y + 12} rx="74" ry="8" fill="#0e8fa8" opacity="0.28" filter="url(#soft-shadow)" />

      {/* Thân ly trong suốt */}
      <path d={GLASS_PATH} fill="url(#glassFill)" />

      {/* Nước, cắt theo lòng ly */}
      <g clipPath="url(#glass-inner)">
        <g className={slide} style={{ transform: `translateY(${waterOffset}px)` }}>
          <g transform={`translate(60 ${WATER_TOP_Y - 2})`}>
            <path
              d={BACK_WAVE}
              fill={`url(#${backId})`}
              opacity="0.75"
              className="animate-wave-back motion-reduce:animate-none"
            />
          </g>
          <g transform={`translate(60 ${WATER_TOP_Y + 2})`}>
            <path
              d={FRONT_WAVE}
              fill={`url(#${frontId})`}
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="1.6"
              className="animate-wave-front motion-reduce:animate-none"
            />
          </g>
        </g>
      </g>

      {/* Viền, vạch chia và ánh sáng phản chiếu của kính */}
      <path d={GLASS_PATH} fill="none" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="3.5" strokeLinejoin="round" />
      <path d={`M${CX - TOP_HALF + 16} ${TOP_Y + 22} L${CX - BOTTOM_HALF + 10} ${BOTTOM_Y - 40}`} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="7" strokeLinecap="round" />
      <path d={`M${CX + TOP_HALF - 14} ${TOP_Y + 30} L${CX + BOTTOM_HALF - 9} ${BOTTOM_Y - 70}`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <path d={`M${CX - INNER_BOTTOM_HALF + 6} ${WATER_BOTTOM_Y + 3} L${CX + INNER_BOTTOM_HALF - 6} ${WATER_BOTTOM_Y + 3}`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

      {/* Vạch chia ml như cốc đong */}
      {MARKS.map((mark) => {
        const y = WATER_BOTTOM_Y - (mark / 100) * WATER_HEIGHT
        const wall = wallLeftX(y)
        return (
          <g key={mark}>
            <line x1={wall - 12} y1={y} x2={wall - 1} y2={y} stroke="#0e8fa8" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
            <line x1={wall + 5} y1={y} x2={wall + 17} y2={y} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <text x={wall - 17} y={y + 4} textAnchor="end" fontSize="12" fontWeight="600" fill="#073b4c" fillOpacity="0.62" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatMl((goalMl * mark) / 100)}
            </text>
          </g>
        )
      })}

      {/* Nhãn bám theo mặt nước */}
      <g className={slide} style={{ transform: `translateY(${Math.min(waterOffset, WATER_HEIGHT)}px)` }}>
        <g transform={`translate(0 ${WATER_TOP_Y})`}>
          <path
            d={`M${tagX - 9} 0 L${tagX + 1} -13 H${tagX + tagWidth - 8} a8 8 0 0 1 8 8 V5 a8 8 0 0 1 -8 8 H${tagX + 1} Z`}
            fill="#ffffff"
            stroke={reached ? '#38c9a3' : '#3cc5c8'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text x={tagX + 7} y="5" fontSize="15" fontWeight="700" fill="#073b4c" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {tagText}
          </text>
        </g>
      </g>
    </svg>
  )
}
