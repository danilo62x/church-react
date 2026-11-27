import { useTranslation } from 'react-i18next'
import type { Member } from '@/data/types'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'
import StatusPill from './StatusPill'
import MinistryBadge from './MinistryBadge'

interface Props {
  member: Member
  onClick?: () => void
}

/** Member summary card with avatar, status and ministry. */
export default function MemberCard({ member, onClick }: Props) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={onClick}
      className="surface-card flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition hover:shadow-theme-md"
    >
      <Avatar src={member.photo} name={member.name} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-heading">{member.name}</p>
        <p className="truncate text-sm text-muted">{member.email}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <StatusPill status={member.status} />
          {member.ministry && <MinistryBadge ministry={member.ministry} />}
        </div>
      </div>
      <span className="shrink-0 text-muted">
        <IconBase name="chevron-right" size={18} aria-label={t('common.view')} />
      </span>
    </button>
  )
}
