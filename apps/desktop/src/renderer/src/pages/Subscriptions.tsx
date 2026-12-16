import { ipcServices } from '@renderer/lib/ipc'
import { withDesktopUtm } from '@renderer/lib/url'
import { HelpDocsPage } from '@vidbee/ui/components/docs/help-docs-page'
import { useTheme } from 'next-themes'
import { useCallback } from 'react'

/**
 * Render the native Help & Documentation catalog in the Help tab.
 */
export function Subscriptions() {
  const { resolvedTheme } = useTheme()

  const handleOpenExternalUrl = useCallback((url: string) => {
    void ipcServices.fs.openExternal(withDesktopUtm(url))
  }, [])

  return <HelpDocsPage onOpenExternalUrl={handleOpenExternalUrl} theme={resolvedTheme} />
}
