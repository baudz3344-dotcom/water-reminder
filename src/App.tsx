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
import DaySummary from './features/day-summary/DaySummary'
import NextReminder from './features/next-reminder/NextReminder'
import NotificationMenu from './features/notification-control/NotificationMenu'
import { getPauseLabel } from './features/notification-control/pauseText'
import { usePauseState } from './features/notification-control/usePauseState'
import DailyProgress from './features/progress/DailyProgress'
import QuickLog from './features/quick-log/QuickLog'
import ReminderBanner from './features/reminder-banner/ReminderBanner'
import { useHandledReminders } from './features/reminder-banner/useHandledReminders'
import SettingsPanel from './features/settings/SettingsPanel'
import { useSettings } from './features/settings/useSettings'
import UndoButton from './features/undo/UndoButton'
import WaterGlass from './features/water-glass/WaterGlass'
import { useDrinkLogs } from './features/water-log/useDrinkLogs'

type Panel = 'none' | 'notifications' | 'settings'

function App() {
  const currentTime = useNow()
  const { logs, addDrink, undoLast } = useDrinkLogs()
  const { settings, updateGoal } = useSettings()
  const { pause, applyPause } = usePauseState()
  const [panel, setPanel] = useState<Panel>('none')

  const todayKey = getVietnamDayKey(currentTime)
  const { handledSlots, markHandled } = useHandledReminders(todayKey)

  const goalMl = settings.goalMl
  const minutesNow = getVietnamMinutes(currentTime)
  const drunkMl = sumForDay(logs, todayKey)
  const percent = getProgressPercent(drunkMl, goalMl)
  const remainingMl = Math.max(0, goalMl - drunkMl)
  const lastLog = getLastActiveLogOfDay(logs, todayKey)

  const notificationsActive = getPauseStatus(pause, currentTime) === 'active'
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

  function handlePauseOption(option: PauseOption) {
    applyPause(applyPauseOption(option, now()))
    setPanel('none')
  }

  function handleSaveGoal(newGoalMl: number) {
    updateGoal(newGoalMl)
    setPanel('none')
  }

  function togglePanel(target: Panel) {
    setPanel((current) => (current === target ? 'none' : target))
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center gap-6 bg-sky-50 p-6">
      <header className="text-center">
        <p className="text-4xl font-bold text-sky-900">{formatVietnamTime(currentTime)}</p>
        <p className="text-sm text-sky-700">{formatVietnamDate(currentTime)}</p>
      </header>

      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={() => togglePanel('notifications')}
          className="flex-1 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-sky-900 shadow-sm"
        >
          {getPauseLabel(pause, currentTime)}
        </button>

        <button
          type="button"
          onClick={() => togglePanel('settings')}
          className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-sky-900 shadow-sm"
        >
          Cài đặt
        </button>
      </div>

      {panel === 'notifications' && <NotificationMenu onSelect={handlePauseOption} />}
      {panel === 'settings' && <SettingsPanel goalMl={goalMl} onSave={handleSaveGoal} />}

      {activeReminder && (
        <ReminderBanner
          reminder={activeReminder}
          onDrink={handleDrink}
          onDismiss={() => markHandled(activeReminder.time)}
        />
      )}

      <WaterGlass percent={percent} />

      <DailyProgress drunkMl={drunkMl} goalMl={goalMl} percent={percent} />

      {summaryTime ? (
        <DaySummary drunkMl={drunkMl} goalMl={goalMl} percent={percent} />
      ) : (
        notificationsActive && <NextReminder reminder={nextReminder} remainingMl={remainingMl} />
      )}

      <QuickLog onAdd={handleDrink} />

      {lastLog && (
        <UndoButton
          amountMl={lastLog.amountMl}
          time={formatVietnamTime(new Date(lastLog.drankAt))}
          onUndo={() => undoLast(todayKey)}
        />
      )}
    </main>
  )
}

export default App