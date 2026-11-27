import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { cellRegions, filterCells } from '@/data/query'
import { WEEK_DAYS, type CellGroup } from '@/data/types'
import CellGroupCard from '@/components/church/CellGroupCard'
import ModalBase from '@/components/ui/ModalBase'
import EmptyState from '@/components/ui/EmptyState'
import IconBase from '@/components/ui/IconBase'

export default function CellsPage() {
  const { t } = useTranslation()
  usePageTitle(t('cellsPublic.title'))
  const cells = useChurchStore((s) => s.cellGroups)
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('')
  const [day, setDay] = useState('')
  const [selected, setSelected] = useState<CellGroup | null>(null)

  const regions = useMemo(() => cellRegions(cells), [cells])
  const list = useMemo(() => filterCells(cells, { query, region, day }), [cells, query, region, day])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">
          <IconBase name="home" size={14} />
          {t('cellsPublic.badge')}
        </span>
        <h1 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">{t('cellsPublic.title')}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted">{t('cellsPublic.subtitle')}</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconBase name="search" size={16} />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cellsPublic.searchPlaceholder')}
            className="focus-ring h-10 w-full rounded-lg border border-themed bg-transparent pl-9 pr-3 text-sm text-body"
          />
        </div>
        <select value={region} onChange={(e) => setRegion(e.target.value)} className="focus-ring h-10 rounded-lg border border-themed bg-transparent px-3 text-sm text-body">
          <option value="">{t('cellsPublic.allRegions')}</option>
          {regions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select value={day} onChange={(e) => setDay(e.target.value)} className="focus-ring h-10 rounded-lg border border-themed bg-transparent px-3 text-sm text-body">
          <option value="">{t('cellsPublic.allDays')}</option>
          {WEEK_DAYS.map((d) => (
            <option key={d} value={d}>{t(`weekDays.${d}`)}</option>
          ))}
        </select>
      </div>

      <div className="mt-8">
        {list.length === 0 ? (
          <EmptyState icon="home" title={t('cellsPublic.emptyTitle')} description={t('cellsPublic.emptyDesc')} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <CellGroupCard key={c.id} cell={c} onClick={() => setSelected(c)} />
            ))}
          </div>
        )}
      </div>

      <ModalBase open={selected !== null} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <dl className="space-y-3 text-sm">
            {[
              ['cells.leader', selected.leader, 'user'],
              ['cells.meeting', `${t(`weekDays.${selected.day}`)} · ${selected.time}`, 'calendar'],
              ['cells.region', selected.region, 'map-pin'],
              ['cells.address', selected.address, 'home'],
              ['cells.membersLabel', t('cells.membersCount', { count: selected.memberCount }), 'users'],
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
        )}
      </ModalBase>
    </div>
  )
}
