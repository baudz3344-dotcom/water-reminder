type UndoButtonProps = {
  amountMl: number
  time: string
  onUndo: () => void
}

export default function UndoButton({ amountMl, time, onUndo }: UndoButtonProps) {
  return (
    <button
      type="button"
      onClick={onUndo}
      className="w-full rounded-xl border-2 border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-800"
    >
      Hoàn tác lần ghi gần nhất: {amountMl} ml lúc {time}
    </button>
  )
}