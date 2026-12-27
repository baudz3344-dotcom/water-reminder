import type { PlannedReminder } from '../../core/schedule'
import { BellIcon, CheckIcon } from '../ui/Icons'

type NextReminderProps = {
  reminder: PlannedReminder | null
  remainingMl: number
}

export default function NextReminder({ reminder, remainingMl }: NextReminderProps) {
  const remainingText = remainingMl.toLocaleString('vi-VN')
  let message: string
  let detail: string
  const done = remainingMl <= 0

  if (done) {
    message = 'Hôm nay không cần nhắc thêm'
    detail = 'Bạn đã đạt mục tiêu'
  } else if (reminder === null) {
    message = 'Hôm nay đã hết lịch nhắc'
    detail = `Còn ${remainingText} ml so với mục tiêu`
  } else {
    message = `Nhắc tiếp theo lúc ${reminder.time}`
    detail = `Gợi ý uống ${reminder.suggestedMl} ml`
  }

  return (
    <section className="mb-5 flex items-center gap-3 rounded-2xl bg-mist/60 px-4 py-3">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-full bg-white ${
          done ? 'text-[#22b08e]' : 'text-tide'
        }`}
      >
        {done ? <CheckIcon size={20} /> : <BellIcon size={20} />}
      </span>
      <div className="min-w-0">
        <p className="font-semibold text-abyss">{message}</p>
        {detail && <p className="text-sm text-abyss/60">{detail}</p>}
      </div>
    </section>
  )
}
