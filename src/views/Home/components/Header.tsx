import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import logo from '@/assets/images/logo.svg'
import SwitchLang from '@/components/SwitchLang'

function Header() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      {/* nav-bar: canvas + hairline, nav CTA is a 6px square (app chrome, not a marketing pill) */}
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center px-4 md:px-6">
        <div className="flex items-center gap-2">
          <img alt="logo" className="h-[26px] w-[26px]" src={logo} />
          <span className="text-[16px]/[20px] font-medium tracking-[-0.28px] text-ink">CoverView</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link
            className="button-sm bg-primary text-on-primary hover:bg-ink-deep"
            to="/editor"
          >
            {t('home.goEditor')}
          </Link>
          <SwitchLang />
        </div>
      </div>
    </header>
  )
}

export default Header
