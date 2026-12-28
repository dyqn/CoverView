import type { ThemeProps } from './themeProps'
import CoverIcon from './CoverIcon'

const BILI_PINK = '#FB7299'
const BILI_BLUE = '#00AEEC'

function BilibiliTheme({ config }: ThemeProps) {
  const { title, author, icon, font, bgColor, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''

  return (
    <div className="theme-bilibili flex h-full flex-col overflow-y-hidden bg-white">
      <div className="flex flex-col gap-2 px-6 pt-5 md:px-10">
        <div className="flex gap-2">
          <span className="h-2.5 w-20 rounded-full opacity-30" style={{ backgroundColor: BILI_BLUE }} />
          <span className="h-2.5 w-12 rounded-full opacity-30" style={{ backgroundColor: BILI_PINK }} />
        </div>
        <div className="flex justify-end gap-2">
          <span className="h-2.5 w-14 rounded-full opacity-25" style={{ backgroundColor: bgColor }} />
          <span className="h-2.5 w-24 rounded-full opacity-25" style={{ backgroundColor: BILI_BLUE }} />
        </div>
        <div className="flex gap-2">
          <span className="h-2.5 w-28 rounded-full opacity-20" style={{ backgroundColor: BILI_PINK }} />
          <span className="h-2.5 w-10 rounded-full opacity-20" style={{ backgroundColor: BILI_BLUE }} />
        </div>
      </div>

      <div className="flex flex-1 items-end px-6 md:px-10">
        <h1 className={`whitespace-pre-wrap text-2xl leading-tight text-[#18191c] md:text-4xl ${font} ${fontBold}`}>
          {title}
        </h1>
      </div>

      {/* the grey band is what keeps the white icon disc readable on a white cover */}
      <div className="mt-5 flex items-center justify-between gap-4 bg-[#f6f7f8] px-6 py-4 md:px-10">
        <div className="min-w-0">
          <div className={`truncate text-sm text-[#9499a0] ${font}`}>{author}</div>
          <div className="mt-2 h-1 w-28 overflow-hidden rounded-full bg-[#e8e8eb]">
            <div className="h-full w-1/3 rounded-full" style={{ backgroundColor: BILI_PINK }} />
          </div>
        </div>

        <CoverIcon className="h-10 w-10 md:h-12 md:w-12" customIcon={customIcon} icon={icon} />
      </div>
    </div>
  )
}

export default BilibiliTheme
