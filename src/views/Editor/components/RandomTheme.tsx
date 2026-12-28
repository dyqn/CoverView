import type { ColorTheme } from '@/types'
import { useTranslation } from 'react-i18next'
import SvgIcon from '@/components/SvgIcon'
import { getRandomTheme } from '@/services/themes'

export interface RandomThemeProps {
  className?: string
  onThemeChange?: (theme: ColorTheme, Pattern: string) => void
}

function RandomTheme({ className, onThemeChange }: RandomThemeProps) {
  const { t } = useTranslation()

  const changeTheme = () => {
    const { theme, pattern } = getRandomTheme()
    onThemeChange?.(theme, pattern)
  }

  return (
    <div className={className}>
      <button
        type="button"
        aria-label={t('editor.randomTheme')}
        title={t('editor.randomTheme')}
        className="shuffle-btn button-sm border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
        onClick={changeTheme}
      >
        <SvgIcon name="random" className="text-lg" />
      </button>
    </div>
  )
}

export default RandomTheme
