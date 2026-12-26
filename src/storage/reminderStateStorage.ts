import { readJson, writeJson } from './jsonStorage'

const STORAGE_KEY = 'water-reminder:handled-reminders'

type StoredReminderState = {
  dayKey: string
  slots: string[]
}

// Chỉ trả về các lần nhắc đã xử lý của ĐÚNG ngày hôm nay; sang ngày mới thì tự trống
export function loadHandledReminders(todayKey: string): string[] {
  const data = readJson(STORAGE_KEY) as Partial<StoredReminderState> | null
  if (!data || typeof data !== 'object') return []
  if (data.dayKey !== todayKey || !Array.isArray(data.slots)) return []
  return data.slots.filter((slot): slot is string => typeof slot === 'string')
}

export function saveHandledReminders(todayKey: string, slots: string[]): void {
  writeJson(STORAGE_KEY, { dayKey: todayKey, slots })
}