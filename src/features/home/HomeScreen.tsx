import type { PauseOption, PauseStatus } from '../../core/pause'
import type { PlannedReminder } from '../../core/schedule'
import DaySummary from '../day-summary/DaySummary'
import NextReminder from '../next-reminder/NextReminder'
import NotificationMenu from '../notification-control/NotificationMenu'
import DailyProgress from '../progress/DailyProgress'
import QuickLog from '../quick-log/QuickLog'
import ReminderBanner from '../reminder-banner/ReminderBanner'
import SettingsPanel from '../settings/SettingsPanel'
import { SlidersIcon } from '../ui/Icons'
import UndoButton from '../undo/UndoButton'
import WaterGlass from '../water-glass/WaterGlass'

export type HomePanel = 'none' | 'notifications' | 'settings'

export type HomeScreenProps = {
  timeText: string
  dateText: string
  minutesNow: number
  drunkMl: number
  goalMl: number
  percent: number
  remainingMl: number
  notificationsActive: boolean
  pauseStatus: PauseStatus
  pauseLabel: string
  summaryTime: boolean
  nextReminder: PlannedReminder | null
  activeReminder: PlannedReminder | null
  lastLog: { amountMl: number; time: string } | null
  panel: HomePanel
  onTogglePanel: (panel: HomePanel) => void
  onPauseOption: (option: PauseOption) => void
  onSaveGoal: (goalMl: number) => void
  onDrink: (amountMl: number) => void
  onDismissReminder: () => void
  onUndo: () => void
}

function getGreeting(minutesNow: number): string {
  const hour = Math.floor(minutesNow / 60)
  if (hour >= 5 && hour < 11) return 'Chào buổi sáng'
  if (hour >= 11 && hour < 13) return 'Chào buổi trưa'
  if (hour >= 13 && hour < 18) return 'Chào buổi chiều'
  return 'Chào buổi tối'
}

const STATUS_DOT: Record<PauseStatus, string> = {
  active: 'bg-emerald-500',
  paused: 'bg-amber-400',
  off: 'bg-slate-400',
}

export default function HomeScreen(props: HomeScreenProps) {
  const {
    timeText,
    dateText,
    minutesNow,
    drunkMl,
    goalMl,
    percent,
    remainingMl,
    notificationsActive,
    pauseStatus,
    pauseLabel,
    summaryTime,
    nextReminder,
    activeReminder,
    lastLog,
    panel,
    onTogglePanel,
    onPauseOption,
    onSaveGoal,
    onDrink,
    onDismissReminder,
    onUndo,
  } = props

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col md:my-6 md:min-h-[calc(100dvh-3rem)] md:overflow-hidden md:rounded-[2.5rem] md:bg-gradient-to-b md:from-[#a9e6ea] md:via-[#d3f4f0] md:to-foam md:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]">
      <header className="px-6 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-abyss/60">{getGreeting(minutesNow)}</p>
            <p className="mt-0.5 text-[15px] font-semibold text-abyss">{dateText}</p>
          </div>
          <p className="text-[34px] leading-none font-semibold tracking-tight text-abyss tabular-nums">
            {timeText}
          </p>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onTogglePanel('notifications')}
            aria-expanded={panel === 'notifications'}
            className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/65 px-4 py-2.5 text-sm font-semibold text-abyss ring-1 ring-white/80 backdrop-blur transition active:scale-[0.98]"
          >
            <span className={`size-2.5 shrink-0 rounded-full ${STATUS_DOT[pauseStatus]}`} />
            <span className="truncate">{pauseLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onTogglePanel('settings')}
            aria-expanded={panel === 'settings'}
            aria-label="Cài đặt"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white/65 text-abyss ring-1 ring-white/80 backdrop-blur transition active:scale-95"
          >
            <SlidersIcon size={18} />
          </button>
        </div>
      </header>

      {(panel !== 'none' || activeReminder) && (
        <div className="flex flex-col gap-3 px-6 pt-3">
          {panel === 'notifications' && <NotificationMenu onSelect={onPauseOption} />}
          {panel === 'settings' && <SettingsPanel goalMl={goalMl} onSave={onSaveGoal} />}
          {activeReminder && (
            <ReminderBanner reminder={activeReminder} onDrink={onDrink} onDismiss={onDismissReminder} />
          )}
        </div>
      )}

      <main className="flex flex-1 flex-col items-center px-6 pt-5 pb-6">
        <WaterGlass percent={percent} drunkMl={drunkMl} goalMl={goalMl} />
        <DailyProgress drunkMl={drunkMl} goalMl={goalMl} percent={percent} />
      </main>

      <section className="rounded-t-[2rem] bg-white px-6 pt-6 pb-8 shadow-[0_-14px_40px_-16px_rgba(7,59,76,0.35)]">
        {summaryTime ? (
          <DaySummary drunkMl={drunkMl} goalMl={goalMl} percent={percent} />
        ) : (
          notificationsActive && <NextReminder reminder={nextReminder} remainingMl={remainingMl} />
        )}
        <QuickLog onAdd={onDrink} />
        {lastLog && <UndoButton amountMl={lastLog.amountMl} time={lastLog.time} onUndo={onUndo} />}
      </section>
    </div>
  )
}
