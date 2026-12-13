/** Desktop analytics are disabled in the YAROVISION LLC Vaudio build. */
export async function syncDesktopAnalytics(
  _analyticsEnabled: boolean,
  _pathname: string
): Promise<void> {
  return
}

/** Product event tracking is disabled in the YAROVISION LLC Vaudio build. */
export function trackDesktopEvent(
  _eventName: string,
  _properties?: Record<string, unknown>
): boolean {
  return false
}
