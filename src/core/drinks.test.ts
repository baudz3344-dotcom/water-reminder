import { describe, expect, it } from 'vitest'
import {
  getLastActiveLogOfDay,
  getProgressPercent,
  markLogDeleted,
  sumForDay,
} from './drinks'
import type { DrinkLog } from './types'

function makeLog(
  dayKey: string,
  amountMl: number,
  drankAt = `${dayKey}T03:00:00.000Z`,
  deletedAt?: string,
): DrinkLog {
  return {
    id: `${dayKey}-${amountMl}-${drankAt}`,
    drankAt,
    amountMl,
    dayKey,
    beverageId: 'water',
    ...(deletedAt ? { deletedAt } : {}),
  }
}

describe('sumForDay', () => {
  const logs = [
    makeLog('2026-12-25', 200),
    makeLog('2026-12-25', 300, '2026-12-25T04:00:00.000Z'),
    makeLog('2026-12-24', 500),
  ]

  it('chỉ cộng các lần uống của đúng ngày', () => {
    expect(sumForDay(logs, '2026-12-25')).toBe(500)
    expect(sumForDay(logs, '2026-12-24')).toBe(500)
  })

  it('ngày chưa có lần uống nào thì tổng là 0', () => {
    expect(sumForDay(logs, '2026-12-26')).toBe(0)
  })

  it('bỏ qua các lần đã hoàn tác', () => {
    const withDeleted = [
      makeLog('2026-12-25', 200),
      makeLog('2026-12-25', 300, '2026-12-25T04:00:00.000Z', '2026-12-25T04:01:00.000Z'),
    ]
    expect(sumForDay(withDeleted, '2026-12-25')).toBe(200)
  })
})

describe('getProgressPercent', () => {
  it('800 trên 2000 là 40%', () => {
    expect(getProgressPercent(800, 2000)).toBe(40)
  })

  it('vượt mục tiêu vẫn trả số thật', () => {
    expect(getProgressPercent(2500, 2000)).toBe(125)
  })

  it('mục tiêu bằng 0 thì trả về 0', () => {
    expect(getProgressPercent(100, 0)).toBe(0)
  })
})

describe('getLastActiveLogOfDay', () => {
  it('trả về lần uống mới nhất của ngày', () => {
    const early = makeLog('2026-12-25', 200, '2026-12-25T03:00:00.000Z')
    const late = makeLog('2026-12-25', 300, '2026-12-25T05:00:00.000Z')
    expect(getLastActiveLogOfDay([late, early], '2026-12-25')).toEqual(late)
  })

  it('bỏ qua lần đã hoàn tác, trả về lần liền trước', () => {
    const early = makeLog('2026-12-25', 200, '2026-12-25T03:00:00.000Z')
    const lateDeleted = makeLog(
      '2026-12-25',
      300,
      '2026-12-25T05:00:00.000Z',
      '2026-12-25T05:01:00.000Z',
    )
    expect(getLastActiveLogOfDay([early, lateDeleted], '2026-12-25')).toEqual(early)
  })

  it('không có lần nào trong ngày thì trả về null', () => {
    expect(getLastActiveLogOfDay([makeLog('2026-12-24', 200)], '2026-12-25')).toBeNull()
    expect(getLastActiveLogOfDay([], '2026-12-25')).toBeNull()
  })
})

describe('markLogDeleted', () => {
  it('chỉ đánh dấu đúng lần uống được chọn', () => {
    const a = makeLog('2026-12-25', 200)
    const b = makeLog('2026-12-25', 300, '2026-12-25T04:00:00.000Z')
    const result = markLogDeleted([a, b], b.id, new Date('2026-12-25T04:05:00Z'))
    expect(result[0]).toEqual(a)
    expect(result[1]).toEqual({ ...b, deletedAt: '2026-12-25T04:05:00.000Z' })
  })

  it('không sửa danh sách gốc', () => {
    const a = makeLog('2026-12-25', 200)
    markLogDeleted([a], a.id, new Date('2026-12-25T04:05:00Z'))
    expect(a.deletedAt).toBeUndefined()
  })
})