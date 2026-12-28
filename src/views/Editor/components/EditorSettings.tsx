import type { StylesConfig } from 'react-select'
import type { ColorTheme, ThemeConfig, ThemeFont, ThemeIcon } from '@/types'
import { useTranslation } from 'react-i18next'
import Select from 'react-select'
import fixitIcon from '@/assets/icons/fixit.svg'
import { fontOptions, getIconSrc, patternOptions, platformOptions } from '@/common'
import SvgIcon from '@/components/SvgIcon'
import { useDevIcon } from '@/hooks/useDevIcon'
import EditorTheme from './EditorTheme'
import RandomTheme from './RandomTheme'

export interface EditorSettingsProps {
  settings: ThemeConfig
  updateSettings: (updater: Partial<ThemeConfig>) => void
  handleReset: () => void
}

// text-input: white well defined by a 1px hairline, blue is the focus signal
const field = 'text-input w-full focus:text-input-focus'
const fieldLabel = 'field-label'

// react-select chrome matched to the text-input token set
const selectStyles: StylesConfig<ThemeIcon, false> = {
  control: (styles, { isFocused }) => ({
    ...styles,
    minHeight: 40,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: isFocused ? '#0070f3' : '#ebebeb',
    backgroundColor: '#ffffff',
    boxShadow: isFocused ? '0 0 0 3px #d3e5ff' : 'none',
  }),
  valueContainer: styles => ({ ...styles, padding: '0 12px' }),
  singleValue: styles => ({ ...styles, color: '#171717', fontSize: 14 }),
  placeholder: styles => ({ ...styles, color: '#a1a1a1', fontSize: 14 }),
  input: styles => ({ ...styles, color: '#171717' }),
  indicatorSeparator: styles => ({ ...styles, display: 'none' }),
  dropdownIndicator: styles => ({ ...styles, color: '#8f8f8f' }),
  clearIndicator: styles => ({ ...styles, color: '#8f8f8f' }),
  option: (styles, { isDisabled, isFocused, isSelected }) => ({
    ...styles,
    backgroundColor: isDisabled ? '#ffffff' : isFocused ? '#f2f2f2' : '#ffffff',
    color: isDisabled ? '#a1a1a1' : '#171717',
    fontSize: 14,
    // the chosen option is marked by weight, not by a filled background
    fontWeight: isSelected ? 500 : 400,
  }),
  menu: styles => ({
    ...styles,
    borderRadius: 12,
    border: '1px solid #ebebeb',
    boxShadow: '0 2px 2px rgba(0, 0, 0, 0.04), 0 8px 16px -4px rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
  }),
}

