import { useState } from 'react'
import { DropIcon } from '../ui/Icons'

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
      <h2 className="mb-3 text-[17px] font-semibold text-abyss">Ghi nhận lượng nước</h2>

      <div className="grid grid-cols-5 gap-2">
        {QUICK_AMOUNTS_ML.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => onAdd(amount)}
            aria-label={`Ghi nhận ${amount} ml`}
            className="flex flex-col items-center justify-end gap-1 rounded-2xl bg-foam pt-2 pb-2.5 ring-1 ring-mist transition active:scale-95 active:bg-mist"
          >
            <span className="grid h-8 place-items-end text-lagoon">
              <DropIcon filled size={Math.round(12 + amount / 20)} />
            </span>
            <span className="text-[17px] leading-none font-semibold text-abyss tabular-nums">
              {amount}
            </span>
            <span className="text-[11px] leading-none text-abyss/50">ml</span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-foam p-1.5 ring-1 ring-mist focus-within:ring-2 focus-within:ring-tide">
        <input
          type="number"
          inputMode="numeric"
          min={1}
          value={customValue}
          onChange={(event) => setCustomValue(event.target.value)}
          placeholder="Nhập lượng khác (ml)"
          aria-label="Lượng nước tùy chỉnh (ml)"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-abyss outline-none placeholder:text-abyss/40"
        />
        <button
          type="button"
          onClick={handleCustomAdd}
          className="rounded-xl bg-tide px-5 py-2.5 text-[15px] font-semibold text-white transition active:scale-95 active:bg-abyss"
        >
          Thêm
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-[#c2410c]">
          {error}
        </p>
      )}
    </section>
  )
}
