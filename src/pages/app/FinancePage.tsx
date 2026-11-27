import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import type { ColumnDef } from '@tanstack/react-table'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { useUiStore } from '@/stores/ui'
import { filterOfferings, offeringsByType, offeringsTotal } from '@/data/query'
import { OFFERING_META, OFFERING_TYPES, type Offering, type OfferingType, type PaymentMethod } from '@/data/types'
import { formatCurrency, formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import FilterBar from '@/components/church/FilterBar'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import ApexChart from '@/components/ui/ApexChart'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import { TextField, SelectField } from '@/components/ui/FormikField'

const METHODS: PaymentMethod[] = ['pix', 'card', 'cash', 'transfer']

export default function FinancePage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  usePageTitle(t('financeAdmin.title'))
  const offerings = useChurchStore((s) => s.offerings)
  const filters = useChurchStore((s) => s.offeringFilters)
  const setFilters = useChurchStore((s) => s.setOfferingFilters)
  const resetFilters = useChurchStore((s) => s.resetOfferingFilters)
  const addOffering = useChurchStore((s) => s.addOffering)
  const notify = useUiStore((s) => s.notifySuccess)

  const [creating, setCreating] = useState(false)

  const filtered = filterOfferings(offerings, filters)
  const breakdown = offeringsByType(filtered)
  const total = offeringsTotal(filtered)

  const donutOptions: ApexOptions = {
    labels: breakdown.map((b) => t(`offeringType.${b.type}`)),
    colors: breakdown.map((b) => OFFERING_META[b.type].color),
    legend: { position: 'bottom' },
    plotOptions: { pie: { donut: { size: '68%' } } },
    tooltip: { y: { formatter: (v) => formatCurrency(v, lang) } },
  }

  const columns = useMemo<ColumnDef<Offering, any>[]>(
    () => [
      {
        header: t('financeAdmin.columns.member'),
        accessorKey: 'memberName',
        cell: (info) => (
          <div className="flex items-center gap-3">
            <Avatar name={info.getValue<string>()} size="sm" />
            <span className="font-medium text-heading">{info.getValue<string>()}</span>
          </div>
        ),
      },
      {
        header: t('financeAdmin.columns.type'),
        accessorKey: 'type',
        cell: (info) => {
          const tp = info.getValue<OfferingType>()
          return (
            <span className="inline-flex items-center gap-1.5 text-sm text-body">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: OFFERING_META[tp].color }} />
              {t(`offeringType.${tp}`)}
            </span>
          )
        },
      },
      { header: t('financeAdmin.columns.amount'), accessorKey: 'amount', cell: (info) => <span className="font-semibold text-heading">{formatCurrency(info.getValue<number>(), lang)}</span> },
      {
        header: t('financeAdmin.columns.method'),
        accessorKey: 'method',
        cell: (info) => <Badge color="gray">{t(`payment.${info.getValue<PaymentMethod>()}`)}</Badge>,
      },
      { header: t('financeAdmin.columns.date'), accessorKey: 'date', cell: (info) => <span className="text-muted">{formatDate(info.getValue<string>(), lang)}</span> },
    ],
    [t, lang]
  )

  const schema = useMemo(
    () =>
      Yup.object({
        memberName: Yup.string().required(t('common.required')),
        amount: Yup.number().typeError(t('common.positive')).positive(t('common.positive')).required(t('common.required')),
      }),
    [t]
  )

  return (
    <>
      <PageHeader
        title={t('financeAdmin.title')}
        subtitle={t('financeAdmin.subtitle')}
        action={
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('financeAdmin.new')}
          </button>
        }
      />

      {/* Summary by type + period */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-heading">{t('financeAdmin.summaryTitle')}</h3>
            <span className="text-sm font-bold text-brand-600">{formatCurrency(total, lang)}</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {OFFERING_TYPES.map((tp) => {
              const amount = breakdown.find((b) => b.type === tp)?.amount ?? 0
              return (
                <div key={tp} className="rounded-xl border border-themed p-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: OFFERING_META[tp].color }} />
                    {t(`offeringType.${tp}`)}
                  </span>
                  <p className="mt-2 text-lg font-bold text-heading">{formatCurrency(amount, lang)}</p>
                </div>
              )
            })}
          </div>
        </div>
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('financeAdmin.byTypeTitle')}</h3>
          <div className="mt-2">
            {breakdown.length > 0 ? (
              <ApexChart type="donut" height={240} series={breakdown.map((b) => b.amount)} options={donutOptions} />
            ) : (
              <p className="py-10 text-center text-sm text-muted">{t('common.noResults')}</p>
            )}
          </div>
        </div>
      </div>

      <div className="my-5">
        <FilterBar
          search={{ value: filters.query ?? '', onChange: (v) => setFilters({ query: v }), placeholder: t('financeAdmin.searchPlaceholder') }}
          selects={[
            {
              value: filters.type ?? '',
              onChange: (v) => setFilters({ type: v as OfferingType | '' }),
              placeholder: t('financeAdmin.allTypes'),
              options: OFFERING_TYPES.map((tp) => ({ value: tp, label: t(`offeringType.${tp}`) })),
            },
            {
              value: filters.period ?? 'all',
              onChange: (v) => setFilters({ period: v as 'all' | '30' | '90' | '365' }),
              placeholder: t('financeAdmin.allPeriods'),
              options: [
                { value: '30', label: t('financeAdmin.last30') },
                { value: '90', label: t('financeAdmin.last90') },
                { value: '365', label: t('financeAdmin.lastYear') },
              ],
            },
          ]}
          onReset={resetFilters}
        />
      </div>

      <DataTable columns={columns} data={filtered} pageSize={10} searchable={false} />

      {/* New offering modal */}
      <ModalBase open={creating} onClose={() => setCreating(false)} title={t('financeAdmin.new')}>
        <Formik
          initialValues={{ memberName: '', type: 'dizimo' as OfferingType, amount: '', method: 'pix' as PaymentMethod }}
          validationSchema={schema}
          onSubmit={(values, { resetForm }) => {
            addOffering({
              memberId: null,
              memberName: values.memberName,
              type: values.type,
              amount: Number(values.amount),
              date: new Date().toISOString().slice(0, 10),
              method: values.method,
            })
            notify(t('financeAdmin.created'))
            resetForm()
            setCreating(false)
          }}
        >
          <Form className="space-y-4">
            <TextField name="memberName" label={t('financeAdmin.form.member')} placeholder="Nome do membro" />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField name="type" label={t('financeAdmin.form.type')}>
                {OFFERING_TYPES.map((tp) => (
                  <option key={tp} value={tp}>{t(`offeringType.${tp}`)}</option>
                ))}
              </SelectField>
              <SelectField name="method" label={t('financeAdmin.form.method')}>
                {METHODS.map((mm) => (
                  <option key={mm} value={mm}>{t(`payment.${mm}`)}</option>
                ))}
              </SelectField>
            </div>
            <TextField name="amount" label={t('financeAdmin.form.amount')} type="number" placeholder="0,00" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setCreating(false)} className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800">
                {t('common.cancel')}
              </button>
              <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600">
                {t('common.save')}
              </button>
            </div>
          </Form>
        </Formik>
      </ModalBase>
    </>
  )
}
