import { useCallback, useEffect, useState } from 'react'
import { getPasteImage } from '@/services/getPasteImage'

/** screenshot of the cover: local state plus Ctrl/⌘+V paste, used by the themes that embed one */
export function useScreenshot() {
  const [image, setImage] = useState<string | undefined>()
  const handlePaste = useCallback(async (e: ClipboardEvent) => getPasteImage(e).then(url => setImage(url)), [])

  useEffect(() => {
    document.addEventListener('paste', handlePaste)
    return () => {
      document.removeEventListener('paste', handlePaste)
    }
  }, [handlePaste])

  return { image, setImage }
}
