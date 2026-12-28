import type { ThemeConfig, ThemeType } from '@/types'
import BackgroundTheme from './Themes/BackgroundTheme'
import BasicTheme from './Themes/BasicTheme'
import BilibiliTheme from './Themes/BilibiliTheme'
import DouyinTheme from './Themes/DouyinTheme'
import MobileMockupTheme from './Themes/MobileMockupTheme'
import ModernTheme from './Themes/ModernTheme'
import OutlineTheme from './Themes/OutlineTheme'
import PreviewTheme from './Themes/PreviewTheme'
import StylishTheme from './Themes/StylishTheme'
import WechatTheme from './Themes/WechatTheme'
import XiaohongshuTheme from './Themes/XiaohongshuTheme'
import ZhihuTheme from './Themes/ZhihuTheme'

const noPaddingThemes: ThemeType[] = [
  'stylish',
  'background',
]

function selectTheme(theme: ThemeType, props: ThemeConfig) {
  switch (theme) {
    case 'basic':
      return <BasicTheme config={props} />
    case 'modern':
      return <ModernTheme config={props} />
    case 'outline':
      return <OutlineTheme config={props} />
    case 'preview':
      return <PreviewTheme config={props} />
    case 'stylish':
      return <StylishTheme config={props} />
    case 'mobile':
      return <MobileMockupTheme config={props} />
    case 'background':
      return <BackgroundTheme config={props} />
    case 'wechat':
      return <WechatTheme config={props} />
    case 'xiaohongshu':
      return <XiaohongshuTheme config={props} />
    case 'douyin':
      return <DouyinTheme config={props} />
    case 'bilibili':
      return <BilibiliTheme config={props} />
    case 'zhihu':
      return <ZhihuTheme config={props} />
    default:
      return <BasicTheme config={props} />
  }
}

function CoverImage(props: ThemeConfig) {
  const { theme, platform } = props
  return <div className={`coverview-preview-container bg-white rounded-sm mx-auto shadow-md ${platform} ${noPaddingThemes.includes(theme) ? 'p-0' : 'p-0'}`}>{selectTheme(theme, props)}</div>
}

export default CoverImage
