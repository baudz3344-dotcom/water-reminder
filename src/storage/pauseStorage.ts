import { DEFAULT_PAUSE_STATE, type PauseState } from '../core/pause'
import { readJson, writeJson } from './jsonStorage'

const STORAGE_KEY = 'water-reminder:pause-state'

function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value))
}

export function loadPauseState(): PauseState {
  const data = readJson(STORAGE_KEY) as {
    mode?: unknown
    pausedUntil?: unknown
    resumedAt?: unknown
  } | null
  if (!data || typeof data !== 'object') return DEFAULT_PAUSE_STATE

  if (data.mode === 'off') return { mode: 'off' }
  if (data.mode === 'paused' && isValidDate(data.pausedUntil)) {
    return { mode: 'paused', pausedUntil: data.pausedUntil }
  }
  if (data.mode === 'on') {
    return isValidDate(data.resumedAt) ? { mode: 'on', resumedAt: data.resumedAt } : { mode: 'on' }
  }
  return DEFAULT_PAUSE_STATE
}

export function savePauseState(state: PauseState): void {
  writeJson(STORAGE_KEY, state)
}