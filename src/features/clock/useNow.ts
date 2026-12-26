import { useEffect, useState } from 'react'
import { now } from '../../core/time'

// Trả về thời điểm hiện tại và tự cập nhật mỗi giây
export function useNow(intervalMs = 1000): Date {
  const [current, setCurrent] = useState<Date>(() => now())

  useEffect(() => {
    const id = window.setInterval(() => setCurrent(now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])

  return current
}