function EditorSettings({ settings, updateSettings, handleReset }: EditorSettingsProps) {
  const { t } = useTranslation()
  const devIconOptions = useDevIcon()

  const handleSelectPlatform = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === 'hugo-fixit') {
      updateSettings({ platform: e.target.value, icon: { label: 'Hugo FixIt', value: 'hugo-fixit', opts: [] } })
      return
    }
    updateSettings({ platform: e.target.value })
  }
  const getRandomTheme = (theme: ColorTheme, pattern: string) =>
    updateSettings({ pattern, bgColor: theme.bgColor, borderColor: theme.bdColor })

  return (
    <div className="flex flex-col gap-6 bg-canvas p-6 lg:w-1/3 lg:border-r lg:border-hairline">
      <div>
        <span className={fieldLabel}>{t('editor.title')}</span>
        <textarea
          className={`${field} h-24 resize-none`}
          placeholder={t('editor.title')}
          value={settings.title}
          onChange={e => updateSettings({ title: e.target.value })}
        />
      </div>

      <div>
        <span className={fieldLabel}>{t('editor.author')}</span>
        <input
          className={field}
          placeholder={t('editor.author')}
          type="text"
          value={settings.author}
          onChange={e => updateSettings({ author: e.target.value })}
        />
      </div>

      <EditorTheme
        settings={settings}
        updateSettings={updateSettings}
      />

      <div>
        <span className={fieldLabel}>{t('editor.icon')}</span>
        <Select
          formatOptionLabel={formatOptionLabel}
          options={devIconOptions}
          styles={selectStyles}
          value={settings.icon}
          onChange={selected => updateSettings({
            icon: selected!,
            iconStyle: selected!.opts[0],
            iconStyleOptions: selected!.opts,
            customIcon: '',
          })}
        />
      </div>

      <div className={settings.icon.value === 'custom' ? '' : 'hidden'}>
        <input
          className="w-full cursor-pointer rounded-control border border-hairline bg-elevated p-3 text-body-md text-ink"
          type="file"
          onChange={e => updateSettings({
            customIcon: e.target.files?.[0]
              ? URL.createObjectURL(e.target.files[0])
              : '',
          })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <span className={fieldLabel}>{t('editor.font')}</span>
          <select
            className={field}
            value={settings.font}
            onChange={e => updateSettings({ font: e.target.value as ThemeFont })}
          >
            {
              fontOptions.map(font => (
                <option key={font} value={font}>{t(`editor.fonts.${font}`)}</option>
              ))
            }
          </select>
        </div>
        <div>
          <span className={fieldLabel}>{t('editor.platform')}</span>
          <select
            className={field}
            value={settings.platform}
            onChange={handleSelectPlatform}
          >
            <option value="custom">{t('editor.custom')}</option>
            {
              platformOptions.map(platform => (
                <option key={platform.value} value={platform.value}>{platform.label}</option>
              ))
            }
          </select>
        </div>
      </div>

      <div className={`gap-3 ${settings.platform === 'custom' ? 'flex' : 'hidden'}`}>
        <div className="w-1/2">
          <span className={fieldLabel}>{t('editor.width')}</span>
          <input
            className={field}
            min={100}
            type="number"
            value={settings.customPlatformWidth}
            onChange={e => updateSettings({ customPlatformWidth: Number(e.target.value) })}
          />
        </div>
        <div className="w-1/2">
          <span className={fieldLabel}>{t('editor.height')}</span>
          <input
            className={field}
            min={100}
            type="number"
            value={settings.customPlatformHeight}
            onChange={e => updateSettings({ customPlatformHeight: Number(e.target.value) })}
          />
        </div>
      </div>

      <div className={`items-center gap-3 ${settings.theme === 'background' ? 'hidden' : 'flex'}`}>
        <div className="w-1/2">
          <span className={fieldLabel}>{t('editor.color')}</span>
          <div className="flex h-10 items-center rounded-control border border-hairline bg-elevated pr-3">
            {/* a hex value is a technical token, which is exactly what Geist Mono is for */}
            <span className="pl-3 font-code text-body-md text-ink">{settings.bgColor}</span>
            <input
              className="ml-auto h-6 w-6 cursor-pointer rounded-control border-0 bg-transparent p-0"
              type="color"
              value={settings.bgColor}
              onChange={e => updateSettings({ bgColor: e.target.value })}
            />
          </div>
        </div>
        <div className="w-1/2">
          <span className={fieldLabel}>{t('editor.pattern')}</span>
          <select
            className={field}
            value={settings.pattern}
            onChange={e => updateSettings({ pattern: e.target.value })}
          >
            {patternOptions.map(item => (<option key={item}>{item}</option>))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="button-sm border border-hairline bg-elevated text-ink hover:bg-hairline-soft"
          onClick={handleReset}
        >
          <SvgIcon name="reset" className="text-base" />
          {t('editor.resetBtn')}
        </button>
        <RandomTheme
          className={settings.theme === 'background' ? 'hidden' : ''}
          onThemeChange={getRandomTheme}
        />
      </div>
    </div>
  )
}

function formatOptionLabel(icon: ThemeIcon) {
  const { value, label } = icon
  return (
    <div className="flex w-full items-center">
      <span className="mr-2">{label}</span>
      <div className="ml-auto mr-2">
        {value !== 'custom' && (
          <img
            alt={`${label} Icon`}
            className="h-6 w-6"
            src={value === 'hugo-fixit' ? fixitIcon : getIconSrc(icon)}
          />
        )}
      </div>
    </div>
  )
}

export default EditorSettings
