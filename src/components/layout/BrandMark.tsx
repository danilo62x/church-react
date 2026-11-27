import IconBase from '@/components/ui/IconBase'

interface Props {
  size?: number
  iconSize?: number
}

/** The church logo glyph (brand cross). */
export default function BrandMark({ size = 36, iconSize = 18 }: Props) {
  return (
    <span
      className="flex items-center justify-center rounded-xl bg-brand-500 text-white shadow-theme-sm"
      style={{ width: size, height: size }}
    >
      <IconBase name="church" size={iconSize} strokeWidth={2} />
    </span>
  )
}
