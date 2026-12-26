import { describe, expect, it } from 'vitest'
import {
  applyPauseOption,
  getPauseStatus,
  getResumeMinutes,
  isNotificationsActive,
  type PauseState,
} from './pause'

const T0 = new Date('2026-12-25T03:00:00Z') // 10:00 giờ Việt Nam

describe('trạng thái cơ bản', () => {
  it('đang bật thì hoạt động', () => {
    const state: PauseState = { mode: 'on' }
    expect(getPauseStatus(state, T0)).toBe('active')
    expect(isNotificationsActive(state, T0)).toBe(true)
  })

  it('tắt hoàn toàn thì luôn tắt, kể cả sau một ngày', () => {
    const state: PauseState = { mode: 'off' }
    expect(getPauseStatus(state, T0)).toBe('off')
    expect(isNotificationsActive(state, new Date('2026-12-26T03:00:00Z'))).toBe(false)
  })
})

describe('tạm dừng theo thời lượng', () => {
  it('30 phút: còn tạm dừng ở phút 29, tự bật lại đúng phút 30', () => {
    const state = applyPauseOption('m30', T0)
    expect(state).toEqual({ mode: 'paused', pausedUntil: '2026-12-25T03:30:00.000Z' })
    expect(getPauseStatus(state, new Date('2026-12-25T03:29:00Z'))).toBe('paused')
    expect(getPauseStatus(state, new Date('2026-12-25T03:30:00Z'))).toBe('active')
  })

  it('1 giờ', () => {
    const state = applyPauseOption('h1', T0)
    expect(getPauseStatus(state, new Date('2026-12-25T03:59:59Z'))).toBe('paused')
    expect(getPauseStatus(state, new Date('2026-12-25T04:00:00Z'))).toBe('active')
  })

  it('2 giờ', () => {
    const state = applyPauseOption('h2', T0)
    expect(getPauseStatus(state, new Date('2026-12-25T04:59:00Z'))).toBe('paused')
    expect(getPauseStatus(state, new Date('2026-12-25T05:00:00Z'))).toBe('active')
  })
})

describe('tắt đến hết ngày', () => {
  it('hết hạn đúng 00:00 giờ Việt Nam của ngày hôm sau', () => {
    const state = applyPauseOption('endOfDay', T0)
    expect(state).toEqual({ mode: 'paused', pausedUntil: '2026-12-25T17:00:00.000Z' })
    expect(getPauseStatus(state, new Date('2026-12-25T16:59:59Z'))).toBe('paused')
    expect(getPauseStatus(state, new Date('2026-12-25T17:00:00Z'))).toBe('active')
  })

  it('bấm đúng 00:00 thì kéo dài hết ngày mới đó', () => {
    const state = applyPauseOption('endOfDay', new Date('2026-12-24T17:00:00Z'))
    expect(state).toEqual({ mode: 'paused', pausedUntil: '2026-12-25T17:00:00.000Z' })
  })
})

describe('bật lại', () => {
  it('ghi lại thời điểm bật lại', () => {
    expect(applyPauseOption('on', T0)).toEqual({ mode: 'on', resumedAt: '2026-12-25T03:00:00.000Z' })
  })
})

describe('getResumeMinutes', () => {
  const today = '2026-12-25'

  it('đang bật bình thường: không chặn lần nhắc nào', () => {
    expect(getResumeMinutes({ mode: 'on' }, today)).toBe(0)
  })

  it('tạm dừng đến 10:30 hôm nay: chặn các lần nhắc bắt đầu trước 630 phút', () => {
    const state: PauseState = { mode: 'paused', pausedUntil: '2026-12-25T03:30:00.000Z' }
    expect(getResumeMinutes(state, today)).toBe(630)
  })

  it('bật lại lúc 10:10 hôm nay', () => {
    const state: PauseState = { mode: 'on', resumedAt: '2026-12-25T03:10:00.000Z' }
    expect(getResumeMinutes(state, today)).toBe(610)
  })

  it('mốc bật lại của ngày hôm qua thì không còn chặn gì', () => {
    const state: PauseState = { mode: 'paused', pausedUntil: '2026-12-24T03:30:00.000Z' }
    expect(getResumeMinutes(state, today)).toBe(0)
  })

  it('tắt đến hết ngày, sang ngày mới: không chặn gì', () => {
    const state: PauseState = { mode: 'paused', pausedUntil: '2026-12-25T17:00:00.000Z' }
    expect(getResumeMinutes(state, '2026-12-26')).toBe(0)
  })

  it('mốc bật lại ở ngày sau hôm nay thì chặn tất cả', () => {
    const state: PauseState = { mode: 'paused', pausedUntil: '2026-12-25T17:00:00.000Z' }
    expect(getResumeMinutes(state, today)).toBe(Infinity)
  })
})