import { useTranslation } from 'react-i18next'
import { EVENT_META, type ChurchEvent } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'

interface Props {
  event: ChurchEvent
  onClick?: () => void
}

/** Public agenda event card. */
export default function EventCard({ event, onClick }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const meta = EVENT_META[event.type]
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card group flex w-full flex-col overflow-hidden rounded-2xl border text-left transition hover:shadow-theme-md"
    >
      <div className="flex items-center gap-4 p-5">
        <div
          className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl text-white"
          style={{ backgroundColor: meta.color }}
        >
          <IconBase name={meta.icon} size={24} />
        </div>
        <div className="min-w-0 flex-1">
          <span
            className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium"
            style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}
          >
            {t(`eventType.${event.type}`)}
          </span>
          <h3 className="mt-1 truncate font-semibold text-heading">{event.title}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              <IconBase name="calendar" size={13} /> {formatDate(event.date, lang)} · {formatTime(event.date, lang)}
            </span>
            <span className="inline-flex items-center gap-1">
              <IconBase name="map-pin" size={13} /> {event.location}
            </span>
          </div>
        </div>
        <IconBase name="chevron-right" size={18} className="shrink-0 text-muted transition group-hover:text-brand-500" />
      </div>
    </button>
  )
}
