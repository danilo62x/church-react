import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import type { Member, MemberStatus, MinistryKey } from '@/data/types'
import { formatDate } from '@/lib/format'
import DataTable from '@/components/ui/DataTable'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import StatusPill from './StatusPill'
import MinistryBadge from './MinistryBadge'

interface Props {
  members: Member[]
  cellNameOf: (id: number | null) => string
  onSelect: (m: Member) => void
}

/** Members data table (TanStack) — avatar, status, ministry, cell, since. */
export default function MemberTable({ members, cellNameOf, onSelect }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  const columns = useMemo<ColumnDef<Member, any>[]>(
    () => [
      {
        header: t('membersAdmin.columns.name'),
        accessorKey: 'name',
        cell: (info) => {
          const m = info.row.original
          return (
            <div className="flex items-center gap-3">
              <Avatar src={m.photo} name={m.name} size="sm" />
              <div>
                <span className="font-medium text-heading">{m.name}</span>
                <p className="text-xs text-muted">{m.phone}</p>
              </div>
            </div>
          )
        },
      },
      {
        header: t('membersAdmin.columns.status'),
        accessorKey: 'status',
        cell: (info) => <StatusPill status={info.getValue<MemberStatus>()} />,
      },
      {
        header: t('membersAdmin.columns.ministry'),
        accessorKey: 'ministry',
        cell: (info) => {
          const min = info.getValue<MinistryKey | null>()
          return min ? <MinistryBadge ministry={min} /> : <span className="text-muted">—</span>
        },
      },
      {
        header: t('membersAdmin.columns.cell'),
        accessorKey: 'cellGroupId',
        cell: (info) => <span className="text-muted">{cellNameOf(info.getValue<number | null>())}</span>,
      },
      {
        header: t('membersAdmin.columns.since'),
        accessorKey: 'since',
        cell: (info) => <span className="text-muted">{formatDate(info.getValue<string>(), lang)}</span>,
      },
      {
        header: '',
        id: 'actions',
        enableSorting: false,
        cell: (info) => (
          <button
            type="button"
            onClick={() => onSelect(info.row.original)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-themed text-muted hover:text-brand-500"
            aria-label={t('common.view')}
          >
            <IconBase name="eye" size={15} />
          </button>
        ),
      },
    ],
    [t, lang, cellNameOf, onSelect]
  )

  return <DataTable columns={columns} data={members} pageSize={10} searchable={false} />
}
