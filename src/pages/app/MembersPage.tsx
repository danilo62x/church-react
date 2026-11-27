import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { useUiStore } from '@/stores/ui'
import { filterMembers } from '@/data/query'
import { MEMBER_STATUSES, MINISTRY_KEYS, type Member, type MemberStatus, type MinistryKey } from '@/data/types'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import FilterBar from '@/components/church/FilterBar'
import MemberTable from '@/components/church/MemberTable'
import StatusPill from '@/components/church/StatusPill'
import MinistryBadge from '@/components/church/MinistryBadge'
import Drawer from '@/components/ui/Drawer'
import ModalBase from '@/components/ui/ModalBase'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import IconBase from '@/components/ui/IconBase'
import { TextField, SelectField } from '@/components/ui/FormikField'

export default function MembersPage() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  usePageTitle(t('membersAdmin.title'))
  const members = useChurchStore((s) => s.members)
  const cells = useChurchStore((s) => s.cellGroups)
  const filters = useChurchStore((s) => s.memberFilters)
  const setFilters = useChurchStore((s) => s.setMemberFilters)
  const resetFilters = useChurchStore((s) => s.resetMemberFilters)
  const addMember = useChurchStore((s) => s.addMember)
  const notify = useUiStore((s) => s.notifySuccess)

  const [selected, setSelected] = useState<Member | null>(null)
  const [creating, setCreating] = useState(false)

  const filtered = filterMembers(members, filters)

  const cellNameOf = useCallback(
    (id: number | null) => cells.find((c) => c.id === id)?.name ?? '—',
    [cells]
  )
  const onSelect = useCallback((m: Member) => setSelected(m), [])

  const schema = useMemo(
    () =>
      Yup.object({
        name: Yup.string().required(t('common.required')).min(3, t('common.minChars', { n: 3 })),
        email: Yup.string().email(t('membersAdmin.form.emailInvalid')).required(t('common.required')),
        phone: Yup.string().required(t('common.required')),
      }),
    [t]
  )

  return (
    <>
      <PageHeader
        title={t('membersAdmin.title')}
        subtitle={t('membersAdmin.subtitle')}
        action={
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            <IconBase name="plus" size={16} /> {t('membersAdmin.new')}
          </button>
        }
      />

      <div className="mb-5">
        <FilterBar
          search={{ value: filters.query ?? '', onChange: (v) => setFilters({ query: v }), placeholder: t('membersAdmin.searchPlaceholder') }}
          selects={[
            {
              value: filters.status ?? '',
              onChange: (v) => setFilters({ status: v as MemberStatus | '' }),
              placeholder: t('membersAdmin.allStatuses'),
              options: MEMBER_STATUSES.map((s) => ({ value: s, label: t(`memberStatus.${s}`) })),
            },
            {
              value: filters.ministry ?? '',
              onChange: (v) => setFilters({ ministry: v as MinistryKey | '' }),
              placeholder: t('membersAdmin.allMinistries'),
              options: MINISTRY_KEYS.map((k) => ({ value: k, label: t(`ministries.${k}`) })),
            },
            {
              value: filters.cellGroupId != null ? String(filters.cellGroupId) : '',
              onChange: (v) => setFilters({ cellGroupId: v ? Number(v) : null }),
              placeholder: t('membersAdmin.allCells'),
              options: cells.map((c) => ({ value: String(c.id), label: c.name })),
            },
          ]}
          onReset={resetFilters}
        />
      </div>

      <MemberTable members={filtered} cellNameOf={cellNameOf} onSelect={onSelect} />

      {/* Member detail drawer */}
      <Drawer open={selected !== null} onClose={() => setSelected(null)} title={t('membersAdmin.detailTitle')}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar src={selected.photo} name={selected.name} size="xl" />
              <div>
                <p className="text-lg font-semibold text-heading">{selected.name}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <StatusPill status={selected.status} />
                  {selected.ministry && <MinistryBadge ministry={selected.ministry} />}
                </div>
              </div>
            </div>
            <dl className="space-y-3 text-sm">
              {[
                ['membersAdmin.fields.email', selected.email],
                ['membersAdmin.fields.phone', selected.phone],
                ['membersAdmin.fields.cell', cellNameOf(selected.cellGroupId)],
                ['membersAdmin.fields.baptized', selected.baptized ? t('common.yes') : t('common.no')],
                ['membersAdmin.fields.since', formatDate(selected.since, lang)],
                ['membersAdmin.fields.birthday', formatDate(selected.birthday, lang)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-themed pb-3">
                  <dt className="text-muted">{t(k)}</dt>
                  <dd className="font-medium text-heading">{v}</dd>
                </div>
              ))}
            </dl>
            {selected.baptized && (
              <Badge color="success" icon="check">{t('membersAdmin.fields.isBaptized')}</Badge>
            )}
          </div>
        )}
      </Drawer>

      {/* New member modal */}
      <ModalBase open={creating} onClose={() => setCreating(false)} title={t('membersAdmin.new')} size="lg">
        <Formik
          initialValues={{ name: '', email: '', phone: '', status: 'visitante' as MemberStatus, ministry: '', cellGroupId: '' }}
          validationSchema={schema}
          onSubmit={(values, { resetForm }) => {
            addMember({
              name: values.name,
              email: values.email,
              phone: values.phone,
              photo: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=70&auto=format`,
              status: values.status,
              ministry: (values.ministry || null) as MinistryKey | null,
              cellGroupId: values.cellGroupId ? Number(values.cellGroupId) : null,
              baptized: false,
              since: new Date().toISOString().slice(0, 10),
              birthday: new Date().toISOString().slice(0, 10),
            })
            notify(t('membersAdmin.created'))
            resetForm()
            setCreating(false)
          }}
        >
          <Form className="space-y-4">
            <TextField name="name" label={t('membersAdmin.form.name')} placeholder="Nome completo" />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="email" label={t('membersAdmin.form.email')} type="email" placeholder="email@email.com" />
              <TextField name="phone" label={t('membersAdmin.form.phone')} placeholder="(11) 90000-0000" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField name="status" label={t('membersAdmin.form.status')}>
                {MEMBER_STATUSES.map((s) => (
                  <option key={s} value={s}>{t(`memberStatus.${s}`)}</option>
                ))}
              </SelectField>
              <SelectField name="ministry" label={t('membersAdmin.form.ministry')}>
                <option value="">{t('membersAdmin.form.noMinistry')}</option>
                {MINISTRY_KEYS.map((k) => (
                  <option key={k} value={k}>{t(`ministries.${k}`)}</option>
                ))}
              </SelectField>
              <SelectField name="cellGroupId" label={t('membersAdmin.form.cell')}>
                <option value="">{t('membersAdmin.form.noCell')}</option>
                {cells.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </SelectField>
            </div>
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
