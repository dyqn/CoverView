/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { useTranslation } from 'react-i18next'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import SvgIcon from '@/components/SvgIcon'

interface FaqItem {
  a: string
  q: string
}

function Faq() {
  const { t } = useTranslation()
  const questions = t('faq.questions', { returnObjects: true }) as FaqItem[]

  return (
    <>
      <Header />

      <main className="grow bg-canvas">
        <div className="mx-auto w-full max-w-[1200px] px-6 pb-20 pt-14 md:px-6 md:pb-32 md:pt-20">
          <h1 className="text-center text-heading-lg text-ink">
            {t('faq.title')}
          </h1>

          {/* white hairline tiles on the canvas sheet, stacked on the 4px rhythm */}
          <div className="mx-auto mt-12 flex max-w-[820px] flex-col gap-3 md:mt-16">
            {questions.map(item => (
              <Disclosure key={item.q} as="div" className="feature-card">
                {({ open }) => (
                  <>
                    <DisclosureButton className="flex w-full items-center justify-between gap-4 p-6 text-left text-body-lg font-medium text-ink">
                      {item.q}
                      <SvgIcon
                        className={`shrink-0 text-lg text-mute transition-transform duration-300 ${open ? 'rotate-90' : ''}`}
                        name="angle-right"
                      />
                    </DisclosureButton>
                    <DisclosurePanel>
                      <p className="px-6 pb-6 text-body-lg text-body" dangerouslySetInnerHTML={{ __html: item.a }} />
                    </DisclosurePanel>
                  </>
                )}
              </Disclosure>
            ))}

            <Disclosure as="div" className="feature-card">
              {({ open }) => (
                <>
                  <DisclosureButton className="flex w-full items-center justify-between gap-4 p-6 text-left text-body-lg font-medium text-ink">
                    {t('faq.tips.title')}
                    <SvgIcon
                      className={`shrink-0 text-lg text-mute transition-transform duration-300 ${open ? 'rotate-90' : ''}`}
                      name="angle-right"
                    />
                  </DisclosureButton>
                  <DisclosurePanel>
                    <p className="px-6 pb-6 text-body-lg text-body">{t('faq.tips.content')}</p>
                  </DisclosurePanel>
                </>
              )}
            </Disclosure>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Faq
