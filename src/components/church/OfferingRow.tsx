import { useTranslation } from 'react-i18next'
import { OFFERING_META, type Offering } from '@/data/types'
import { formatDate } from '@/lib/format'
import Avatar from '@/components/ui/Avatar'
import AmountText from './AmountText'

interface Props {
  offering: Offering
}

/** Compact offering list row (dashboard + finance summary). */
export default function OfferingRow({ offering }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const color = OFFERING_META[offering.type].color
  return (
    <div className="flex items-center gap-3 py-3">
      <Avatar name={offering.memberName} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-heading">{offering.memberName}</p>
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          {t(`offeringType.${offering.type}`)} · {t(`payment.${offering.method}`)}
        </p>
      </div>
      <div className="flex flex-col items-end gap-0.5">
        <AmountText value={offering.amount} className="text-sm font-semibold text-heading" />
        <span className="text-[11px] text-muted">{formatDate(offering.date, lang)}</span>
      </div>
    </div>
  )
}
