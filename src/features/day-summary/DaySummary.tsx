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
    <section className="w-full rounded-2xl bg-white px-4 py-3 text-center shadow-sm">
      <p className="font-semibold text-sky-900">Tổng kết hôm nay</p>
      <p className="text-sky-900">
        {drunkMl.toLocaleString('vi-VN')} / {goalMl.toLocaleString('vi-VN')} ml ({percent}%)
      </p>
      <p className="text-sm text-sky-700">{message}</p>
    </section>
  )
}