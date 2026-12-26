import { DEFAULT_GOAL_ML } from './drinks'

export type Settings = {
  goalMl: number
}

export const MIN_GOAL_ML = 500
export const MAX_GOAL_ML = 5000

export const DEFAULT_SETTINGS: Settings = { goalMl: DEFAULT_GOAL_ML }

// Chuyển chữ người dùng nhập thành mục tiêu hợp lệ, hoặc null nếu không hợp lệ
export function parseGoal(input: string): number | null {
  if (input.trim() === '') return null
  const value = Math.round(Number(input))
  if (!Number.isFinite(value) || value < MIN_GOAL_ML || value > MAX_GOAL_ML) return null
  return value
}