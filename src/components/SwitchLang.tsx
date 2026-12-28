import { useTranslation } from 'react-i18next'
import SvgIcon from '@/components/SvgIcon'
import { languages } from '@/i18n'

function SwitchLang() {
  const { i18n, t } = useTranslation()
  const currentIndex = Math.max(languages.findIndex(language => language.code === i18n.resolvedLanguage), 0)
  const target = languages[(currentIndex + 1) % languages.length]

  return (
    <button
      type="button"
      aria-label={t('common.language')}
      title={target.name}
      className="button-sm shrink-0 border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
      onClick={() => i18n.changeLanguage(target.code)}
    >
      <SvgIcon name="globe" className="text-lg" />
    </button>
  )
}

export default SwitchLang
