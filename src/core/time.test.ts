import { describe, expect, it } from 'vitest'
import { formatVietnamTime, getVietnamDayKey, getVietnamMinutes } from './time'

describe('getVietnamDayKey', () => {
  it('23:59 giờ Việt Nam vẫn thuộc ngày hôm đó', () => {
    expect(getVietnamDayKey(new Date('2026-12-25T16:59:59Z'))).toBe('2026-12-25')
  })

  it('00:00 giờ Việt Nam là ngày mới', () => {
    expect(getVietnamDayKey(new Date('2026-12-25T17:00:00Z'))).toBe('2026-12-26')
  })

  it('ngày 25 bắt đầu lúc 17:00 UTC của ngày 24', () => {
    expect(getVietnamDayKey(new Date('2026-12-24T17:00:00Z'))).toBe('2026-12-25')
  })
})

describe('formatVietnamTime', () => {
  it('đổi UTC sang giờ Việt Nam (UTC+7)', () => {
    expect(formatVietnamTime(new Date('2026-12-25T07:30:00Z'))).toBe('14:30')
  })

  it('nửa đêm hiện 00:00, không phải 24:00', () => {
    expect(formatVietnamTime(new Date('2026-12-25T17:00:00Z'))).toBe('00:00')
  })

  it('phút cuối ngày hiện 23:59', () => {
    expect(formatVietnamTime(new Date('2026-12-25T16:59:00Z'))).toBe('23:59')
  })
})

describe('getVietnamMinutes', () => {
  it('14:30 là 870 phút', () => {
    expect(getVietnamMinutes(new Date('2026-12-25T07:30:00Z'))).toBe(870)
  })

  it('nửa đêm là 0 phút', () => {
    expect(getVietnamMinutes(new Date('2026-12-25T17:00:00Z'))).toBe(0)
  })

  it('23:59 là 1439 phút', () => {
    expect(getVietnamMinutes(new Date('2026-12-25T16:59:00Z'))).toBe(1439)
  })
})