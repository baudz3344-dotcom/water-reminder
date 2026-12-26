import { describe, expect, it } from 'vitest'
import { parseGoal } from './settings'

describe('parseGoal', () => {
  it('chấp nhận số hợp lệ', () => {
    expect(parseGoal('2500')).toBe(2500)
    expect(parseGoal(' 1800 ')).toBe(1800)
    expect(parseGoal('500')).toBe(500)
    expect(parseGoal('5000')).toBe(5000)
  })

  it('làm tròn số thập phân', () => {
    expect(parseGoal('2000.4')).toBe(2000)
  })

  it('từ chối số ngoài khoảng 500 đến 5000', () => {
    expect(parseGoal('499')).toBeNull()
    expect(parseGoal('5001')).toBeNull()
  })

  it('từ chối chữ và ô trống', () => {
    expect(parseGoal('abc')).toBeNull()
    expect(parseGoal('')).toBeNull()
    expect(parseGoal('   ')).toBeNull()
  })
})