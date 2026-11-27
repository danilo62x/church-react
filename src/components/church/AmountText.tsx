import { useTranslation } from 'react-i18next'
import { formatCurrency } from '@/lib/format'

interface Props {
  value: number
  className?: string
}

/** Locale-aware currency value for offerings / totals. */
export default function AmountText({ value, className }: Props) {
  const { i18n } = useTranslation()
  return <span className={className ?? 'font-semibold text-heading'}>{formatCurrency(value, i18n.language)}</span>
}
