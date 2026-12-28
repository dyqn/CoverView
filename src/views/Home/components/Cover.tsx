import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import cover1 from '@/assets/images/cover1.webp'
import cover2 from '@/assets/images/cover2.webp'
import cover3 from '@/assets/images/cover3.webp'

const showcase = [
  { src: cover2, alt: 'cover1' },
  { src: cover1, alt: 'cover2' },
  { src: cover3, alt: 'cover3' },
]

function CoverSection() {
  const { t } = useTranslation()

  return (
    <section className="hero-band">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-14 pt-20 text-center md:px-6 md:pb-20 md:pt-32">
        <h1 className="mx-auto max-w-[760px] text-heading-lg text-ink md:text-display-xl">
          {t('home.description')}
        </h1>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            className="button-pill bg-primary text-on-primary hover:bg-ink-deep"
            to="/editor"
          >
            {t('home.goEditor')}
          </Link>
          <Link
            className="button-pill border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
            to="/faq"
          >
            {t('common.howToUse')}
          </Link>
        </div>
      </div>

      {/* the covers are the only colour here, so the frames stay white + hairline */}
      <div className="mx-auto grid w-full max-w-[1200px] gap-4 px-6 pb-20 md:grid-cols-3 md:px-6 md:pb-32">
        {showcase.map(item => (
          <div className="feature-card overflow-hidden" key={item.alt}>
            <img alt={item.alt} className="aspect-[16/9] w-full object-cover" src={item.src} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default CoverSection
