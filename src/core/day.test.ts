import { describe, expect, it } from 'vitest'
import { isSummaryTime } from './day'

describe('isSummaryTime', () => {
  it('21:59 chưa phải giờ tổng kết', () => {
    expect(isSummaryTime(21 * 60 + 59)).toBe(false)
  })

  it('22:00 và sau đó là giờ tổng kết', () => {
    expect(isSummaryTime(22 * 60)).toBe(true)
    expect(isSummaryTime(23 * 60 + 59)).toBe(true)
  })

  it('00:00 là ngày mới, không còn tổng kết', () => {
    expect(isSummaryTime(0)).toBe(false)
  })
})