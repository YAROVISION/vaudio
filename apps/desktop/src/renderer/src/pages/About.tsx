import { useAppInfo } from '@renderer/components/feedback/FeedbackLinks'
import { DownloadEngineRow } from '@renderer/components/kernel/DownloadEngineRow'
import { Badge } from '@renderer/components/ui/badge'
import { Card, CardContent } from '@renderer/components/ui/card'
import { ItemSeparator } from '@renderer/components/ui/item'
import { FeedbackLinkButtons } from '@vidbee/ui/components/ui/feedback-link-buttons'
import { useAtomValue } from 'jotai'
import { Building2, MessageSquare, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ytdlpKernelStatusAtom } from '../store/ytdlp-kernel'

const COMPANY_NAME = 'YAROVISION LLC'

/** Display application information, publisher details, and engine diagnostics for Vaudio. */
export function About() {
  const { t } = useTranslation()
  const kernelStatus = useAtomValue(ytdlpKernelStatusAtom)
  const appInfo = useAppInfo()
  const { appVersion } = appInfo
  const appVersionLabel = appVersion || '—'

  return (
    <div className="h-full bg-background">
      <div className="container mx-auto max-w-5xl space-y-6 p-6">
        <Card>
          <CardContent className="p-0">
            <div className="space-y-4 px-6 pt-6 pb-4">
              <div className="flex items-center gap-4">
                <img
                  alt="YAROVISION Vaudio"
                  className="h-18 w-18 rounded-2xl"
                  src="./app-icon.png"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-semibold text-2xl leading-tight">YAROVISION Vaudio</h2>
                      <Badge variant="secondary">
                        {t('about.versionLabel', { version: appVersionLabel })}
                      </Badge>
                      <Badge variant="outline">{COMPANY_NAME}</Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">{t('about.description')}</p>
                </div>
              </div>
            </div>
            <ItemSeparator />
            <div className="flex items-center justify-between gap-4 px-6 py-3">
              <div className="min-w-0 space-y-1">
                <p className="font-medium leading-none">{COMPANY_NAME}</p>
                <p className="text-muted-foreground text-sm">
                  © {new Date().getFullYear()} {COMPANY_NAME}. YAROVISION Vaudio Desktop.
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted/60">
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <ItemSeparator />
            <DownloadEngineRow status={kernelStatus} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/60">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium leading-none">{t('about.resources.feedback')}</p>
                    <p className="text-muted-foreground text-sm">
                      {t('about.resources.feedbackDescription')}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <FeedbackLinkButtons
                    appInfo={appInfo}
                    buttonClassName="gap-2"
                    iconClassName="h-4 w-4"
                    useSimpleGithubUrl={true}
                  />
                </div>
              </div>
              <ItemSeparator />
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/60">
                    <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium leading-none">{COMPANY_NAME}</p>
                    <p className="text-muted-foreground text-sm">
                      YAROVISION Vaudio {t('about.versionLabel', { version: appVersionLabel })}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{COMPANY_NAME}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
