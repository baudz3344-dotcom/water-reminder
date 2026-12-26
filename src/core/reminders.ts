import { getRemainingReminders, timeToMinutes } from './schedule'
import type { PlannedReminder, ReminderSlot } from './schedule'

// Một lần nhắc "đang hiệu lực" trong 30 phút kể từ giờ nhắc
export const REMINDER_WINDOW_MINUTES = 30

export type ActiveReminderInput = {
  slots: ReminderSlot[]
  goalMl: number
  drunkMl: number
  minutesNow: number
  notificationsActive: boolean
  handledSlots: string[] // các giờ nhắc hôm nay đã được xử lý (đã ghi nước hoặc bấm "Để sau")
  resumeMinutes: number // xem getResumeMinutes trong pause.ts
}

export function getActiveReminder(input: ActiveReminderInput): PlannedReminder | null {
  const { slots, goalMl, drunkMl, minutesNow, notificationsActive, handledSlots, resumeMinutes } =
    input

  if (!notificationsActive) return null
  if (goalMl - drunkMl <= 0) return null

  const slot = slots.find((candidate) => {
    const start = timeToMinutes(candidate.time)
    return start <= minutesNow && minutesNow < start + REMINDER_WINDOW_MINUTES
  })
  if (!slot) return null

  const start = timeToMinutes(slot.time)
  if (start < resumeMinutes) return null
  if (handledSlots.includes(slot.time)) return null

  // Tính lượng gợi ý như thể đang đứng ở đúng giờ bắt đầu của lần nhắc này
  return getRemainingReminders(slots, drunkMl, goalMl, start)[0] ?? null
}