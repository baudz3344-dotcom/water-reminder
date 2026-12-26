import { useState } from 'react'
import { getLastActiveLogOfDay, markLogDeleted } from '../../core/drinks'
import { getVietnamDayKey, now } from '../../core/time'
import type { DrinkLog } from '../../core/types'
import { loadDrinkLogs, saveDrinkLogs } from '../../storage/drinkLogStorage'

export function useDrinkLogs() {
  const [logs, setLogs] = useState<DrinkLog[]>(() => loadDrinkLogs())

  function addDrink(amountMl: number) {
    const time = now()
    const log: DrinkLog = {
      id: crypto.randomUUID(),
      drankAt: time.toISOString(),
      amountMl,
      dayKey: getVietnamDayKey(time),
      beverageId: 'water',
    }
    const next = [...logs, log]
    setLogs(next)
    saveDrinkLogs(next)
  }

  // Hoàn tác lần ghi gần nhất của ngày: đánh dấu đã xóa, không xóa hẳn khỏi dữ liệu
  function undoLast(dayKey: string) {
    const last = getLastActiveLogOfDay(logs, dayKey)
    if (!last) return
    const next = markLogDeleted(logs, last.id, now())
    setLogs(next)
    saveDrinkLogs(next)
  }

  return { logs, addDrink, undoLast }
}