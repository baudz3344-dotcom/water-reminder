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
    <section className="w-full rounded-2xl bg-white p-4 shadow-sm">
      <label className="mb-1 block text-sm font-semibold text-sky-900" htmlFor="goal-input">
        Mục tiêu mỗi ngày (ml)
      </label>
      <div className="flex gap-2">
        <input
          id="goal-input"
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-w-0 flex-1 rounded-xl border-2 border-sky-200 bg-white px-3 py-2 text-sky-900"
        />
        <button
          type="button"
          onClick={handleSave}
          className="rounded-xl bg-sky-700 px-4 py-2 font-semibold text-white"
        >
          Lưu
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <p className="mt-3 text-xs text-sky-700">
        Mục tiêu do bạn tự đặt, không phải lời khuyên y tế.
      </p>
      <p className="mt-2 text-xs text-sky-700">
        Giờ nhắc: {DEFAULT_SLOTS.map((slot) => slot.time).join(', ')}. Tổng kết lúc {DEFAULT_DAY_END}.
        (Mặc định, chưa chỉnh được.)
      </p>
    </section>
  )
}