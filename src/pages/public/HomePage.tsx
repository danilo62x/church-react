import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useChurchStore } from '@/stores/church'
import { upcomingEvents } from '@/data/query'
import { MINISTRY_META } from '@/data/types'
import { formatDate, formatTime } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'
import Avatar from '@/components/ui/Avatar'
import EventCard from '@/components/church/EventCard'
import CellGroupCard from '@/components/church/CellGroupCard'
import { SERVICE_TIMES, TESTIMONIALS } from '@/data/mock'

export default function HomePage() {
  const { t, i18n } = useTranslation()
  usePageTitle()
  const lang = i18n.language
  const navigate = useNavigate()
  const events = useChurchStore((s) => s.events)
  const cells = useChurchStore((s) => s.cellGroups)
  const ministries = useChurchStore((s) => s.ministries)

  const upcoming = upcomingEvents(events, 3)
  const featuredCells = cells.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-success-50/40 dark:from-brand-500/10 dark:via-gray-dark dark:to-success-500/5" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/15">
              <IconBase name="cross" size={14} />
              {t('home.badge')}
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-heading sm:text-5xl">{t('home.heroTitle')}</h1>
            <p className="mt-5 text-lg text-muted">{t('home.heroSubtitle')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contato" className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600">
                <IconBase name="heart" size={18} strokeWidth={2.2} />
                {t('home.ctaVisit')}
              </Link>
              <Link to="/eventos" className="inline-flex h-12 items-center gap-2 rounded-lg border border-themed px-6 text-sm font-semibold text-body transition hover:bg-white dark:hover:bg-gray-800">
                {t('home.exploreEvents')}
                <IconBase name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1438032005730-c779502df39b?w=720&h=560&fit=crop&q=70&auto=format"
              alt=""
              className="w-full rounded-3xl object-cover shadow-theme-xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Service times */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-heading sm:text-3xl">{t('home.servicesTitle')}</h2>
          <p className="mt-2 text-muted">{t('home.servicesSubtitle')}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {SERVICE_TIMES.map((s, i) => (
            <div key={i} className="surface-card rounded-2xl border p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name="church" size={22} />
              </span>
              <p className="mt-4 text-sm font-medium text-muted">{t(`weekDays.${s.day}`)}</p>
              <p className="text-2xl font-bold text-heading">{s.time}</p>
              <p className="mt-1 text-sm text-muted">{s.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="bg-gray-50/60 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-heading sm:text-3xl">{t('home.eventsTitle')}</h2>
              <p className="mt-2 text-muted">{t('home.eventsSubtitle')}</p>
            </div>
            <Link to="/eventos" className="hidden text-sm font-medium text-brand-600 hover:text-brand-700 sm:block">
              {t('common.viewAll')}
            </Link>
          </div>
          <div className="mt-8 grid gap-5">
            {upcoming.map((e) => (
              <EventCard key={e.id} event={e} onClick={() => navigate('/eventos')} />
            ))}
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('home.ministriesTitle')}</h2>
        <p className="mt-2 text-center text-muted">{t('home.ministriesSubtitle')}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m) => {
            const meta = MINISTRY_META[m.key]
            return (
              <div key={m.id} className="surface-card rounded-2xl border p-6">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: meta.color }}
                >
                  <IconBase name={meta.icon} size={22} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-heading">{t(`ministries.${m.key}`)}</h3>
                <p className="mt-1 text-sm text-muted">{m.description}</p>
                <p className="mt-3 text-xs text-muted">{t('home.ledBy', { name: m.leader })}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Cells */}
      <section className="bg-gray-50/60 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-heading sm:text-3xl">{t('home.cellsTitle')}</h2>
              <p className="mt-2 text-muted">{t('home.cellsSubtitle')}</p>
            </div>
            <Link to="/celulas" className="hidden text-sm font-medium text-brand-600 hover:text-brand-700 sm:block">
              {t('common.viewAll')}
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCells.map((c) => (
              <CellGroupCard key={c.id} cell={c} onClick={() => navigate('/celulas')} />
            ))}
          </div>
        </div>
      </section>

      {/* Word / highlight */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <IconBase name="quote" size={36} className="mx-auto text-brand-200 dark:text-brand-500/40" />
        <blockquote className="mt-5 text-2xl font-semibold leading-relaxed text-heading">{t('home.verse')}</blockquote>
        <p className="mt-4 text-sm font-medium text-brand-600">{t('home.verseRef')}</p>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50/60 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('home.testimonialsTitle')}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((tm) => (
              <figure key={tm.id} className="surface-card rounded-2xl border p-6">
                <IconBase name="quote" size={28} className="text-brand-200 dark:text-brand-500/40" />
                <blockquote className="mt-3 text-sm text-body">{t(tm.quoteKey)}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar src={tm.avatar} name={tm.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-heading">{tm.name}</p>
                    <p className="text-xs text-muted">
                      {tm.roleKey === 'visitante' ? t('memberStatus.visitante') : t(`ministries.${tm.roleKey}`)}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-brand-500 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('home.ctaTitle')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">{t('home.ctaSubtitle')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contato" className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">
              <IconBase name="heart" size={18} strokeWidth={2.2} />
              {t('home.ctaVisit')}
            </Link>
            <Link to="/registro" className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/40 px-7 text-sm font-semibold text-white transition hover:bg-white/10">
              {t('home.ctaMember')}
            </Link>
          </div>
          {upcoming[0] && (
            <p className="mt-6 text-xs text-white/60">
              {t('home.nextEvent', { event: upcoming[0].title, date: `${formatDate(upcoming[0].date, lang)} · ${formatTime(upcoming[0].date, lang)}` })}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
