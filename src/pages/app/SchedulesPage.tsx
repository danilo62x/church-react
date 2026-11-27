import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { useUiStore } from '@/stores/ui'
import { filterSchedules } from '@/data/query'
import { MINISTRY_KEYS, type MinistryKey, type Schedule } from '@/data/types'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import FilterBar from '@/components/church/FilterBar'
import ScheduleRow from '@/components/church/ScheduleRow'
import EmptyState from '@/components/ui/EmptyState'

export default function SchedulesPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  usePageTitle(t('schedulesAdmin.title'))
  const schedules = useChurchStore((s) => s.schedules)
  const filters = useChurchStore((s) => s.scheduleFilters)
  const setFilters = useChurchStore((s) => s.setScheduleFilters)
  const resetFilters = useChurchStore((s) => s.resetScheduleFilters)
  const toggle = useChurchStore((s) => s.toggleScheduleConfirmed)
  const notify = useUiStore((s) => s.notify)

  const filtered = filterSchedules(schedules, filters)

  // Group by ISO date so volunteers appear per service date.
  const grouped = useMemo(() => {
    const map = new Map<string, Schedule[]>()
    filtered.forEach((s) => {
      const key = s.date.slice(0, 10)
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(s)
    })
    return Array.from(map.entries())
  }, [filtered])

  return (
    <>
      <PageHeader title={t('schedulesAdmin.title')} subtitle={t('schedulesAdmin.subtitle')} />

      <div className="mb-5">
        <FilterBar
          search={{ value: filters.query ?? '', onChange: (v) => setFilters({ query: v }), placeholder: t('schedulesAdmin.searchPlaceholder') }}
          selects={[
            {
              value: filters.ministry ?? '',
              onChange: (v) => setFilters({ ministry: v as MinistryKey | '' }),
              placeholder: t('schedulesAdmin.allMinistries'),
              options: MINISTRY_KEYS.map((k) => ({ value: k, label: t(`ministries.${k}`) })),
            },
          ]}
          onReset={resetFilters}
        />
      </div>

      {grouped.length === 0 ? (
        <EmptyState icon="list" title={t('schedulesAdmin.emptyTitle')} description={t('schedulesAdmin.emptyDesc')} />
      ) : (
        <div className="space-y-6">
          {grouped.map(([date, items]) => (
            <div key={date}>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-heading">
                <span className="inline-block h-2 w-2 rounded-full bg-brand-500" />
                {formatDate(`${date}T00:00:00`, lang)}
                <span className="text-muted">· {items[0].eventTitle}</span>
              </h3>
              <div className="space-y-3">
                {items.map((s) => (
                  <ScheduleRow
                    key={s.id}
                    schedule={s}
                    onToggle={() => {
                      toggle(s.id)
                      notify(t(s.confirmed ? 'schedulesAdmin.markedPending' : 'schedulesAdmin.markedConfirmed'), 'info')
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
