import { getPauseStatus, type PauseState } from '../../core/pause'
import { formatVietnamTime } from '../../core/time'

export function getPauseLabel(pause: PauseState, at: Date): string {
  const status = getPauseStatus(pause, at)
  if (status === 'off') return 'Thông báo: đã tắt'
  if (status === 'paused' && pause.mode === 'paused') {
    const until = formatVietnamTime(new Date(pause.pausedUntil))
    return until === '00:00'
      ? 'Thông báo: tạm dừng đến hết hôm nay'
      : `Thông báo: tạm dừng đến ${until}`
  }
  return 'Thông báo: đang bật'
}