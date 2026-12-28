/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { useTranslation } from 'react-i18next'

const reasons = [
  {
    key: 'home.reason1',
    icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z',
  },
  {
    key: 'home.reason2',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  },
]

function Importance() {
  const { t } = useTranslation()

  return (
    <section className="bg-canvas">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:px-6 md:py-32">
        <h2 className="mx-auto max-w-[760px] text-center text-heading-md text-ink md:text-heading-lg">
          {t('home.whyCoverImages')}
        </h2>

        <div className="mx-auto mt-12 grid max-w-[960px] gap-4 md:mt-16 md:grid-cols-2">
          {reasons.map(reason => (
            <div className="feature-card p-6" key={reason.key}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline bg-elevated text-ink">
                <svg
                  aria-hidden
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    d={reason.icon}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="mt-6 text-body-lg text-body" dangerouslySetInnerHTML={{ __html: t(reason.key) }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Importance
