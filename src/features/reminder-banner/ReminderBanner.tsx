import type { PlannedReminder } from '../../core/schedule'

type ReminderBannerProps = {
  reminder: PlannedReminder
  onDrink: (amountMl: number) => void
  onDismiss: () => void
}

export default function ReminderBanner({ reminder, onDrink, onDismiss }: ReminderBannerProps) {
  return (
    <section
      role="alert"
      className="w-full rounded-2xl border-2 border-sky-300 bg-white p-4 text-center shadow-sm"
    >
      <p className="font-semibold text-sky-900">Đã đến lúc uống nước! ({reminder.time})</p>
      <p className="mb-3 text-sm text-sky-700">
        Hãy bổ sung {reminder.suggestedMl} ml nước để duy trì mục tiêu hôm nay.
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onDrink(reminder.suggestedMl)}
          className="flex-1 rounded-xl bg-sky-500 py-3 font-semibold text-white active:bg-sky-600"
        >
          Đã uống {reminder.suggestedMl} ml
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-xl bg-sky-100 px-4 py-3 font-semibold text-sky-800"
        >
          Để sau
        </button>
      </div>
    </section>
  )
}