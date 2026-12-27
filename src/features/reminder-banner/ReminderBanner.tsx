import type { PlannedReminder } from '../../core/schedule'
import { BellIcon } from '../ui/Icons'

type ReminderBannerProps = {
  reminder: PlannedReminder
  onDrink: (amountMl: number) => void
  onDismiss: () => void
}

export default function ReminderBanner({ reminder, onDrink, onDismiss }: ReminderBannerProps) {
  return (
    <section
      role="alert"
      className="rounded-3xl bg-[#fff1e8] p-4 ring-1 ring-coral/35 shadow-[0_12px_30px_-16px_rgba(255,138,91,0.7)]"
    >
      <div className="flex items-start gap-3">
        <span className="relative mt-0.5 grid size-11 shrink-0 place-items-center">
          <span className="absolute inset-0 rounded-full bg-coral/40 animate-ring motion-reduce:animate-none" />
          <span className="relative grid size-11 place-items-center rounded-full bg-coral text-white">
            <BellIcon size={22} />
          </span>
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-abyss">Đã đến lúc uống nước! ({reminder.time})</p>
          <p className="mt-0.5 text-sm text-abyss/70">
            Hãy bổ sung {reminder.suggestedMl} ml nước để duy trì mục tiêu hôm nay.
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onDrink(reminder.suggestedMl)}
          className="flex-1 rounded-2xl bg-tide py-3 font-semibold text-white transition active:scale-[0.98] active:bg-abyss"
        >
          Đã uống {reminder.suggestedMl} ml
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-2xl px-4 py-3 font-semibold text-abyss/70 ring-1 ring-abyss/15 transition active:bg-white"
        >
          Để sau
        </button>
      </div>
    </section>
  )
}
