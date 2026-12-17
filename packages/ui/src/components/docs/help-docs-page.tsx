import {
  type DocCategoryId,
  type DocEntry,
  type DocLocale,
  getAllDocs,
  getDocBySlug,
  getDocsByCategory,
  resolveDocImage,
  searchDocs
} from '@vidbee/docs'
import { ArrowLeft, ArrowRight, BookOpen, FileText, Search, X } from 'lucide-react'
import { type ComponentProps, useCallback, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Components, ExtraProps } from 'streamdown'
import { cn } from '../../lib/cn'
import { AgentResponse } from '../agent-response'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { ScrollArea } from '../ui/scroll-area'

export interface HelpDocsPageProps {
  /** Optional initial doc slug to display (defaults to 'index'). */
  initialSlug?: string
  /** Optional handler to open external URLs (used by Desktop shell). */
  onOpenExternalUrl?: (url: string) => void
  /** Resolved color theme ('light' | 'dark') for code/diagram rendering. */
  theme?: string
}

const CATEGORY_LABEL_KEYS: Record<DocCategoryId, string> = {
  'getting-started': 'help.categories.gettingStarted',
  features: 'help.categories.features',
  setup: 'help.categories.setup'
}

/**
 * Render the native Help & Documentation catalog page shared by Desktop and Web.
 */
