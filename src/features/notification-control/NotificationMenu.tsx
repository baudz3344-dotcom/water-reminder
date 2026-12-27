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

function optionClass(option: PauseOption): string {
  const base = 'rounded-2xl px-3 py-3 text-sm font-semibold transition active:scale-[0.98]'
  if (option === 'on') return `${base} col-span-2 bg-tide text-white active:bg-abyss`
  if (option === 'off') return `${base} bg-white text-[#b45309] ring-1 ring-[#fdba74]/70`
  return `${base} bg-foam text-abyss ring-1 ring-mist active:bg-mist`
}

export default function NotificationMenu({ onSelect }: NotificationMenuProps) {
  return (
    <section className="rounded-3xl bg-white/85 p-4 shadow-[0_14px_34px_-18px_rgba(7,59,76,0.5)] ring-1 ring-white backdrop-blur">
      <h2 className="mb-3 text-[15px] font-semibold text-abyss">Quản lý thông báo</h2>
      <div className="grid grid-cols-2 gap-2">
        {OPTIONS.map(({ option, label }) => (
          <button key={option} type="button" onClick={() => onSelect(option)} className={optionClass(option)}>
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}
