import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'
import Avatar from '@/components/ui/Avatar'

const VALUES = [
  { icon: 'cross', key: 'faith' },
  { icon: 'hand-heart', key: 'love' },
  { icon: 'users', key: 'community' },
  { icon: 'book-open', key: 'word' },
]

// Curated Unsplash people IDs para a equipe pastoral (verificados).
const _P = ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80']
const _av = (i: number) => `https://images.unsplash.com/photo-${_P[i]}?w=160&h=160&fit=crop&q=70&auto=format`
const TEAM = [
  { name: 'Pr. Daniel Moraes', roleKey: 'seniorPastor', seed: 'p1', avatar: _av(0) },
  { name: 'Pra. Sofia Moraes', roleKey: 'pastor', seed: 'p2', avatar: _av(1) },
  { name: 'Marta Andrade', roleKey: 'secretary', seed: 'p3', avatar: _av(2) },
  { name: 'Bruno Teixeira', roleKey: 'worship', seed: 'p4', avatar: _av(3) },
]

export default function AboutPage() {
  const { t } = useTranslation()
  usePageTitle(t('about.title'))

  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-heading sm:text-4xl">{t('about.title')}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{t('about.lead')}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="surface-card rounded-2xl border p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
              <IconBase name="target" size={22} />
            </span>
            <h2 className="mt-5 text-xl font-bold text-heading">{t('about.missionTitle')}</h2>
            <p className="mt-2 text-muted">{t('about.missionText')}</p>
          </div>
          <div className="surface-card rounded-2xl border p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-50 text-success-600 dark:bg-success-500/15">
              <IconBase name="eye" size={22} />
            </span>
            <h2 className="mt-5 text-xl font-bold text-heading">{t('about.visionTitle')}</h2>
            <p className="mt-2 text-muted">{t('about.visionText')}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('about.valuesTitle')}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.key} className="surface-card rounded-2xl border p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase name={v.icon} size={22} />
              </span>
              <h3 className="mt-4 font-semibold text-heading">{t(`about.values.${v.key}.title`)}</h3>
              <p className="mt-1 text-sm text-muted">{t(`about.values.${v.key}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50/60 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">{t('about.teamTitle')}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((p) => (
              <div key={p.name} className="surface-card flex flex-col items-center rounded-2xl border p-6 text-center">
                <Avatar src={p.avatar} name={p.name} size="xl" />
                <p className="mt-4 font-semibold text-heading">{p.name}</p>
                <p className="text-sm text-muted">{t(`about.roles.${p.roleKey}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-brand-500 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">{t('about.ctaTitle')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">{t('about.ctaText')}</p>
          <Link to="/contato" className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">
            <IconBase name="heart" size={18} strokeWidth={2.2} />
            {t('common.visitUs')}
          </Link>
        </div>
      </section>
    </div>
  )
}
