import type { ThemeProps } from './themeProps'
import { useTranslation } from 'react-i18next'
import { useScreenshot } from '@/hooks/useScreenshot'
import CoverIcon from './CoverIcon'

function DouyinTheme({ config }: ThemeProps) {
  const { t } = useTranslation()
  const { title, author, icon, font, bgColor, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''
  const { image, setImage } = useScreenshot()
  const isMac = window.navigator.userAgent.toUpperCase().includes('MAC')

  return (
    <div className="theme-douyin relative flex h-full flex-col overflow-y-hidden bg-[#161823]">
      {image
        ? (
            <img alt="preview" className="absolute inset-0 h-full w-full object-cover" src={image} />
          )
        : (
            <div className="download-ignore absolute inset-0 flex flex-col items-center justify-center gap-2 px-6">
              <input
                className="w-full cursor-pointer rounded-xl border border-white/25 bg-white/10 p-2 text-sm text-white"
                type="file"
                onChange={e => e.target.files && setImage(URL.createObjectURL(e.target.files[0]))}
              />
              <span className="text-center text-xs text-white/60">
                {t('editor.uploadScreenshot', { symbol: isMac ? '⌘' : 'Ctrl' })}
              </span>
            </div>
          )}

      {/* the caption only stays readable over a screenshot because of this scrim */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5"
        style={{ backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0))' }}
      />

      <div className="relative px-5 pt-4">
        <CoverIcon className="h-10 w-10" customIcon={customIcon} icon={icon} />
      </div>

      <div className="relative mt-auto px-5 pb-5">
        <h1
          className={`whitespace-pre-wrap text-xl leading-snug text-white md:text-3xl ${font} ${fontBold}`}
          style={{ textShadow: '2px 0 rgba(254, 44, 85, 0.8), -2px 0 rgba(37, 244, 238, 0.8)' }}
        >
          {title}
        </h1>

        <div className="mt-3 h-1 w-12 rounded-full" style={{ backgroundColor: bgColor }} />

        <div className={`mt-4 truncate text-sm text-white/85 ${font}`}>{author}</div>
      </div>
    </div>
  )
}

export default DouyinTheme
