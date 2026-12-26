import { describe, expect, it } from 'vitest'
import { getActiveReminder, type ActiveReminderInput } from './reminders'
import { DEFAULT_SLOTS, timeToMinutes } from './schedule'

function makeInput(overrides: Partial<ActiveReminderInput> = {}): ActiveReminderInput {
  return {
    slots: DEFAULT_SLOTS,
    goalMl: 2000,
    drunkMl: 0,
    minutesNow: timeToMinutes('10:10'),
    notificationsActive: true,
    handledSlots: [],
    resumeMinutes: 0,
    ...overrides,
  }
}

describe('getActiveReminder', () => {
  it('trong 30 phút sau giờ nhắc: hiện lần nhắc kèm lượng gợi ý', () => {
    expect(getActiveReminder(makeInput())).toEqual({ time: '10:00', suggestedMl: 350 })
  })

  it('đúng phút bắt đầu thì hiện', () => {
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('10:00') }))?.time).toBe('10:00')
  })

  it('phút 29 còn hiện, phút 30 thì hết hiệu lực', () => {
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('10:29') }))).not.toBeNull()
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('10:30') }))).toBeNull()
  })

  it('trước giờ nhắc thì chưa hiện', () => {
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('09:59') }))).toBeNull()
  })

  it('thông báo đang tạm dừng hoặc tắt thì không hiện', () => {
    expect(getActiveReminder(makeInput({ notificationsActive: false }))).toBeNull()
  })

  it('đã xử lý lần nhắc này rồi thì không hiện lại', () => {
    expect(getActiveReminder(makeInput({ handledSlots: ['10:00'] }))).toBeNull()
  })

  it('đã đạt mục tiêu thì không nhắc', () => {
    expect(getActiveReminder(makeInput({ drunkMl: 2000 }))).toBeNull()
  })

  it('tính lại lượng gợi ý theo lượng đã uống', () => {
    expect(getActiveReminder(makeInput({ drunkMl: 300 }))).toEqual({ time: '10:00', suggestedMl: 300 })
  })

  it('không gửi dồn: lần nhắc bắt đầu trước lúc bật lại bị bỏ qua', () => {
    const input = makeInput({ minutesNow: timeToMinutes('10:25'), resumeMinutes: timeToMinutes('10:20') })
    expect(getActiveReminder(input)).toBeNull()
  })

  it('bật lại đúng giờ nhắc thì vẫn hiện', () => {
    const input = makeInput({ minutesNow: timeToMinutes('10:05'), resumeMinutes: timeToMinutes('10:00') })
    expect(getActiveReminder(input)?.time).toBe('10:00')
  })

  it('ngoài mọi khung giờ thì không có lần nhắc', () => {
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('11:00') }))).toBeNull()
    expect(getActiveReminder(makeInput({ minutesNow: timeToMinutes('21:00') }))).toBeNull()
  })
})