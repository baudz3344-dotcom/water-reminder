import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SLOTS,
  getNextReminder,
  getRemainingReminders,
  timeToMinutes,
} from './schedule'

const GOAL = 2000
const at = (time: string) => timeToMinutes(time)

describe('timeToMinutes', () => {
  it('08:00 là 480 phút', () => {
    expect(timeToMinutes('08:00')).toBe(480)
  })

  it('20:30 là 1230 phút', () => {
    expect(timeToMinutes('20:30')).toBe(1230)
  })
})

describe('getRemainingReminders', () => {
  it('đầu ngày chưa uống: 7 lần nhắc đúng kế hoạch, tổng 2.000 ml', () => {
    const result = getRemainingReminders(DEFAULT_SLOTS, 0, GOAL, at('07:00'))
    expect(result.map((r) => r.suggestedMl)).toEqual([300, 300, 300, 300, 300, 250, 250])
    expect(result.reduce((sum, r) => sum + r.suggestedMl, 0)).toBe(2000)
  })

  it('uống ít hơn dự kiến: các lần sau tăng nhẹ', () => {
    const result = getRemainingReminders(DEFAULT_SLOTS, 1100, GOAL, at('14:30'))
    expect(result).toEqual([
      { time: '16:00', suggestedMl: 350 },
      { time: '18:00', suggestedMl: 300 },
      { time: '20:00', suggestedMl: 300 },
    ])
  })

  it('uống nhiều hơn dự kiến: các lần sau giảm xuống', () => {
    const result = getRemainingReminders(DEFAULT_SLOTS, 1700, GOAL, at('14:30'))
    expect(result.map((r) => r.suggestedMl)).toEqual([100, 100, 100])
  })

  it('thiếu nhiều vào cuối ngày: không dồn bù quá 400 ml mỗi lần', () => {
    const result = getRemainingReminders(DEFAULT_SLOTS, 0, GOAL, at('19:00'))
    expect(result).toEqual([{ time: '20:00', suggestedMl: 400 }])
  })

  it('đã đạt hoặc vượt mục tiêu: hết nhắc', () => {
    expect(getRemainingReminders(DEFAULT_SLOTS, 2000, GOAL, at('10:00'))).toEqual([])
    expect(getRemainingReminders(DEFAULT_SLOTS, 2300, GOAL, at('10:00'))).toEqual([])
  })

  it('sau lần nhắc cuối (20:00): hết nhắc dù chưa đủ nước', () => {
    expect(getRemainingReminders(DEFAULT_SLOTS, 500, GOAL, at('20:01'))).toEqual([])
  })

  it('còn thiếu rất ít: mỗi lần chỉ gợi ý 50 ml', () => {
    const result = getRemainingReminders(DEFAULT_SLOTS, 1950, GOAL, at('10:00'))
    expect(result).toHaveLength(6)
    expect(result.every((r) => r.suggestedMl === 50)).toBe(true)
  })
})

describe('getNextReminder', () => {
  it('lần nhắc đúng giờ vẫn được tính, qua 1 phút thì sang lần sau', () => {
    expect(getNextReminder(DEFAULT_SLOTS, 0, GOAL, at('14:00'))?.time).toBe('14:00')
    expect(getNextReminder(DEFAULT_SLOTS, 0, GOAL, at('14:01'))?.time).toBe('16:00')
  })

  it('không còn lần nhắc nào thì trả về null', () => {
    expect(getNextReminder(DEFAULT_SLOTS, 500, GOAL, at('21:00'))).toBeNull()
  })
})