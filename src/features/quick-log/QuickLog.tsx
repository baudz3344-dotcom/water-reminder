import { useState } from 'react'

const QUICK_AMOUNTS_ML = [100, 150, 200, 250, 300]
const MAX_AMOUNT_ML = 1000

type QuickLogProps = {
  onAdd: (amountMl: number) => void
}

export default function QuickLog({ onAdd }: QuickLogProps) {
  const [customValue, setCustomValue] = useState('')
  const [error, setError] = useState('')

  function handleCustomAdd() {
    const amount = Math.round(Number(customValue))
    if (!Number.isFinite(amount) || amount < 1 || amount > MAX_AMOUNT_ML) {
      setError(`Nhập số từ 1 đến ${MAX_AMOUNT_ML.toLocaleString('vi-VN')} ml`)
      return
    }
    onAdd(amount)
    setCustomValue('')
    setError('')
  }

  return (
    <section className="w-full">
      <p className="mb-3 text-center font-semibold text-sky-900">Ghi nhận lượng nước</p>

      <div className="grid grid-cols-5 gap-2">
        {QUICK_AMOUNTS_ML.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => onAdd(amount)}
            className="rounded-xl bg-sky-500 py-3 text-sm font-semibold text-white active:bg-sky-600"
          >
            {amount}
          </button>
        ))}
      </div>
      <p className="mt-1 text-center text-xs text-sky-700">ml</p>

      <div className="mt-4 flex gap-2">
        <input
          type="number"
          inputMode="numeric"
          min={1}
          value={customValue}
          onChange={(event) => setCustomValue(event.target.value)}
          placeholder="Tùy chỉnh (ml)"
          className="min-w-0 flex-1 rounded-xl border-2 border-sky-200 bg-white px-3 py-2 text-sky-900"
        />
        <button
          type="button"
          onClick={handleCustomAdd}
          className="rounded-xl bg-sky-700 px-4 py-2 font-semibold text-white"
        >
          Thêm
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </section>
  )
}