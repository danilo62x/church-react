import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useChurchStore } from '@/stores/church'
import { PERIOD_SERIES } from '@/data/mock'
import { computeMetrics, offeringsByType, upcomingEvents, birthdaysThisMonth } from '@/data/query'
import { OFFERING_META } from '@/data/types'
import { formatCurrency, formatCompact, formatDayMonth } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader'
import KpiCard from '@/components/church/KpiCard'
import ApexChart from '@/components/ui/ApexChart'
import EventRow from '@/components/church/EventRow'
import Avatar from '@/components/ui/Avatar'

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const lang = i18n.language
  const user = useAuthStore((s) => s.user)
  const members = useChurchStore((s) => s.members)
  const events = useChurchStore((s) => s.events)
  const offerings = useChurchStore((s) => s.offerings)
  const cells = useChurchStore((s) => s.cellGroups)

  const m = computeMetrics(members, events, offerings, cells)
  const offeringData = offeringsByType(offerings)
  const upcoming = upcomingEvents(events, 5)
  const birthdays = birthdaysThisMonth(members).slice(0, 6)

  const attendanceOptions: ApexOptions = {
    chart: { type: 'area' },
    xaxis: { categories: PERIOD_SERIES.categories },
    yaxis: { labels: { formatter: (v) => formatCompact(v, lang) } },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    colors: ['#465fff'],
  }

  const offeringOptions: ApexOptions = {
    labels: offeringData.map((o) => t(`offeringType.${o.type}`)),
    colors: offeringData.map((o) => OFFERING_META[o.type].color),
    legend: { position: 'bottom' },
    plotOptions: { pie: { donut: { size: '68%' } } },
    tooltip: { y: { formatter: (v) => formatCurrency(v, lang) } },
  }

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.welcome', { name: user?.name ?? '' })} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title={t('dashboard.kpis.activeMembers')} value={m.activeMembers} icon="users" accent="brand" trend="up" trendValue="3%" />
        <KpiCard title={t('dashboard.kpis.visitors')} value={m.visitorsThisMonth} icon="heart" accent="warning" trend="up" trendValue="5%" />
        <KpiCard title={t('dashboard.kpis.avgAttendance')} value={m.avgAttendance} icon="church" accent="info" trend="up" trendValue="2%" />
        <KpiCard title={t('dashboard.kpis.monthOfferings')} value={formatCurrency(m.monthOfferings, lang)} icon="hand-heart" accent="success" trend="up" trendValue="8%" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.attendanceTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="area" height={300} series={[{ name: t('dashboard.attendance'), data: PERIOD_SERIES.attendance }]} options={attendanceOptions} />
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.offeringsByTypeTitle')}</h3>
          <div className="mt-4">
            <ApexChart type="donut" height={300} series={offeringData.map((o) => o.amount)} options={offeringOptions} />
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-heading">{t('dashboard.upcomingEvents')}</h3>
            <Link to="/app/eventos" className="text-sm font-medium text-brand-600 hover:text-brand-700">{t('common.viewAll')}</Link>
          </div>
          <div className="mt-2 divide-y divide-themed">
            {upcoming.map((e) => (
              <EventRow key={e.id} event={e} />
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-heading">{t('dashboard.birthdays')}</h3>
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">{m.birthdays}</span>
          </div>
          <div className="mt-2 divide-y divide-themed">
            {birthdays.map((b) => (
              <div key={b.id} className="flex items-center gap-3 py-3">
                <Avatar src={b.photo} name={b.name} size="sm" />
                <p className="min-w-0 flex-1 truncate text-sm font-medium text-heading">{b.name}</p>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <span aria-hidden>🎂</span> {formatDayMonth(b.birthday, lang)}
                </span>
              </div>
            ))}
            {birthdays.length === 0 && <p className="py-6 text-center text-sm text-muted">{t('dashboard.noBirthdays')}</p>}
          </div>
        </div>
      </div>
    </>
  )
}
