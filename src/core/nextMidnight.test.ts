import { describe, expect, it } from 'vitest'
import { getNextVietnamMidnight } from './time'

describe('getNextVietnamMidnight', () => {
  it('giữa ngày: 00:00 hôm sau theo giờ Việt Nam', () => {
    expect(getNextVietnamMidnight(new Date('2026-12-25T07:30:00Z')).toISOString()).toBe(
      '2026-12-25T17:00:00.000Z',
    )
  })

  it('23:59:59 giờ Việt Nam vẫn cùng một nửa đêm kế tiếp', () => {
    expect(getNextVietnamMidnight(new Date('2026-12-25T16:59:59Z')).toISOString()).toBe(
      '2026-12-25T17:00:00.000Z',
    )
  })

  it('đúng 00:00 thì sang nửa đêm của ngày kế tiếp nữa', () => {
    expect(getNextVietnamMidnight(new Date('2026-12-25T17:00:00Z')).toISOString()).toBe(
      '2026-12-26T17:00:00.000Z',
    )
  })

  it('cuối tháng cuối năm', () => {
    expect(getNextVietnamMidnight(new Date('2026-12-31T10:00:00Z')).toISOString()).toBe(
      '2026-12-31T17:00:00.000Z',
    )
  })
})