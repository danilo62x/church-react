import { useTranslation } from 'react-i18next'
import { MINISTRY_META, type MinistryKey } from '@/data/types'
import IconBase from '@/components/ui/IconBase'

interface Props {
  ministry: MinistryKey
}

/** Colored ministry tag with its icon. */
export default function MinistryBadge({ ministry }: Props) {
  const { t } = useTranslation()
  const meta = MINISTRY_META[ministry]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ backgroundColor: `${meta.color}1a`, color: meta.color }}
    >
      <IconBase name={meta.icon} size={12} strokeWidth={2.2} />
      {t(`ministries.${ministry}`)}
    </span>
  )
}
