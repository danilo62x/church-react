import { useTranslation } from 'react-i18next'
import { EVENT_META, type ChurchEvent } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'

interface Props {
  event: ChurchEvent
  action?: React.ReactNode
}

/** Compact event list row (used in agenda + dashboard upcoming list). */
export default function EventRow({ event, action }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const meta = EVENT_META[event.type]
  return (
    <div className="flex items-center gap-3 py-3">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}
      >
        <IconBase name={meta.icon} size={18} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-heading">{event.title}</p>
        <p className="truncate text-xs text-muted">
          {formatDate(event.date, lang)} · {formatTime(event.date, lang)} · {event.location}
        </p>
      </div>
      {action ?? <span className="shrink-0 text-xs text-muted">{t(`eventType.${event.type}`)}</span>}
    </div>
  )
}
