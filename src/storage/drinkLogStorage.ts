import type { DrinkLog } from '../core/types'

const STORAGE_KEY = 'water-reminder:drink-logs'

export function loadDrinkLogs(): DrinkLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as DrinkLog[]) : []
  } catch {
    return []
  }
}

export function saveDrinkLogs(logs: DrinkLog[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
  } catch {
    // Không lưu được (bộ nhớ đầy hoặc bị chặn): bỏ qua, app vẫn chạy
  }
}