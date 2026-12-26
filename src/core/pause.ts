import { getNextVietnamMidnight, getVietnamDayKey, getVietnamMinutes } from './time'

// 'on': đang bật. 'off': tắt hoàn toàn. 'paused': tạm dừng cho đến một thời điểm CỤ THỂ.
export type PauseState =
  | { mode: 'on'; resumedAt?: string }
  | { mode: 'off' }
  | { mode: 'paused'; pausedUntil: string }

export type PauseStatus = 'active' | 'paused' | 'off'

export type PauseOption = 'm30' | 'h1' | 'h2' | 'endOfDay' | 'off' | 'on'

export const DEFAULT_PAUSE_STATE: PauseState = { mode: 'on' }

const MINUTE_MS = 60 * 1000

// Hết hạn tạm dừng thì tự động trở lại 'active', không cần bộ hẹn giờ nào
export function getPauseStatus(pause: PauseState, at: Date): PauseStatus {
  if (pause.mode === 'off') return 'off'
  if (pause.mode === 'paused' && at.getTime() < Date.parse(pause.pausedUntil)) return 'paused'
  return 'active'
}

export function isNotificationsActive(pause: PauseState, at: Date): boolean {
  return getPauseStatus(pause, at) === 'active'
}

function pauseForMinutes(minutes: number, at: Date): PauseState {
  return {
    mode: 'paused',
    pausedUntil: new Date(at.getTime() + minutes * MINUTE_MS).toISOString(),
  }
}

export function applyPauseOption(option: PauseOption, at: Date): PauseState {
  switch (option) {
    case 'm30':
      return pauseForMinutes(30, at)
    case 'h1':
      return pauseForMinutes(60, at)
    case 'h2':
      return pauseForMinutes(120, at)
    case 'endOfDay':
      return { mode: 'paused', pausedUntil: getNextVietnamMidnight(at).toISOString() }
    case 'off':
      return { mode: 'off' }
    case 'on':
      return { mode: 'on', resumedAt: at.toISOString() }
  }
}

// Các lần nhắc có giờ bắt đầu TRƯỚC mốc này (tính bằng phút từ 00:00 giờ Việt Nam của hôm nay)
// bị coi là đã lỡ trong lúc tạm dừng và KHÔNG được hiện lại (không gửi dồn).
export function getResumeMinutes(pause: PauseState, todayKey: string): number {
  let resumeInstant: string | undefined
  if (pause.mode === 'paused') resumeInstant = pause.pausedUntil
  else if (pause.mode === 'on') resumeInstant = pause.resumedAt
  if (!resumeInstant) return 0

  const resumeDate = new Date(resumeInstant)
  if (Number.isNaN(resumeDate.getTime())) return 0

  const resumeDayKey = getVietnamDayKey(resumeDate)
  if (resumeDayKey < todayKey) return 0
  if (resumeDayKey > todayKey) return Infinity
  return getVietnamMinutes(resumeDate)
}