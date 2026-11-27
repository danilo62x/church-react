import { useTranslation } from 'react-i18next'
import type { CellGroup } from '@/data/types'
import IconBase from '@/components/ui/IconBase'

interface Props {
  cell: CellGroup
  onClick?: () => void
}

/** Public/app cell group card — leader, weekly meeting and region. */
export default function CellGroupCard({ cell, onClick }: Props) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card flex w-full flex-col rounded-2xl border p-5 text-left transition hover:shadow-theme-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-heading">{cell.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{t('cells.leadBy', { name: cell.leader })}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase name="home" size={20} />
        </span>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted">
          <IconBase name="calendar" size={15} />
          <span>{t(`weekDays.${cell.day}`)} · {cell.time}</span>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <IconBase name="map-pin" size={15} />
          <span className="truncate">{cell.address}</span>
        </div>
      </dl>
      <div className="mt-4 flex items-center justify-between border-t border-themed pt-3 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          <IconBase name="map-pin" size={12} /> {cell.region}
        </span>
        <span className="text-muted">{t('cells.membersCount', { count: cell.memberCount })}</span>
      </div>
    </button>
  )
}
