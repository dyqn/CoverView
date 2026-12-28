import type { ThemeProps } from './themeProps'
import { useTranslation } from 'react-i18next'
import SvgIcon from '@/components/SvgIcon'
import { useScreenshot } from '@/hooks/useScreenshot'
import CoverIcon from './CoverIcon'

const XHS_RED = '#FF2442'

function XiaohongshuTheme({ config }: ThemeProps) {
  const { t } = useTranslation()
  const { title, author, icon, font, bgColor, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''
  const { image, setImage } = useScreenshot()
  const isMac = window.navigator.userAgent.toUpperCase().includes('MAC')

  return (
    <div className="theme-xhs flex h-full flex-col overflow-y-hidden bg-white p-4 md:p-6">
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl">
        <div className="absolute inset-0" style={{ backgroundColor: bgColor, opacity: 0.14 }} />

        {image
          ? (
              <div className="group relative h-full w-full">
                <img alt="preview" className="h-full w-full object-cover" src={image} />
                <button
                  type="button"
                  className="download-ignore absolute right-2 top-2 z-10 hidden cursor-pointer rounded-full bg-white p-2 text-[#333333] group-hover:inline-block"
                  onClick={() => setImage('')}
                >
                  <SvgIcon name="close" />
                </button>
              </div>
            )
          : (
              <div className="download-ignore relative flex h-full w-full flex-col items-center justify-center gap-2 px-4">
                <input
                  className="w-full cursor-pointer rounded-xl border border-[#ffd6da] bg-white p-2 text-sm"
                  type="file"
                  onChange={e => e.target.files && setImage(URL.createObjectURL(e.target.files[0]))}
                />
                <span className="text-center text-xs text-[#999999]">
                  {t('editor.uploadScreenshot', { symbol: isMac ? '⌘' : 'Ctrl' })}
                </span>
              </div>
            )}

        <CoverIcon className="absolute left-3 top-3 h-9 w-9" customIcon={customIcon} icon={icon} />
      </div>

      <h1 className={`mt-4 whitespace-pre-wrap text-lg leading-snug text-[#333333] md:text-2xl ${font} ${fontBold}`}>
        {title}
      </h1>

      <div className="mt-2 h-1 w-10 rounded-full" style={{ backgroundColor: XHS_RED }} />

      <div className={`truncate pt-3 text-xs text-[#666666] ${font}`}>{author}</div>
    </div>
  )
}

export default XiaohongshuTheme
