// Múi giờ duy nhất dùng để tính toán trong toàn bộ app
export const VN_TIME_ZONE = 'Asia/Ho_Chi_Minh'

// Việt Nam không đổi giờ theo mùa nên luôn là UTC+7
const VN_OFFSET_MS = 7 * 60 * 60 * 1000

const dayFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: VN_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const clockFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: VN_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', {
  timeZone: VN_TIME_ZONE,
  weekday: 'long',
})

function pickParts(formatter: Intl.DateTimeFormat, date: Date): Record<string, string> {
  const result: Record<string, string> = {}
  for (const part of formatter.formatToParts(date)) {
    result[part.type] = part.value
  }
  return result
}

// CHỈ DÙNG KHI PHÁT TRIỂN (npm run dev): thêm ?fakeNow=2026-12-25T21:59:00%2B07:00 vào địa chỉ
// để "dịch" đồng hồ của app tới thời điểm đó, rồi đồng hồ vẫn chạy tiếp từ đó.
// Chú ý: dấu + trong địa chỉ phải viết là %2B. Bản đóng gói (build) không có tính năng này.
function readFakeNowOffsetMs(): number {
  if (!import.meta.env.DEV || typeof window === 'undefined') return 0
  const raw = new URLSearchParams(window.location.search).get('fakeNow')
  if (!raw) return 0
  const target = Date.parse(raw)
  return Number.isNaN(target) ? 0 : target - Date.now()
}

const fakeNowOffsetMs = readFakeNowOffsetMs()

// Chỉ file này được đọc đồng hồ thiết bị; mọi nơi khác trong app phải gọi now()
export function now(): Date {
  return new Date(Date.now() + fakeNowOffsetMs)
}

// Ngày theo giờ Việt Nam, dạng YYYY-MM-DD
export function getVietnamDayKey(date: Date): string {
  const parts = pickParts(dayFormatter, date)
  return `${parts.year}-${parts.month}-${parts.day}`
}

// Giờ theo giờ Việt Nam, dạng HH:MM (từ 00:00 đến 23:59)
export function formatVietnamTime(date: Date): string {
  const parts = pickParts(clockFormatter, date)
  return `${parts.hour}:${parts.minute}`
}

// Số phút đã trôi qua kể từ 00:00 giờ Việt Nam
export function getVietnamMinutes(date: Date): number {
  const parts = pickParts(clockFormatter, date)
  return Number(parts.hour) * 60 + Number(parts.minute)
}

// Ví dụ: "Thứ Sáu, 25/12/2026"
export function formatVietnamDate(date: Date): string {
  const parts = pickParts(dayFormatter, date)
  const weekday = weekdayFormatter.format(date)
  const title = weekday.charAt(0).toUpperCase() + weekday.slice(1)
  return `${title}, ${parts.day}/${parts.month}/${parts.year}`
}
// Thời điểm 00:00 giờ Việt Nam của ngày kế tiếp (tức là hết ngày hôm nay)
export function getNextVietnamMidnight(date: Date): Date {
  const [year = 0, month = 1, day = 1] = getVietnamDayKey(date).split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day + 1) - VN_OFFSET_MS)
}