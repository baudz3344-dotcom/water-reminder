import { useState } from 'react'
import { loadHandledReminders, saveHandledReminders } from '../../storage/reminderStateStorage'

type HandledState = {
  dayKey: string
  slots: string[]
}

export function useHandledReminders(todayKey: string) {
  const [state, setState] = useState<HandledState>(() => ({
    dayKey: todayKey,
    slots: loadHandledReminders(todayKey),
  }))

  // Sang ngày mới thì danh sách tự coi như trống
  const handledSlots = state.dayKey === todayKey ? state.slots : []

  function markHandled(slotTime: string) {
    if (handledSlots.includes(slotTime)) return
    const next = [...handledSlots, slotTime]
    setState({ dayKey: todayKey, slots: next })
    saveHandledReminders(todayKey, next)
  }

  return { handledSlots, markHandled }
}