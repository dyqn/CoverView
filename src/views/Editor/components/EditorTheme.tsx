import type { ThemeConfig } from '@/types'
import { useTranslation } from 'react-i18next'
import { themeOptions } from '@/common'

export interface RandomThemeProps {
  settings: ThemeConfig
  updateSettings: (updater: Partial<ThemeConfig>) => void
}

function EditorTheme({ settings, updateSettings }: RandomThemeProps) {
  const { t } = useTranslation()

  // 尺寸由主题决定：选中哪个主题，右侧预览就切到该主题对应的尺寸
  const selectTheme = ({ name, platform }: typeof themeOptions[number]) =>
    updateSettings({ theme: name, platform })

  // the 2px border is kept on every tile so selecting one does not move it
  const tile = (active: boolean) =>
    `block h-full w-full cursor-pointer overflow-hidden rounded-card border-2 bg-canvas transition-colors duration-150 ${active ? 'border-ink' : 'border-hairline hover:border-faint'}`

  return (
    <div>
      <span className="field-label">{t('editor.themes')}</span>
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-2 row-span-2" title="background">
          <button
            type="button"
            className={tile(settings.theme === 'background')}
            onClick={() => selectTheme(themeOptions[0])}
          >
            <img alt="background" className="h-full w-full object-cover" src={themeOptions[0].src} />
          </button>
        </div>
        {
          themeOptions.slice(1).map(theme => (
            <div className="col-span-1" key={theme.name} title={theme.name}>
              <button
                type="button"
                className={tile(settings.theme === theme.name)}
                onClick={() => selectTheme(theme)}
              >
                <img alt={theme.name} className="aspect-[16/9] w-full object-cover" src={theme.src} />
              </button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default EditorTheme
