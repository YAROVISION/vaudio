import { Copy, Download, FileText } from 'lucide-react'
import { type MouseEvent, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import {
  buildFeedbackReport,
  FEEDBACK_REPORT_FILENAME,
  type FeedbackDiagnostics
} from '../../lib/feedback-diagnostics'
import { Button, type ButtonProps } from './button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from './dialog'
import { Textarea } from './textarea'

export type { FeedbackAppInfo } from '../../lib/feedback-diagnostics'

export const DOWNLOAD_FEEDBACK_ISSUE_TITLE = '[Bug]: Download error report'

interface FeedbackLinkButtonsProps {
  error?: string | null
  sourceUrl?: string | null
  issueTitle?: string
  includeAppInfo?: boolean
  appInfo?: FeedbackDiagnostics['appInfo']
  task?: FeedbackDiagnostics['task']
  stage?: FeedbackDiagnostics['stage']
  ytDlpLog?: string | null
  buttonVariant?: ButtonProps['variant']
  buttonSize?: ButtonProps['size']
  buttonClassName?: string
  iconClassName?: string
  onLinkClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  ytDlpCommand?: string
  useSimpleGithubUrl?: boolean
  wrapperClassName?: string
  showGroupSeparator?: boolean
}

/** Render diagnostic report tools without upstream third-party tracker links. */
export const FeedbackLinkButtons = ({
  error,
  sourceUrl,
  appInfo,
  task,
  stage,
  ytDlpLog,
  buttonVariant = 'outline',
  buttonSize = 'sm',
  buttonClassName,
  iconClassName,
  ytDlpCommand,
  wrapperClassName = 'flex flex-wrap gap-2'
}: FeedbackLinkButtonsProps) => {
  const { t, i18n } = useTranslation()
  const [reportOpen, setReportOpen] = useState(false)
  const report = useMemo(
    () =>
      buildFeedbackReport({
        appInfo,
        task,
        stage,
        error,
        sourceUrl,
        ytDlpCommand,
        ytDlpLog,
        language: i18n.language,
        userAgent: typeof navigator === 'undefined' ? undefined : navigator.userAgent
      }),
    [appInfo, task, stage, error, sourceUrl, ytDlpCommand, ytDlpLog, i18n.language]
  )

  /** Copy the complete diagnostic report to the clipboard. */
  const handleCopyReport = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(report)
      toast.success(t('error.copySuccess'))
    } catch {
      toast.error(t('error.copyFailed'))
    }
  }

  /** Export every diagnostic line as a text attachment using the platform download handler. */
  const handleDownloadReport = (): void => {
    const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = FEEDBACK_REPORT_FILENAME
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  return (
    <div className={wrapperClassName}>
      <Button
        className={buttonClassName}
        onClick={(event) => {
          event.stopPropagation()
          setReportOpen(true)
        }}
        size={buttonSize}
        variant={buttonVariant}
      >
        <FileText className={iconClassName} />
        {t('download.feedback.diagnosticReport')}
      </Button>
      <Button
        className={buttonClassName}
        onClick={(event) => {
          event.stopPropagation()
          handleDownloadReport()
        }}
        size={buttonSize}
        variant={buttonVariant}
      >
        <Download className={iconClassName} />
        {t('download.feedback.downloadReport')}
      </Button>
      <Dialog onOpenChange={setReportOpen} open={reportOpen}>
        <DialogContent className="sm:max-w-2xl" onClick={(event) => event.stopPropagation()}>
          <DialogHeader>
            <DialogTitle>{t('download.feedback.diagnosticReport')}</DialogTitle>
            <DialogDescription>{t('download.feedback.reportDescription')}</DialogDescription>
          </DialogHeader>
          <Textarea
            aria-label={t('download.feedback.diagnosticReport')}
            className="h-72 resize-none overflow-auto font-mono [field-sizing:fixed]"
            readOnly
            value={report}
          />
          <DialogFooter className="flex-wrap gap-2">
            <Button onClick={() => void handleCopyReport()} variant="outline">
              <Copy className="h-4 w-4" />
              {t('error.copyReport')}
            </Button>
            <Button onClick={handleDownloadReport} variant="outline">
              <Download className="h-4 w-4" />
              {t('download.feedback.downloadReport')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
