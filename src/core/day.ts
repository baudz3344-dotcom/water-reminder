import { timeToMinutes } from './schedule'

export const DEFAULT_DAY_END = '22:00'

// Từ giờ kết thúc (22:00) đến hết ngày: hiện tổng kết, không nhắc nữa
export function isSummaryTime(minutesNow: number, dayEnd = DEFAULT_DAY_END): boolean {
  return minutesNow >= timeToMinutes(dayEnd)
}