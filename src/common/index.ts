import type { ColorId, Orientation } from 'unsplash-js'
import type { ThemeConfig, ThemeFont, ThemeIcon, ThemePattern, ThemeType } from '@/types'
import bilibiliIcon from '@/assets/brand/bilibili.svg'
import douyinIcon from '@/assets/brand/douyin.svg'
import wechatIcon from '@/assets/brand/wechat.svg'
import xiaohongshuIcon from '@/assets/brand/xiaohongshu.svg'
import zhihuIcon from '@/assets/brand/zhihu.svg'
import theme1 from '@/assets/images/theme1.webp'
import theme2 from '@/assets/images/theme2.webp'
import theme3 from '@/assets/images/theme3.webp'
import theme4 from '@/assets/images/theme4.webp'
import theme5 from '@/assets/images/theme5.webp'
import theme6 from '@/assets/images/theme6.webp'
import theme7 from '@/assets/images/theme7.webp'
import theme8 from '@/assets/images/theme8.svg'
import theme9 from '@/assets/images/theme9.svg'
import theme10 from '@/assets/images/theme10.svg'
import theme11 from '@/assets/images/theme11.svg'
import theme12 from '@/assets/images/theme12.svg'

export const defaultSettings: ThemeConfig = {
  title: '星垂平野阔, 月涌大江流',
  bgColor: '#949ee5',
  pattern: '',
  author: import.meta.env.REACT_APP_AUTHOR || 'UserName',
  icon: { label: '微信公众号', value: 'wechat', opts: ['original'] },
  iconStyle: 'original',
  iconStyleOptions: ['original'],
  font: 'font-sans',
  theme: 'background',
  customIcon: '',
  platform: 'size-16:9',
  customPlatformWidth: 1024,
  customPlatformHeight: 576,
}

// devicon has no Chinese content platforms, so these logos ship as local colored files
const brandIcons: Record<string, string> = {
  bilibili: bilibiliIcon,
  douyin: douyinIcon,
  wechat: wechatIcon,
  xiaohongshu: xiaohongshuIcon,
  zhihu: zhihuIcon,
}

export const brandIconOptions: ThemeIcon[] = [
  { label: '微信公众号', value: 'wechat', opts: ['original'] },
  { label: '小红书', value: 'xiaohongshu', opts: ['original'] },
  { label: '抖音', value: 'douyin', opts: ['original'] },
  { label: 'B 站', value: 'bilibili', opts: ['original'] },
  { label: '知乎', value: 'zhihu', opts: ['original'] },
]

export function getIconSrc({ value, opts }: ThemeIcon): string {
  return brandIcons[value]
    ?? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${value}/${value}-${opts[0]}.svg`
}

export const fontOptions: ThemeFont[] = [
  'font-sans',
  'font-serif',
  'font-Anek',
  'font-Inter',
  'font-Poppins',
  'font-mono',
  'font-Virgil',
  'font-MMT',
]

export const patternOptions: ThemePattern[] = [
  'none',
  'graph-paper',
  'jigsaw',
  'hideout',
  'dots',
  'falling-triangles',
  'circuit-board',
  'temple',
  'anchors',
  'brickwall',
  'overlapping-circles',
  'wiggle',
  'tic-tac-toe',
  'leaf',
  'bubbles',
  'squares',
  'explorer',
  'jupiter',
  'sun',
]

export const platformOptions: { label: string, value: string }[] = [
  { label: 'Hashnode', value: 'hashnode' },
  { label: 'Dev.to', value: 'dev' },
  { label: 'Hugo FixIt', value: 'hugo-fixit' },
  { label: '稀土掘金', value: 'juejin' },
  { label: '微信公众号', value: 'wechat' },
  { label: '小红书', value: 'xiaohongshu' },
  { label: '抖音', value: 'douyin' },
  { label: 'B 站', value: 'bilibili' },
  { label: '16:9', value: 'size-16:9' },
  { label: '5:4', value: 'size-5:4' },
  { label: '7:5', value: 'size-7:5' },
  { label: '4:3', value: 'size-4:3' },
  { label: '5:3', value: 'size-5:3' },
  { label: '3:2', value: 'size-3:2' },
  { label: '2:1', value: 'size-2:1' },
  { label: '1:1', value: 'size-1:1' },
  { label: '3:4', value: 'size-3:4' },
  { label: '9:16', value: 'size-9:16' },
]

export const themeOptions: { name: ThemeType, src: string, platform: string }[] = [
  { name: 'background', src: theme7, platform: 'size-16:9' },
  { name: 'basic', src: theme1, platform: 'size-16:9' },
  { name: 'modern', src: theme2, platform: 'size-16:9' },
  { name: 'stylish', src: theme3, platform: 'size-16:9' },
  { name: 'outline', src: theme5, platform: 'size-16:9' },
  { name: 'preview', src: theme4, platform: 'size-16:9' },
  { name: 'mobile', src: theme6, platform: 'size-16:9' },
  { name: 'wechat', src: theme8, platform: 'wechat' },
  { name: 'xiaohongshu', src: theme9, platform: 'xiaohongshu' },
  { name: 'douyin', src: theme10, platform: 'douyin' },
  { name: 'bilibili', src: theme11, platform: 'bilibili' },
  { name: 'zhihu', src: theme12, platform: 'size-16:9' },
]

export const orientationOptions: (Orientation | 'all')[] = [
  'all',
  'landscape',
  'portrait',
  'squarish',
]
export const resultColorOptions: (ColorId | 'all')[] = [
  'all',
  'black_and_white',
  'black',
  'white',
  'yellow',
  'orange',
  'red',
  'purple',
  'magenta',
  'green',
  'teal',
  'blue',
]
