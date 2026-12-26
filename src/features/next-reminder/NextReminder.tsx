import type { PlannedReminder } from '../../core/schedule'

type NextReminderProps = {
  reminder: PlannedReminder | null
  remainingMl: number
}

export default function NextReminder({ reminder, remainingMl }: NextReminderProps) {
  const remainingText = remainingMl.toLocaleString('vi-VN')
  let message: string
  let detail = ''

  if (remainingMl <= 0) {
    message = 'Bạn đã đạt mục tiêu hôm nay'
  } else if (reminder === null) {
    message = 'Hôm nay đã hết lịch nhắc'
    detail = `Còn ${remainingText} ml so với mục tiêu`
  } else {
    message = `Nhắc tiếp theo lúc ${reminder.time}`
    detail = `Gợi ý ${reminder.suggestedMl} ml · còn ${remainingText} ml đến mục tiêu`
  }

  return (
    <section className="w-full rounded-2xl bg-white px-4 py-3 text-center shadow-sm">
      <p className="font-semibold text-sky-900">{message}</p>
      {detail && <p className="text-sm text-sky-700">{detail}</p>}
    </section>
  )
}