/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
import type { ColorId, Orientation } from 'unsplash-js'
import type { ThemeProps } from './themeProps'
import type { BasicPhoto, GetPhotosOptions } from '@/services/unsplash'
import { use, useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import fixitIcon from '@/assets/icons/fixit.svg'
import hugoIcon from '@/assets/icons/hugo.svg'
import { getIconSrc, orientationOptions, resultColorOptions } from '@/common'
import { ImgContext } from '@/components/ImgContext'
import Pagination from '@/components/Pagination'
import SvgIcon from '@/components/SvgIcon'
import { downloadRawImage } from '@/services/downloadRawImage'
import { getPasteImage } from '@/services/getPasteImage'
import { getPhotos } from '@/services/unsplash'

function UnsplashCopyright() {
  const { unsplashImage } = use(ImgContext)
  if (!unsplashImage?.downloadLink) {
    return null
  }
  return (
    <div className="absolute bottom-2 right-2 opacity-80 download-ignore">
      <div className="group-hover:flex hidden items-center">
        <span className="text-body-sm text-canvas/90 mx-2">Photo by</span>
        <a
          className="cursor-pointer flex items-center bg-canvas rounded-pill text-body-sm text-ink"
          href={unsplashImage?.profile}
          rel="noreferrer"
          target="_blank"
        >
          <img
            alt={unsplashImage?.name}
            className="h-6 w-6 rounded-full mr-2"
            src={unsplashImage?.avatar}
          />
          <span className="pr-2">{unsplashImage?.name}</span>
        </a>
        <a
          className="text-body-sm text-canvas/90 mx-2"
          href="https://unsplash.com/?utm_source=https://coverview.lruihao.cn&utm_medium=referral"
          rel="noreferrer"
          target="_blank"
        >
          Unsplash
        </a>
      </div>
    </div>
  )
}

function BackgroundTheme({ config }: ThemeProps) {
  const { t } = useTranslation()
  const { title, author, font, icon, customIcon } = config
  const fontBold = font !== 'font-Virgil' ? 'font-bold' : ''
  const [imageList, setImageList] = useState<BasicPhoto[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const pageSize = 30
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [searchText, setSearchText] = useState('setup')
  const [orientation, setOrientation] = useState<Orientation | 'all'>('all')
  const [resultColor, setResultColor] = useState<ColorId | 'all'>('all')
  const { unsplashImage, setUnsplashImage } = use(ImgContext)
  const isMac = window.navigator.userAgent.toUpperCase().includes('MAC')

  const searchImages = (resetPage = false) => {
    // 重置页码
    if (resetPage) {
      setPage(1)
    }
    setLoading(true)
    const query: GetPhotosOptions = {
      query: searchText,
      page,
      perPage: pageSize,
    }
    if (orientation && orientation !== 'all') {
      query.orientation = orientation
    }
    if (resultColor && resultColor !== 'all') {
      query.color = resultColor
    }
    getPhotos(query).then((response) => {
      setLoading(false)
      if (response.status !== 200) {
        return console.error('Failed to fetch images!', response.errors)
      }
      if (response.response) {
        setTotal(response.response.total)
        setImageList(response.response.results)
      }
    })
  }

  // 页码变化时重新搜索
  useEffect(() => {
    searchImages()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const handlePaste = useCallback(async (e: ClipboardEvent) =>
    getPasteImage(e).then(url => setUnsplashImage({
      url,
      name: 'Custom Image',
      avatar: '',
      profile: '',
      downloadLink: '',
    })), [setUnsplashImage])

  useEffect(() => {
    /**
     * 监控粘贴事件
     * Windows: Ctrl + V
     * Mac: Command + V
     */
    document.addEventListener('paste', handlePaste)
    return () => {
      // 组件销毁时移除事件监听
      document.removeEventListener('paste', handlePaste)
    }
  }, [handlePaste])

  const selectImage = (image: BasicPhoto) => {
    setUnsplashImage({
      url: image.urls.regular,
      name: image.user.name,
      avatar: image.user.profile_image.small,
      profile: `${image.user.links.html}?utm_source=https://coverview.lruihao.cn&utm_medium=referral`,
      downloadLink: image.links.download_location,
    })
  }

  const uploadImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        setUnsplashImage({
          url: URL.createObjectURL(file),
          name: 'Custom Image',
          avatar: '',
          profile: '',
          downloadLink: '',
        })
      }
    }
    input.click()
  }

  const downloadImage = (image: BasicPhoto) => {
    setDownloading(true)
    downloadRawImage(image.urls.raw, image.id).then(() => {
      setDownloading(false)
    }).catch((error) => {
      console.error('Failed to download image!', error)
    })
  }

  return (
    <div className="theme-background overflow-y-hidden flex flex-col h-full">
      <div className="h-full bg-white">
        {/* 预览图片 */}
        <div className={`${unsplashImage ? 'flex' : 'hidden'} h-full relative group`}>
          <img
            alt="preview"
            className="object-cover h-full w-full"
            src={unsplashImage?.url}
          />

          <div className="backdrop-blur-xs h-full w-full bg-gray-800/60 absolute">
            <button
              type="button"
              className="group-hover:inline-flex hidden absolute top-2 right-2 z-10 h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline bg-elevated text-ink download-ignore"
              onClick={() => setUnsplashImage(null)}
            >
              <SvgIcon name="close" />
            </button>
            <div className={`${font} rounded-xl h-full p-4 flex flex-col justify-center gap-12`}>
              <h1 className={`whitespace-pre-wrap md:text-5xl text-center text-2xl text-white ${fontBold}`}>{title}</h1>
              <div className="flex flex-col items-center">
                <h2 className="text-xl font-semibold text-white">{author}</h2>
                {customIcon && (
                  <img alt="Custom Icon" className="w-10 h-10 m-2" src={customIcon} />
                )}
                {icon.value === 'hugo-fixit' && (
                  <div className="flex items-center gap-2 m-2">
                    <img alt="Hugo Icon" className="w-10 h-10 rounded-full bg-white border-2 border-white" src={hugoIcon} />
                    <span className="text-xl text-white font-black">+</span>
                    <img alt="FixIt Icon" className="w-10 h-10 rounded-full bg-white border-2 border-white" src={fixitIcon} />
                  </div>
                )}
                {icon.value !== 'custom' && icon.value !== 'hugo-fixit' && (
                  <img
                    alt={`${icon.label} Icon`}
                    className="w-10 h-10 m-2"
                    data-icon={icon.value}
                    src={getIconSrc(icon)}
                  />
                )}
              </div>
            </div>
          </div>
          <UnsplashCopyright />
        </div>
        {/* 图片列表 */}
        <div className={`${unsplashImage ? 'hidden' : 'flex'} h-full flex-col p-1 md:p-4 bg-elevated rounded-card border border-hairline items-center justify-around gap-1 md:gap-2 relative download-ignore`}>
          <div className="flex w-full flex-wrap items-center justify-center gap-2 md:justify-between">
            {/* search field: white well + hairline, 6px square controls */}
            <form
              className="flex min-h-10 flex-grow items-center rounded-control border border-hairline bg-elevated pl-1"
              onSubmit={e => e.preventDefault()}
            >
              <select
                className="focus:outline-hidden bg-transparent py-1 px-2 text-body-md text-body md:px-3"
                value={orientation}
                onChange={e => setOrientation(e.target.value as Orientation)}
              >
                {orientationOptions.map(option => (
                  <option key={option} value={option}>{t(`orientation.${option}`)}</option>
                ))}
              </select>
              <select
                className="focus:outline-hidden bg-transparent py-1 px-2 text-body-md text-body md:px-3"
                value={resultColor}
                onChange={e => setResultColor(e.target.value as ColorId)}
              >
                {resultColorOptions.map(color => (
                  <option key={color} value={color}>{t(`resultColors.${color}`)}</option>
                ))}
              </select>
              <input
                className="focus:outline-hidden w-full bg-transparent py-1 text-body-md text-ink placeholder:text-faint md:px-3"
                placeholder={t('editor.searchPlaceholder')}
                type="text"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
              />
              <button
                type="submit"
                aria-label={t('editor.searchPlaceholder')}
                className="m-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-primary text-on-primary transition-colors duration-150 hover:bg-ink-deep active:bg-ink-deep"
                onClick={() => searchImages(true)}
              >
                <SvgIcon name="search" />
              </button>
            </form>
            <button
              type="submit"
              aria-label={t('editor.uploadScreenshot', { symbol: isMac ? '⌘' : 'Ctrl' })}
              onClick={() => uploadImage()}
              title={t('editor.uploadScreenshot', { symbol: isMac ? '⌘' : 'Ctrl' })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-hairline bg-elevated text-ink transition-colors duration-150 hover:bg-hairline-soft"
            >
              <SvgIcon name="upload" />
            </button>
          </div>

          {loading && (
            <div className="absolute h-full inset-0 flex items-center justify-center bg-canvas/70 z-10">
              <SvgIcon name="loading" className="text-ink animate-spin text-6xl" />
            </div>
          )}

          <div className="overflow-y-scroll overflow-x-hidden h-96 justify-center flex flex-wrap w-full gap-2">
            {imageList.map((image) => {
              return (
                <div className="group relative h-40 w-1/3 cursor-pointer overflow-hidden rounded-card border border-hairline bg-hairline-soft" key={image.id}>
                  <img
                    alt={image.alt_description!}
                    className="h-full w-full object-cover"
                    src={image.urls.small}
                    onClick={() => selectImage(image)}
                  />
                  <span className="group-hover:flex hidden absolute inset-x-1 bottom-1 items-center justify-center rounded-control bg-ink/80 py-1 text-body-sm text-on-primary pointer-events-none">
                    {t('editor.selectImgTips')}
                  </span>
                  <button
                    type="button"
                    className="group-hover:flex hidden absolute right-2 bottom-2 h-8 w-8 items-center justify-center rounded-control border border-hairline bg-elevated text-ink transition-colors duration-150 hover:bg-hairline-soft disabled:text-faint"
                    disabled={downloading}
                    onClick={() => downloadImage(image)}
                  >
                    <SvgIcon name="download" />
                  </button>
                </div>
              )
            })}
            {imageList.length === 0 && (
              <div className="text-body-md text-mute w-full h-60 flex flex-col items-center justify-center gap-2">
                <SvgIcon name="empty" className="text-6xl md:text-8xl" />
                <span>{t('editor.imageListEmpty')}</span>
              </div>
            )}
            <Pagination
              className="sticky bottom-0"
              page={page}
              pageSize={pageSize}
              pagerCount={5}
              pagination={page => setPage(page)}
              total={total}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BackgroundTheme
