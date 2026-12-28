import { useTranslation } from 'react-i18next'

interface WallItem {
  name: string
  text: string
}

function WallOfLove() {
  const { t } = useTranslation()
  const tweetText = encodeURIComponent(t('home.tweetText'))
  const items = t('home.wall.items', { returnObjects: true }) as WallItem[]

  return (
    <section className="bg-canvas">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:px-6 md:py-32">
        <div className="flex flex-col items-center gap-6 text-center">
          <a
            className="button-pill border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
            href={`https://x.com/intent/tweet?text=${tweetText}`}
            rel="noreferrer"
            target="_blank"
          >
            {t('home.shareOnX')}
          </a>
        </div>

        {/* the quotes live in i18n because the senja embed never loaded here */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(item => (
            <figure className="feature-card flex flex-col gap-4 p-6" key={item.name}>
              <blockquote className="text-body-lg text-body">{item.text}</blockquote>
              <figcaption className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-hairline-soft font-code text-body-sm text-ink">
                  {item.name.slice(0, 1)}
                </span>
                <span className="text-label-sm text-ink">{item.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WallOfLove