export function HelpDocsPage({
  initialSlug = 'index',
  onOpenExternalUrl,
  theme
}: HelpDocsPageProps) {
  const { i18n, t } = useTranslation()
  const [docLocale, setDocLocale] = useState<DocLocale>(() =>
    i18n.language?.toLowerCase().startsWith('uk') ? 'uk' : 'en'
  )
  const [activeSlug, setActiveSlug] = useState<string>(
    () => getDocBySlug(initialSlug)?.slug ?? 'index'
  )
  const [query, setQuery] = useState('')
  const contentTopRef = useRef<HTMLDivElement>(null)

  const allDocs = useMemo(() => getAllDocs(docLocale), [docLocale])
  const categoryGroups = useMemo(() => getDocsByCategory(docLocale), [docLocale])
  const filteredDocs = useMemo(() => searchDocs(query, docLocale), [docLocale, query])
  const isSearching = query.trim().length > 0

  const activeDoc: DocEntry = useMemo(
    () => getDocBySlug(activeSlug, docLocale) ?? allDocs[0],
    [activeSlug, allDocs, docLocale]
  )

  const activeIndex = useMemo(
    () => allDocs.findIndex((doc) => doc.slug === activeDoc.slug),
    [activeDoc.slug, allDocs]
  )
  const prevDoc = activeIndex > 0 ? allDocs[activeIndex - 1] : null
  const nextDoc =
    activeIndex >= 0 && activeIndex < allDocs.length - 1 ? allDocs[activeIndex + 1] : null

  const selectDoc = useCallback((slug: string) => {
    setActiveSlug(slug)
    contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const markdownComponents: Components = useMemo(
    () => ({
      a: ({ children, href, node: _node, ...props }: ComponentProps<'a'> & ExtraProps) => {
        const targetHref = href ?? ''
        const isInternalDoc =
          targetHref.startsWith('/docs/') ||
          targetHref === '/docs' ||
          targetHref.startsWith('https://vidbee.org/docs/')

        if (isInternalDoc) {
          return (
            <button
              className="inline cursor-pointer text-primary underline underline-offset-4 hover:text-primary/80"
              onClick={() => {
                const matched = getDocBySlug(targetHref, docLocale)
                if (matched) {
                  selectDoc(matched.slug)
                }
              }}
              type="button"
            >
              {children}
            </button>
          )
        }

        if (targetHref.startsWith('#')) {
          return (
            <a className="text-primary underline underline-offset-4" href={targetHref} {...props}>
              {children}
            </a>
          )
        }

        return (
          <a
            className="text-primary underline underline-offset-4 hover:text-primary/80"
            href={targetHref}
            onClick={(event) => {
              if (onOpenExternalUrl && targetHref) {
                event.preventDefault()
                onOpenExternalUrl(targetHref)
              }
            }}
            rel="noopener noreferrer"
            target="_blank"
            {...props}
          >
            {children}
          </a>
        )
      },
      img: ({ alt, node: _node, src, ...props }: ComponentProps<'img'> & ExtraProps) => {
        const resolvedSrc = typeof src === 'string' ? resolveDocImage(src) : src
        return (
          <img
            alt={alt ?? ''}
            className="my-4 max-w-full rounded-lg border border-border/60 shadow-sm"
            loading="lazy"
            src={resolvedSrc}
            {...props}
          />
        )
      }
    }),
    [docLocale, onOpenExternalUrl, selectDoc]
  )

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-background">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-border/60 border-b px-6 py-4">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-5 w-5 text-primary" />
          <div>
            <h1 className="font-semibold text-base text-foreground leading-tight">
              {t('help.title', { lng: docLocale })}
            </h1>
            <p className="text-muted-foreground text-xs">
              {t('help.subtitle', { lng: docLocale })}
            </p>
          </div>
        </div>
        <fieldset
          aria-label="Language"
          className="m-0 inline-flex items-center rounded-md border border-border/60 bg-muted/40 p-0.5"
        >
          {(['uk', 'en'] as const).map((locale) => (
            <button
              aria-pressed={docLocale === locale}
              className={cn(
                'cursor-pointer rounded-sm px-2.5 py-1 font-medium text-xs transition-colors',
                docLocale === locale
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              key={locale}
              onClick={() => setDocLocale(locale)}
              type="button"
            >
              {locale === 'uk' ? 'Українська' : 'English'}
            </button>
          ))}
        </fieldset>
      </div>

      {/* Main layout */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {/* Catalog Sidebar */}
        <aside className="flex w-full shrink-0 flex-col border-border/60 border-b bg-muted/20 md:w-64 md:border-r md:border-b-0 lg:w-72">
          <div className="border-border/60 border-b p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label={t('help.searchPlaceholder', { lng: docLocale })}
                className="h-8 pr-7 pl-8 text-xs"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('help.searchPlaceholder', { lng: docLocale })}
                value={query}
              />
              {query ? (
                <button
                  aria-label={t('help.clearSearch', { lng: docLocale })}
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setQuery('')}
                  type="button"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <ScrollArea className="max-h-48 flex-1 md:max-h-none">
            <nav aria-label={t('help.title', { lng: docLocale })} className="space-y-4 p-3">
              {isSearching ? (
                <div className="space-y-1">
                  <div className="px-2 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
                    {t('help.searchResults', { count: filteredDocs.length, lng: docLocale })}
                  </div>
                  {filteredDocs.length === 0 ? (
                    <p className="px-2 py-3 text-muted-foreground text-xs">
                      {t('help.noResults', { lng: docLocale })}
                    </p>
                  ) : (
                    filteredDocs.map((doc) => (
                      <button
                        className={cn(
                          'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors',
                          activeDoc.slug === doc.slug
                            ? 'bg-primary/10 font-medium text-primary'
                            : 'text-foreground/80 hover:bg-muted hover:text-foreground'
                        )}
                        key={doc.slug}
                        onClick={() => selectDoc(doc.slug)}
                        type="button"
                      >
                        <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{doc.shortTitle}</span>
                      </button>
                    ))
                  )}
                </div>
              ) : (
                categoryGroups.map((group) => (
                  <div className="space-y-1" key={group.id}>
                    <div className="px-2 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
                      {t(CATEGORY_LABEL_KEYS[group.id], { lng: docLocale })}
                    </div>
                    <div className="space-y-0.5">
                      {group.docs.map((doc) => (
                        <button
                          className={cn(
                            'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors',
                            activeDoc.slug === doc.slug
                              ? 'bg-primary/10 font-medium text-primary'
                              : 'text-foreground/80 hover:bg-muted hover:text-foreground'
                          )}
                          key={doc.slug}
                          onClick={() => selectDoc(doc.slug)}
                          type="button"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 opacity-70" />
                          <span className="truncate">{doc.shortTitle}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </nav>
          </ScrollArea>
        </aside>

        {/* Document Viewer */}
        <ScrollArea className="min-h-0 flex-1">
          <div className="mx-auto max-w-3xl px-6 py-6 md:px-10 md:py-8" ref={contentTopRef}>
            <div className="mb-4 flex items-center gap-2 text-muted-foreground text-xs">
              <span>{t(CATEGORY_LABEL_KEYS[activeDoc.categoryId], { lng: docLocale })}</span>
              <span>/</span>
              <span className="text-foreground">{activeDoc.shortTitle}</span>
            </div>

            <article className="prose prose-sm dark:prose-invert max-w-none">
              <AgentResponse components={markdownComponents} theme={theme}>
                {activeDoc.markdown}
              </AgentResponse>
            </article>

            {/* Previous / Next Navigation */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-border/60 border-t pt-5">
              {prevDoc ? (
                <Button
                  className="h-auto justify-start px-3 py-2 text-left"
                  onClick={() => selectDoc(prevDoc.slug)}
                  type="button"
                  variant="outline"
                >
                  <ArrowLeft className="mr-2 h-4 w-4 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase">
                      {t('help.previous', { lng: docLocale })}
                    </span>
                    <span className="font-medium text-xs">{prevDoc.shortTitle}</span>
                  </div>
                </Button>
              ) : (
                <div />
              )}

              {nextDoc ? (
                <Button
                  className="h-auto justify-end px-3 py-2 text-right"
                  onClick={() => selectDoc(nextDoc.slug)}
                  type="button"
                  variant="outline"
                >
                  <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase">
                      {t('help.next', { lng: docLocale })}
                    </span>
                    <span className="font-medium text-xs">{nextDoc.shortTitle}</span>
                  </div>
                  <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                </Button>
              ) : null}
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
