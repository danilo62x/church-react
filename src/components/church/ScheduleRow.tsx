import { useTranslation } from 'react-i18next'
import type { Schedule } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import MinistryBadge from './MinistryBadge'

interface Props {
  schedule: Schedule
  onToggle?: () => void
}

/** Volunteer schedule (escala) row. */
export default function ScheduleRow({ schedule, onToggle }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  return (
    <div className="surface-card flex flex-wrap items-center gap-3 rounded-xl border p-4">
      <Avatar name={schedule.volunteerName} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-heading">{schedule.volunteerName}</p>
        <p className="truncate text-xs text-muted">{schedule.role}</p>
      </div>
      <MinistryBadge ministry={schedule.ministry} />
      <div className="text-right">
        <p className="text-sm font-medium text-heading">{schedule.eventTitle}</p>
        <p className="text-xs text-muted">
          {formatDate(schedule.date, lang)} · {formatTime(schedule.date, lang)}
        </p>
      </div>
      <button type="button" onClick={onToggle} aria-label={t('schedulesAdmin.toggle')}>
        <Badge color={schedule.confirmed ? 'success' : 'warning'} dot>
          {t(schedule.confirmed ? 'schedulesAdmin.confirmed' : 'schedulesAdmin.pending')}
        </Badge>
      </button>
    </div>
  )
}
