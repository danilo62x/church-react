import { useTranslation } from 'react-i18next'
import Badge from '@/components/ui/Badge'
import type { MemberStatus } from '@/data/types'

const COLOR: Record<MemberStatus, 'brand' | 'success' | 'warning'> = {
  membro: 'brand',
  congregado: 'success',
  visitante: 'warning',
}

interface Props {
  status: MemberStatus
}

export default function StatusPill({ status }: Props) {
  const { t } = useTranslation()
  return (
    <Badge color={COLOR[status]} dot>
      {t(`memberStatus.${status}`)}
    </Badge>
  )
}
