import type { PauseOption } from '../../core/pause'

const OPTIONS: { option: PauseOption; label: string }[] = [
  { option: 'm30', label: 'Tạm dừng 30 phút' },
  { option: 'h1', label: 'Tạm dừng 1 giờ' },
  { option: 'h2', label: 'Tạm dừng 2 giờ' },
  { option: 'endOfDay', label: 'Tắt đến hết ngày' },
  { option: 'off', label: 'Tắt hoàn toàn' },
  { option: 'on', label: 'Bật lại' },
]

type NotificationMenuProps = {
  onSelect: (option: PauseOption) => void
}

export default function NotificationMenu({ onSelect }: NotificationMenuProps) {
  return (
    <section className="w-full rounded-2xl bg-white p-4 shadow-sm">
      <div className="grid grid-cols-2 gap-2">
        {OPTIONS.map(({ option, label }) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={
              option === 'on'
                ? 'rounded-xl bg-sky-500 px-3 py-3 text-sm font-semibold text-white'
                : 'rounded-xl bg-sky-100 px-3 py-3 text-sm font-semibold text-sky-900'
            }
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}