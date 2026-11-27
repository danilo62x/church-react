import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { upcomingEvents } from '@/data/query'
import { EVENT_META, EVENT_TYPES, type ChurchEvent, type EventType } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import EventCard from '@/components/church/EventCard'
import ModalBase from '@/components/ui/ModalBase'
import EmptyState from '@/components/ui/EmptyState'
import IconBase from '@/components/ui/IconBase'

export default function EventsPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('eventsPublic.title'))
  const lang = i18n.language
  const events = useChurchStore((s) => s.events)
  const [type, setType] = useState<EventType | ''>('')
  const [selected, setSelected] = useState<ChurchEvent | null>(null)

  const list = useMemo(() => {
    const up = upcomingEvents(events)
    return type ? up.filter((e) => e.type === type) : up
  }, [events, type])

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">
          <IconBase name="calendar" size={14} />
          {t('eventsPublic.badge')}
        </span>
        <h1 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">{t('eventsPublic.title')}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted">{t('eventsPublic.subtitle')}</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => setType('')}
          className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
            type === '' ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
          }`}
        >
          {t('eventsPublic.all')}
        </button>
        {EVENT_TYPES.map((tp) => (
          <button
            key={tp}
            type="button"
            onClick={() => setType(tp)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
              type === tp ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            {t(`eventType.${tp}`)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5">
        {list.length === 0 ? (
          <EmptyState icon="calendar" title={t('eventsPublic.emptyTitle')} description={t('eventsPublic.emptyDesc')} />
        ) : (
          list.map((e) => <EventCard key={e.id} event={e} onClick={() => setSelected(e)} />)
        )}
      </div>

      <ModalBase open={selected !== null} onClose={() => setSelected(null)} title={selected?.title} size="lg">
        {selected && (
          <div className="space-y-5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
              style={{ backgroundColor: `${EVENT_META[selected.type].color}1a`, color: EVENT_META[selected.type].color }}
            >
              <IconBase name={EVENT_META[selected.type].icon} size={12} />
              {t(`eventType.${selected.type}`)}
            </span>
            <p className="text-sm text-body">{selected.description}</p>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ['eventsPublic.date', `${formatDate(selected.date, lang)} · ${formatTime(selected.date, lang)}`, 'calendar'],
                ['eventsPublic.location', selected.location, 'map-pin'],
                ['eventsPublic.capacity', String(selected.capacity), 'users'],
              ].map(([k, v, icon]) => (
                <div key={k} className="flex items-center gap-3 rounded-xl border border-themed p-3">
                  <IconBase name={icon} size={18} className="text-brand-500" />
                  <div>
                    <dt className="text-xs text-muted">{t(k)}</dt>
                    <dd className="text-sm font-medium text-heading">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        )}
      </ModalBase>
    </div>
  )
}
