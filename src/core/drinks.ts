import type { DrinkLog } from './types'

export const DEFAULT_GOAL_ML = 2000

function isActive(log: DrinkLog): boolean {
  return !log.deletedAt
}

// Cộng tổng lượng nước của một ngày (bỏ qua các lần đã hoàn tác)
export function sumForDay(logs: DrinkLog[], dayKey: string): number {
  return logs
    .filter((log) => log.dayKey === dayKey && isActive(log))
    .reduce((total, log) => total + log.amountMl, 0)
}

export function getProgressPercent(drunkMl: number, goalMl: number): number {
  if (goalMl <= 0) return 0
  return Math.round((drunkMl / goalMl) * 100)
}

// Lần uống gần nhất còn hiệu lực của một ngày
export function getLastActiveLogOfDay(logs: DrinkLog[], dayKey: string): DrinkLog | null {
  let last: DrinkLog | null = null
  for (const log of logs) {
    if (log.dayKey !== dayKey || !isActive(log)) continue
    if (last === null || log.drankAt >= last.drankAt) last = log
  }
  return last
}

// Đánh dấu một lần uống là đã hoàn tác. Trả về danh sách mới, không sửa danh sách cũ.
export function markLogDeleted(logs: DrinkLog[], logId: string, at: Date): DrinkLog[] {
  return logs.map((log) => (log.id === logId ? { ...log, deletedAt: at.toISOString() } : log))
}