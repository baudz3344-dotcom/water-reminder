import { useState } from 'react'
import type { PauseState } from '../../core/pause'
import { loadPauseState, savePauseState } from '../../storage/pauseStorage'

export function usePauseState() {
  const [pause, setPause] = useState<PauseState>(() => loadPauseState())

  function applyPause(next: PauseState) {
    setPause(next)
    savePauseState(next)
  }

  return { pause, applyPause }
}