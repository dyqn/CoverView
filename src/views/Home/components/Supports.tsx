import { useTranslation } from 'react-i18next'
import SvgIcon from '@/components/SvgIcon'

const platforms = [
  { name: 'wechat', label: '微信公众号' },
  { name: 'xiaohongshu', label: '小红书' },
  { name: 'douyin', label: '抖音' },
]

function Supports() {
  const { t } = useTranslation()

  return (
    <section className="bg-canvas">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:px-6 md:py-32">
        <h2 className="mx-auto max-w-[760px] text-center text-heading-md text-ink md:text-heading-lg">
          {t('home.supportsPlatforms')}
        </h2>

        <div className="mx-auto mt-12 grid max-w-[960px] gap-4 md:mt-16 md:grid-cols-3">
          {platforms.map(platform => (
            <div className="feature-card flex flex-col items-center gap-4 p-6" key={platform.name}>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-canvas text-[1.75rem] text-ink">
                <SvgIcon name={platform.name} />
              </span>
              <span className="text-label-sm text-ink">{platform.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Supports
