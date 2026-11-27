import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useChurchStore } from '@/stores/church'
import PageHeader from '@/components/app/PageHeader'
import Tabs from '@/components/ui/Tabs'
import SwitchToggle from '@/components/ui/SwitchToggle'
import Avatar from '@/components/ui/Avatar'
import MinistryBadge from '@/components/church/MinistryBadge'

const inputClass = 'focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3.5 text-sm text-body'

function Field({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-heading">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </div>
  )
}

export default function SettingsPage() {
  const { t } = useTranslation()
  usePageTitle(t('appNav.settings'))
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const darkMode = useUiStore((s) => s.darkMode)
  const setDarkMode = useUiStore((s) => s.setDarkMode)
  const notify = useUiStore((s) => s.notifySuccess)
  const ministries = useChurchStore((s) => s.ministries)

  const [tab, setTab] = useState(0)
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [church, setChurch] = useState(user?.church ?? 'Igreja Vida Plena')
  const [cnpj, setCnpj] = useState('12.345.678/0001-90')
  const [address, setAddress] = useState('Rua das Flores, 120 — São Paulo, SP')
  const [notifVisitor, setNotifVisitor] = useState(true)
  const [notifBirthday, setNotifBirthday] = useState(true)
  const [notifOffering, setNotifOffering] = useState(false)
  const [notifReport, setNotifReport] = useState(true)

  function saveProfile() {
    updateProfile({ name, email })
    notify(t('settings.saved'))
  }

  const ProfileTab = (
    <div className="max-w-xl space-y-5">
      <div className="flex items-center gap-4">
        <Avatar name={name} size="xl" />
        <button type="button" className="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
          {t('settings.changePhoto')}
        </button>
      </div>
      <Field label={t('settings.name')} value={name} onChange={setName} />
      <Field label={t('settings.email')} value={email} onChange={setEmail} type="email" />
      <div className="flex items-center justify-between rounded-lg border border-themed p-4">
        <div>
          <p className="text-sm font-medium text-heading">{t('settings.darkMode')}</p>
          <p className="text-xs text-muted">{t('settings.darkModeDesc')}</p>
        </div>
        <SwitchToggle checked={darkMode} onChange={setDarkMode} />
      </div>
      <button type="button" onClick={saveProfile} className="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
        {t('common.save')}
      </button>
    </div>
  )

  const ChurchTab = (
    <div className="max-w-xl space-y-5">
      <Field label={t('settings.churchName')} value={church} onChange={setChurch} />
      <Field label={t('settings.cnpj')} value={cnpj} onChange={setCnpj} />
      <Field label={t('settings.address')} value={address} onChange={setAddress} />
      <button type="button" onClick={() => notify(t('settings.saved'))} className="h-10 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
        {t('common.save')}
      </button>
    </div>
  )

  const MinistriesTab = (
    <div className="space-y-3">
      {ministries.map((m) => (
        <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-themed p-4">
          <div className="flex items-center gap-3">
            <MinistryBadge ministry={m.key} />
            <div>
              <p className="text-sm font-medium text-heading">{t('settings.ledByLabel', { name: m.leader })}</p>
              <p className="text-xs text-muted">{m.description}</p>
            </div>
          </div>
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {t('settings.membersCount', { count: m.members })}
          </span>
        </div>
      ))}
    </div>
  )

  const NotificationsTab = (
    <div className="max-w-xl space-y-3">
      {[
        { label: t('settings.notif.visitor'), checked: notifVisitor, onChange: setNotifVisitor },
        { label: t('settings.notif.birthday'), checked: notifBirthday, onChange: setNotifBirthday },
        { label: t('settings.notif.offering'), checked: notifOffering, onChange: setNotifOffering },
        { label: t('settings.notif.report'), checked: notifReport, onChange: setNotifReport },
      ].map((n) => (
        <div key={n.label} className="flex items-center justify-between rounded-lg border border-themed p-4">
          <p className="text-sm font-medium text-heading">{n.label}</p>
          <SwitchToggle checked={n.checked} onChange={n.onChange} />
        </div>
      ))}
    </div>
  )

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <div className="surface-card rounded-2xl border p-6">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { label: t('settings.tabs.profile'), icon: 'user', content: ProfileTab },
            { label: t('settings.tabs.church'), icon: 'church', content: ChurchTab },
            { label: t('settings.tabs.ministries'), icon: 'users', content: MinistriesTab },
            { label: t('settings.tabs.notifications'), icon: 'bell', content: NotificationsTab },
          ]}
        />
      </div>
    </>
  )
}
