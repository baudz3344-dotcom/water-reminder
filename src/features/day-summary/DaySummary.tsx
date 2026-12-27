import { MoonIcon } from '../ui/Icons'

type DaySummaryProps = {
  drunkMl: number
  goalMl: number
  percent: number
}

export default function DaySummary({ drunkMl, goalMl, percent }: DaySummaryProps) {
  const message =
    percent >= 100
      ? 'Bạn đã đạt mục tiêu hôm nay. Chúc bạn ngủ ngon!'
      : `Hôm nay bạn đã uống ${percent}% mục tiêu. Ngày mai mình tiếp tục nhé.`

  return (
    <section className="mb-5 rounded-3xl bg-gradient-to-br from-abyss to-[#0b6178] p-4 text-white shadow-[0_16px_34px_-18px_rgba(7,59,76,0.9)]">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-[#b6f1ec]">
          <MoonIcon size={20} />
        </span>
        <p className="font-semibold">Tổng kết hôm nay</p>
      </div>
      <p className="mt-3 text-[28px] leading-none font-semibold tracking-tight tabular-nums">
        {drunkMl.toLocaleString('vi-VN')}
        <span className="text-lg font-medium text-white/70"> / {goalMl.toLocaleString('vi-VN')} ml</span>
      </p>
      <p className="mt-2 text-sm text-white/80">{message}</p>
    </section>
  )
}
