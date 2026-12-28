import type { ThemeProps } from './themeProps'
import CoverIcon from './CoverIcon'

const WECHAT_GREEN = '#07C160'

function WechatTheme({ config }: ThemeProps) {
  const { title, author, icon, font, bgColor, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''

  return (
    <div className="theme-wechat flex h-full flex-col overflow-y-hidden bg-white">
      <div className="relative flex flex-1 flex-col justify-center px-6 md:px-12">
        {/* keeps the colour picker useful on an otherwise white cover */}
        <div
          className="absolute right-2 top-2 h-24 w-24 rounded-full opacity-15 md:h-40 md:w-40"
          style={{ backgroundColor: bgColor }}
        />

        <div className="relative">
          <CoverIcon className="mb-4 h-12 w-12 md:mb-6" customIcon={customIcon} icon={icon} />

          <h1
            className={`whitespace-pre-wrap text-2xl leading-tight text-[#171717] md:text-4xl ${font} ${fontBold}`}
          >
            {title}
          </h1>

          <div className="mt-4 h-1.5 w-14 rounded-full md:mt-6 md:w-20" style={{ backgroundColor: WECHAT_GREEN }} />
        </div>
      </div>

      <div className="flex items-center border-t border-[#ebebeb] px-6 py-4 md:px-12">
        <span className={`truncate text-sm text-[#666666] ${font}`}>{author}</span>
      </div>
    </div>
  )
}

export default WechatTheme
