import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { membersOfCell } from '@/data/query'
import type { CellGroup, WeekDay } from '@/data/types'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import Drawer from '@/components/ui/Drawer'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import StatusPill from '@/components/church/StatusPill'

export default function CellsPage() {
  const { t } = useTranslation()
  usePageTitle(t('cellsAdmin.title'))
  const cells = useChurchStore((s) => s.cellGroups)
  const members = useChurchStore((s) => s.members)
  const [selected, setSelected] = useState<CellGroup | null>(null)

  const columns = useMemo<ColumnDef<CellGroup, any>[]>(
    () => [
      {
        header: t('cellsAdmin.columns.name'),
        accessorKey: 'name',
        cell: (info) => <span className="font-medium text-heading">{info.getValue<string>()}</span>,
      },
      { header: t('cellsAdmin.columns.leader'), accessorKey: 'leader', cell: (info) => <span className="text-muted">{info.getValue<string>()}</span> },
      {
        header: t('cellsAdmin.columns.meeting'),
        accessorKey: 'day',
        cell: (info) => (
          <span className="text-muted">{t(`weekDays.${info.getValue<WeekDay>()}`)} · {info.row.original.time}</span>
        ),
      },
      { header: t('cellsAdmin.columns.region'), accessorKey: 'region', cell: (info) => <span className="text-muted">{info.getValue<string>()}</span> },
      {
        header: t('cellsAdmin.columns.members'),
        accessorKey: 'memberCount',
        cell: (info) => <span className="font-semibold text-heading">{info.getValue<number>()}</span>,
      },
      {
        header: '',
        id: 'actions',
        enableSorting: false,
        cell: (info) => (
          <button
            type="button"
            onClick={() => setSelected(info.row.original)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-muted hover:text-brand-500"
            aria-label={t('common.view')}
          >
            <IconBase name="eye" size={15} />
          </button>
        ),
      },
    ],
    [t]
  )

  const cellMembers = selected ? membersOfCell(members, selected.id) : []

  return (
    <>
      <PageHeader title={t('cellsAdmin.title')} subtitle={t('cellsAdmin.subtitle')} />

      <DataTable columns={columns} data={cells} pageSize={10} />

      <Drawer open={selected !== null} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <div className="space-y-5">
            <dl className="space-y-3 text-sm">
              {[
                ['cells.leader', selected.leader],
                ['cells.meeting', `${t(`weekDays.${selected.day}`)} · ${selected.time}`],
                ['cells.region', selected.region],
                ['cells.address', selected.address],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-themed pb-3">
                  <dt className="text-muted">{t(k)}</dt>
                  <dd className="font-medium text-heading">{v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-heading">{t('cellsAdmin.membersTitle')}</h4>
              {cellMembers.length === 0 ? (
                <p className="text-sm text-muted">{t('cellsAdmin.noMembers')}</p>
              ) : (
                <ul className="divide-y divide-themed">
                  {cellMembers.map((m) => (
                    <li key={m.id} className="flex items-center gap-3 py-2.5">
                      <Avatar src={m.photo} name={m.name} size="sm" />
                      <span className="flex-1 truncate text-sm font-medium text-heading">{m.name}</span>
                      <StatusPill status={m.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}
