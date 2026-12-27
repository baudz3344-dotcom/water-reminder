import { useState } from 'react'
import { isSummaryTime } from './core/day'
import { getLastActiveLogOfDay, getProgressPercent, sumForDay } from './core/drinks'
import { applyPauseOption, getPauseStatus, getResumeMinutes, type PauseOption } from './core/pause'
import { getActiveReminder } from './core/reminders'
import { DEFAULT_SLOTS, getNextReminder } from './core/schedule'
import {
  formatVietnamDate,
  formatVietnamTime,
  getVietnamDayKey,
  getVietnamMinutes,
  now,
} from './core/time'
import { useNow } from './features/clock/useNow'
import HomeScreen, { type HomePanel } from './features/home/HomeScreen'
import { getPauseLabel } from './features/notification-control/pauseText'
import { usePauseState } from './features/notification-control/usePauseState'
import { useHandledReminders } from './features/reminder-banner/useHandledReminders'
import { useSettings } from './features/settings/useSettings'
import { useDrinkLogs } from './features/water-log/useDrinkLogs'

function App() {
  const currentTime = useNow()
  const { logs, addDrink, undoLast } = useDrinkLogs()
  const { settings, updateGoal } = useSettings()
  const { pause, applyPause } = usePauseState()
  const [panel, setPanel] = useState<HomePanel>('none')

  const todayKey = getVietnamDayKey(currentTime)
  const { handledSlots, markHandled } = useHandledReminders(todayKey)

  const goalMl = settings.goalMl
  const minutesNow = getVietnamMinutes(currentTime)
  const drunkMl = sumForDay(logs, todayKey)
  const percent = getProgressPercent(drunkMl, goalMl)
  const remainingMl = Math.max(0, goalMl - drunkMl)
  const lastLog = getLastActiveLogOfDay(logs, todayKey)
  const pauseStatus = getPauseStatus(pause, currentTime)
  const notificationsActive = pauseStatus === 'active'
  const summaryTime = isSummaryTime(minutesNow)

  const activeReminder = summaryTime
    ? null
    : getActiveReminder({
        slots: DEFAULT_SLOTS,
        goalMl,
        drunkMl,
        minutesNow,
        notificationsActive,
        handledSlots,
        resumeMinutes: getResumeMinutes(pause, todayKey),
      })
  const nextReminder = getNextReminder(DEFAULT_SLOTS, drunkMl, goalMl, minutesNow)

  function handleDrink(amountMl: number) {
    addDrink(amountMl)
    if (activeReminder) markHandled(activeReminder.time)
  }

  function handleDismissReminder() {
    if (activeReminder) markHandled(activeReminder.time)
  }

  function handlePauseOption(option: PauseOption) {
    applyPause(applyPauseOption(option, now()))
    setPanel('none')
  }

  function handleSaveGoal(newGoalMl: number) {
    updateGoal(newGoalMl)
    setPanel('none')
  }

  function togglePanel(target: HomePanel) {
    setPanel((current) => (current === target ? 'none' : target))
  }

  return (
    <HomeScreen
      timeText={formatVietnamTime(currentTime)}
      dateText={formatVietnamDate(currentTime)}
      minutesNow={minutesNow}
      drunkMl={drunkMl}
      goalMl={goalMl}
      percent={percent}
      remainingMl={remainingMl}
      notificationsActive={notificationsActive}
      pauseStatus={pauseStatus}
      pauseLabel={getPauseLabel(pause, currentTime)}
      summaryTime={summaryTime}
      nextReminder={nextReminder}
      activeReminder={activeReminder}
      lastLog={
        lastLog
          ? { amountMl: lastLog.amountMl, time: formatVietnamTime(new Date(lastLog.drankAt)) }
          : null
      }
      panel={panel}
      onTogglePanel={togglePanel}
      onPauseOption={handlePauseOption}
      onSaveGoal={handleSaveGoal}
      onDrink={handleDrink}
      onDismissReminder={handleDismissReminder}
      onUndo={() => undoLast(todayKey)}
    />
  )
}

export default App
