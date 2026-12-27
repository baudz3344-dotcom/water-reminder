type DailyProgressProps = {
  drunkMl: number
  goalMl: number
  percent: number
}

export default function DailyProgress({ drunkMl, goalMl, percent }: DailyProgressProps) {
  const barPercent = Math.min(100, Math.max(0, percent))
  const reached = percent >= 100
  const remainingMl = Math.max(0, goalMl - drunkMl)
  const goalText = goalMl.toLocaleString('vi-VN')

  let title: string
  let detail: string
  if (drunkMl <= 0) {
    title = 'Chưa uống ngụm nào hôm nay'
    detail = `Mục tiêu hôm nay là ${goalText} ml`
  } else if (reached) {
    title = 'Bạn đã đạt mục tiêu hôm nay'
    detail = `Đã uống ${drunkMl.toLocaleString('vi-VN')} ml trên mục tiêu ${goalText} ml`
  } else {
    title = `Bạn đã uống ${percent}% mục tiêu`
    detail = `Còn ${remainingMl.toLocaleString('vi-VN')} ml nữa là đủ ${goalText} ml`
  }

  return (
    <section className="mt-3 w-full text-center">
      <p className="text-[22px] leading-tight font-semibold tracking-tight text-abyss">{title}</p>
      <p className="mt-1 text-[15px] text-abyss/65">{detail}</p>
      <div
        className="mx-auto mt-4 h-2 w-full max-w-[300px] overflow-hidden rounded-full bg-abyss/10"
        role="progressbar"
        aria-label="Tiến độ mục tiêu hôm nay"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={barPercent}
      >
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            reached
              ? 'bg-gradient-to-r from-[#5fe0b9] to-[#22b08e]'
              : 'bg-gradient-to-r from-lagoon to-tide'
          }`}
          style={{ width: `${barPercent}%` }}
        />
      </div>
    </section>
  )
}
