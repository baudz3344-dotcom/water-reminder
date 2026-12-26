export type ReminderSlot = {
  time: string // 'HH:MM' theo giờ Việt Nam
  baseAmountMl: number // lượng gợi ý ban đầu của lần nhắc này
}

export type PlannedReminder = {
  time: string
  suggestedMl: number
}

// 7 lần nhắc mặc định, tổng 2.000 ml
export const DEFAULT_SLOTS: ReminderSlot[] = [
  { time: '08:00', baseAmountMl: 300 },
  { time: '10:00', baseAmountMl: 300 },
  { time: '12:00', baseAmountMl: 300 },
  { time: '14:00', baseAmountMl: 300 },
  { time: '16:00', baseAmountMl: 300 },
  { time: '18:00', baseAmountMl: 250 },
  { time: '20:00', baseAmountMl: 250 },
]

export const STEP_ML = 50
export const MIN_SUGGESTION_ML = 50
// Giới hạn mỗi lần gợi ý để không tạo áp lực uống bù nhiều vào cuối ngày
export const MAX_SUGGESTION_ML = 400

export function timeToMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function roundToStep(value: number): number {
  return Math.round(value / STEP_ML) * STEP_ML
}

function ceilToStep(value: number): number {
  return Math.ceil(value / STEP_ML) * STEP_ML
}

// Các lần nhắc còn lại hôm nay (từ phút hiện tại trở đi, tính cả lần đúng lúc đó),
// kèm lượng gợi ý đã tính lại theo lượng nước còn thiếu.
export function getRemainingReminders(
  slots: ReminderSlot[],
  drunkMl: number,
  goalMl: number,
  minutesNow: number,
): PlannedReminder[] {
  const missingMl = goalMl - drunkMl
  if (missingMl <= 0) return []

  const upcoming = slots.filter((slot) => timeToMinutes(slot.time) >= minutesNow)
  const totalBase = upcoming.reduce((sum, slot) => sum + slot.baseAmountMl, 0)
  if (upcoming.length === 0 || totalBase <= 0) return []

  const maxForRemaining = ceilToStep(missingMl)

  return upcoming.map((slot) => {
    const share = (missingMl * slot.baseAmountMl) / totalBase
    const clamped = Math.min(MAX_SUGGESTION_ML, Math.max(MIN_SUGGESTION_ML, roundToStep(share)))
    return { time: slot.time, suggestedMl: Math.min(clamped, maxForRemaining) }
  })
}

export function getNextReminder(
  slots: ReminderSlot[],
  drunkMl: number,
  goalMl: number,
  minutesNow: number,
): PlannedReminder | null {
  return getRemainingReminders(slots, drunkMl, goalMl, minutesNow)[0] ?? null
}