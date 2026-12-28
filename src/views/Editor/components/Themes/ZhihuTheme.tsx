import type { ThemeProps } from './themeProps'
import CoverIcon from './CoverIcon'

const ZHIHU_BLUE = '#0084FF'

function ZhihuTheme({ config }: ThemeProps) {
  const { title, author, icon, font, bgColor, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''

  return (
    <div className="theme-zhihu relative flex h-full flex-col overflow-y-hidden bg-white">
      {/* the oversized question mark is 知乎's typographic cue, and it is not its logo */}
      <span
        className="absolute right-4 top-1 text-[120px] leading-none font-black opacity-[0.08] md:text-[190px]"
        style={{ color: ZHIHU_BLUE }}
      >
        ?
      </span>

      <div className="relative px-6 pt-5 md:px-12">
        <CoverIcon className="h-10 w-10 md:h-12 md:w-12" customIcon={customIcon} icon={icon} />
      </div>

      <div className="relative flex flex-1 flex-col justify-center px-6 md:px-12">
        <div className="mb-3 h-1 w-10 rounded-full" style={{ backgroundColor: ZHIHU_BLUE }} />
        <h1 className={`whitespace-pre-wrap text-2xl leading-snug text-[#1a1a1a] md:text-4xl ${font} ${fontBold}`}>
          {title}
        </h1>
      </div>

      <div className="relative flex items-center border-t border-[#ebebeb] px-6 py-4 md:px-12">
        <div className={`truncate text-sm text-[#666666] ${font}`} style={{ color: bgColor }}>{author}</div>
      </div>
    </div>
  )
}

export default ZhihuTheme
