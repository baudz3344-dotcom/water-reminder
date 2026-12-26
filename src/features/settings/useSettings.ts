import { useState } from 'react'
import type { Settings } from '../../core/settings'
import { loadSettings, saveSettings } from '../../storage/settingsStorage'

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings())

  function updateGoal(goalMl: number) {
    const next: Settings = { ...settings, goalMl }
    setSettings(next)
    saveSettings(next)
  }

  return { settings, updateGoal }
}