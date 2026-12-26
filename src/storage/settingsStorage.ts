import { DEFAULT_SETTINGS, parseGoal, type Settings } from '../core/settings'
import { readJson, writeJson } from './jsonStorage'

const STORAGE_KEY = 'water-reminder:settings'

export function loadSettings(): Settings {
  const data = readJson(STORAGE_KEY)
  if (typeof data === 'object' && data !== null && 'goalMl' in data) {
    const goal = parseGoal(String((data as { goalMl: unknown }).goalMl))
    if (goal !== null) return { goalMl: goal }
  }
  return DEFAULT_SETTINGS
}

export function saveSettings(settings: Settings): void {
  writeJson(STORAGE_KEY, settings)
}