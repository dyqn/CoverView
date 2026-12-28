/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import cover1 from '@/assets/images/cover1.webp'
import cover2 from '@/assets/images/cover2.webp'
import cover3 from '@/assets/images/cover3.webp'
import cover4 from '@/assets/images/cover4.webp'
import step1 from '@/assets/images/step1.png'
import step2 from '@/assets/images/step2.png'

function StepCard({ index, title, subtitle, children }: { index: number, title: string, subtitle?: string, children: ReactNode }) {
  return (
    <div className="flex flex-col feature-card p-6">
      <div className="flex items-center justify-center">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-control bg-hairline-soft font-code text-body-sm text-ink">
          {index}
        </span>
      </div>
      <p className="mt-4 text-center text-heading-md text-ink">{title}</p>
      {subtitle && <p className="mt-2 text-center text-body-md text-mute">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </div>
  )
}

function Usage() {
  const { t } = useTranslation()

  return (
    /* white hairline tiles on the near-white sheet — no tinted band, no heavy shadow */
    <section className="bg-canvas">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:px-6 md:py-32">
        <h2
          className="mx-auto max-w-[760px] text-center text-heading-md text-ink md:text-heading-lg"
          dangerouslySetInnerHTML={{ __html: t('home.step.title') }}
        />

        <div className="mt-12 grid items-start gap-4 md:mt-16 md:grid-cols-3">
          <StepCard index={1} title={t('home.step.1')}>
            <img alt="preview" className="w-full rounded-card" src={step1} />
          </StepCard>

          <StepCard index={2} title={t('home.step.2')}>
            <img alt="preview" className="w-full rounded-card" src={step2} />
          </StepCard>

          <StepCard index={3} subtitle={t('home.step.3.1')} title={t('home.step.3.0')}>
            <div className="grid grid-cols-2 gap-2">
              {[cover1, cover2, cover3, cover4].map((src, i) => (
                <img alt={`preview-${i + 1}`} className="aspect-[16/9] w-full rounded-card object-cover" key={src} src={src} />
              ))}
            </div>
          </StepCard>
        </div>
      </div>
    </section>
  )
}

export default Usage
