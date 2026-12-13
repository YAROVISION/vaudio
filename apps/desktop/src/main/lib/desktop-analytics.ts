import type { BrowserWindow } from 'electron'

/** Desktop analytics are disabled in the YAROVISION LLC Vaudio build. */
export function initializeDesktopAnalytics(
  _getMainWindow: () => BrowserWindow | null,
  _rendererEntry: string,
  _appVersion: string
): void {
  return
}
