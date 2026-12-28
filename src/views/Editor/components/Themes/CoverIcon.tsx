import type { ThemeIcon } from '@/types'
import { getIconSrc } from '@/common'

export interface CoverIconProps {
  icon: ThemeIcon
  customIcon: string
  /** classes of the white disc */
  className?: string
  /** classes of the logo inside the disc */
  innerClassName?: string
}

function CoverIcon({
  icon,
  customIcon,
  className = 'h-9 w-9',
  innerClassName = 'h-2/3 w-2/3',
}: CoverIconProps) {
  const src = icon.value === 'custom' ? customIcon : getIconSrc(icon)

  return (
    <span className={`${className} flex shrink-0 items-center justify-center rounded-full bg-white`}>
      {src !== '' && (
        <img
          alt={`${icon.label} Icon`}
          className={`${innerClassName} object-contain`}
          data-icon={icon.value}
          src={src}
        />
      )}
    </span>
  )
}

export default CoverIcon
