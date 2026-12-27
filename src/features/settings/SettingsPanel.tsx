import { useState } from 'react'
import { DEFAULT_DAY_END } from '../../core/day'
import { DEFAULT_SLOTS } from '../../core/schedule'
import { MAX_GOAL_ML, MIN_GOAL_ML, parseGoal } from '../../core/settings'

type SettingsPanelProps = {
  goalMl: number
  onSave: (goalMl: number) => void
}

export default function SettingsPanel({ goalMl, onSave }: SettingsPanelProps) {
  const [value, setValue] = useState(String(goalMl))
  const [error, setError] = useState('')

  function handleSave() {
    const parsed = parseGoal(value)
    if (parsed === null) {
      setError(
        `Nhập số từ ${MIN_GOAL_ML.toLocaleString('vi-VN')} đến ${MAX_GOAL_ML.toLocaleString('vi-VN')} ml`,
      )
      return
    }
    setError('')
    onSave(parsed)
  }

  return (
    <section className="rounded-3xl bg-white/85 p-4 shadow-[0_14px_34px_-18px_rgba(7,59,76,0.5)] ring-1 ring-white backdrop-blur">
      <label className="mb-2 block text-[15px] font-semibold text-abyss" htmlFor="goal-input">
        Mục tiêu mỗi ngày (ml)
      </label>
      <div className="flex items-center gap-2 rounded-2xl bg-foam p-1.5 ring-1 ring-mist focus-within:ring-2 focus-within:ring-tide">
        <input
          id="goal-input"
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-abyss outline-none"
        />
        <button
          type="button"
          onClick={handleSave}
          className="rounded-xl bg-tide px-5 py-2.5 text-[15px] font-semibold text-white transition active:scale-95 active:bg-abyss"
        >
          Lưu
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-[#c2410c]">
          {error}
        </p>
      )}
      <p className="mt-3 text-xs text-abyss/60">Mục tiêu do bạn tự đặt, không phải lời khuyên y tế.</p>
      <p className="mt-1.5 text-xs text-abyss/60">
        Giờ nhắc: {DEFAULT_SLOTS.map((slot) => slot.time).join(', ')}. Tổng kết lúc {DEFAULT_DAY_END}.
        Các mốc giờ này là mặc định, chưa chỉnh được.
      </p>
    </section>
  )
}
