import { UndoIcon } from '../ui/Icons'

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
      aria-label={`Hoàn tác lần ghi gần nhất: ${amountMl} ml lúc ${time}`}
      className="mx-auto mt-4 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-tide transition active:bg-mist"
    >
      <UndoIcon size={16} />
      Hoàn tác: {amountMl} ml lúc {time}
    </button>
  )
}
