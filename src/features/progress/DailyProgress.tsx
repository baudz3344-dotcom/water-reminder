type DailyProgressProps = {
  drunkMl: number
  goalMl: number
  percent: number
}

export default function DailyProgress({ drunkMl, goalMl, percent }: DailyProgressProps) {
  const barPercent = Math.min(100, Math.max(0, percent))

  return (
    <section className="w-full text-center">
      <p className="text-2xl font-semibold text-sky-900">
        {drunkMl.toLocaleString('vi-VN')} / {goalMl.toLocaleString('vi-VN')} ml
      </p>
      <p className="mb-3 text-sky-700">{percent}%</p>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-sky-100"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={barPercent}
      >
        <div
          className="h-full rounded-full bg-sky-500 transition-all duration-700"
          style={{ width: `${barPercent}%` }}
        />
      </div>
    </section>
  )
}