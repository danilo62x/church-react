import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { useUiStore } from '@/stores/ui'
import { EVENT_META, type ChurchEvent, type EventType } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import IconBase from '@/components/ui/IconBase'

export default function EventsPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  usePageTitle(t('eventsAdmin.title'))
  const events = useChurchStore((s) => s.events)
  const registerAttendance = useChurchStore((s) => s.registerAttendance)
  const notify = useUiStore((s) => s.notifySuccess)

  const [attEvent, setAttEvent] = useState<ChurchEvent | null>(null)
  const [count, setCount] = useState('')

  const ordered = useMemo(
    () => [...events].sort((a, b) => +new Date(b.date) - +new Date(a.date)),
    [events]
  )

  const columns = useMemo<ColumnDef<ChurchEvent, any>[]>(
    () => [
      {
        header: t('eventsAdmin.columns.title'),
        accessorKey: 'title',
        cell: (info) => {
          const e = info.row.original
          const meta = EVENT_META[e.type]
          return (
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}>
                <IconBase name={meta.icon} size={16} />
              </span>
              <span className="font-medium text-heading">{e.title}</span>
            </div>
          )
        },
      },
      {
        header: t('eventsAdmin.columns.type'),
        accessorKey: 'type',
        cell: (info) => {
          const tp = info.getValue<EventType>()
          const meta = EVENT_META[tp]
          return (
            <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}>
              {t(`eventType.${tp}`)}
            </span>
          )
        },
      },
      {
        header: t('eventsAdmin.columns.date'),
        accessorKey: 'date',
        cell: (info) => <span className="text-muted">{formatDate(info.getValue<string>(), lang)} · {formatTime(info.getValue<string>(), lang)}</span>,
      },
      { header: t('eventsAdmin.columns.location'), accessorKey: 'location', cell: (info) => <span className="text-muted">{info.getValue<string>()}</span> },
      {
        header: t('eventsAdmin.columns.attendance'),
        accessorKey: 'attendance',
        cell: (info) => {
          const v = info.getValue<number>()
          return v > 0 ? <span className="font-semibold text-heading">{v}</span> : <span className="text-muted">—</span>
        },
      },
      {
        header: '',
        id: 'actions',
        enableSorting: false,
        cell: (info) => (
          <button
            type="button"
            onClick={() => {
              setAttEvent(info.row.original)
              setCount(info.row.original.attendance ? String(info.row.original.attendance) : '')
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-themed px-2.5 text-xs font-medium text-muted hover:text-brand-500"
          >
            <IconBase name="users" size={14} /> {t('eventsAdmin.register')}
          </button>
        ),
      },
    ],
    [t, lang]
  )

  return (
    <>
      <PageHeader title={t('eventsAdmin.title')} subtitle={t('eventsAdmin.subtitle')} />

      <DataTable columns={columns} data={ordered} pageSize={10} />

      <ModalBase
        open={attEvent !== null}
        onClose={() => setAttEvent(null)}
        title={t('eventsAdmin.registerTitle')}
        subtitle={attEvent?.title}
        footer={(close) => (
          <>
            <button type="button" onClick={close} className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                if (attEvent) registerAttendance(attEvent.id, Number(count) || 0)
                notify(t('eventsAdmin.attendanceSaved'))
                setAttEvent(null)
              }}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
            >
              {t('common.save')}
            </button>
          </>
        )}
      >
        <label className="mb-1.5 block text-sm font-medium text-heading">{t('eventsAdmin.attendanceLabel')}</label>
        <input
          type="number"
          min={0}
          value={count}
          onChange={(e) => setCount(e.target.value)}
          placeholder="0"
          className="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body"
        />
        {attEvent && (
          <p className="mt-2 text-xs text-muted">{t('eventsAdmin.capacityHint', { capacity: attEvent.capacity })}</p>
        )}
      </ModalBase>
    </>
  )
}
