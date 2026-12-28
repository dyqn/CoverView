import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import logo from '@/assets/images/logo.svg'
import { scrollToTop } from '@/common/utils'
import SwitchLang from './SwitchLang'

function Header() {
  const { t } = useTranslation()
  const tweetText = encodeURIComponent(t('home.tweetText'))

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      {/* nav-bar: canvas sheet + one hairline, ink wordmark, grey ghost links */}
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center px-4 md:px-6">
        <Link className="flex items-center gap-2" to="/" onClick={scrollToTop}>
          <img alt="logo" className="h-[26px] w-[26px]" src={logo} />
          <span className="text-[16px]/[20px] font-medium tracking-[-0.28px] text-ink">CoverView</span>
        </Link>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <a
            className="nav-link hidden hover:text-ink lg:inline-block"
            href={`https://x.com/intent/tweet?text=${tweetText}`}
            rel="noreferrer"
            target="_blank"
          >
            {t('home.shareOnX')}
          </a>
          <SwitchLang />
        </div>
      </div>
    </header>
  )
}

export default Header
