/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { scrollToTop } from '@/common/utils'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-hairline bg-canvas text-body">
      {/* cta-band: same ink display type as the hero, back on the canvas sheet */}
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20 text-center md:px-6 md:py-24">
        <h2 className="text-heading-lg text-ink md:text-display-xl">{t('home.summary.title')}</h2>
        <p className="mx-auto mt-4 max-w-[640px] text-body-lg text-body">{t('home.summary.content')}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            className="button-pill bg-primary text-on-primary hover:bg-ink-deep"
            to="/editor"
          >
            {t('home.tryItNow')}
          </Link>
          <Link
            className="button-pill border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
            to="/faq"
            onClick={scrollToTop}
          >
            {t('common.howToUse')}
          </Link>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col-reverse items-center gap-6 px-6 py-8 md:flex-row md:px-6">
          <div className="text-body-md text-body md:flex-1 md:text-left">
            <span dangerouslySetInnerHTML={{ __html: t('home.footer.copyright') }} />
          </div>

          <div className="flex items-center gap-6">
            <Link
              className="text-body-md text-body transition-colors duration-150 hover:text-ink"
              to="/faq"
              onClick={scrollToTop}
            >
              {t('common.howToUse')}
            </Link>
            <a
              className="text-body-md text-body transition-colors duration-150 hover:text-ink"
              href="https://dsxdh.com"
              rel="noreferrer"
              target="_blank"
            >
              大师兄导航
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
