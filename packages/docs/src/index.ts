import {
  type DocCategoryId,
  type DocEntry,
  type DocLocale,
  docsCatalog,
  docsImages
} from './catalog'

export type { DocCategoryId, DocEntry, DocHeading, DocLocale } from './catalog'

export interface DocCategoryGroup {
  docs: DocEntry[]
  id: DocCategoryId
}

const CATEGORY_ORDER: DocCategoryId[] = ['getting-started', 'features', 'setup']

/**
 * Return all documentation entries in catalog order for the given locale.
 */
export function getAllDocs(locale: DocLocale = 'en'): DocEntry[] {
  return docsCatalog.filter((doc) => doc.locale === locale)
}

/**
 * Group documentation entries by category in display order for the given locale.
 */
export function getDocsByCategory(locale: DocLocale = 'en'): DocCategoryGroup[] {
  const localized = getAllDocs(locale)
  return CATEGORY_ORDER.map((categoryId) => ({
    id: categoryId,
    docs: localized.filter((doc) => doc.categoryId === categoryId).sort((a, b) => a.order - b.order)
  })).filter((group) => group.docs.length > 0)
}

/**
 * Look up a documentation entry by slug or URL path for the given locale.
 */
export function getDocBySlug(slugOrPath: string, locale: DocLocale = 'en'): DocEntry | undefined {
  const normalized = slugOrPath
    .replace(/^https?:\/\/vidbee\.org/, '')
    .replace(/^\/docs\/?/, '')
    .replace(/\/$/, '')
    .trim()
  const targetSlug = normalized === '' ? 'index' : normalized
  return docsCatalog.find((doc) => doc.locale === locale && doc.slug === targetSlug)
}

/**
 * Search documentation entries by title, description, or markdown body for the given locale.
 */
export function searchDocs(query: string, locale: DocLocale = 'en'): DocEntry[] {
  const localized = getAllDocs(locale)
  const q = query.trim().toLowerCase()
  if (!q) {
    return localized
  }
  return localized.filter(
    (doc) =>
      doc.shortTitle.toLowerCase().includes(q) ||
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      doc.markdown.toLowerCase().includes(q)
  )
}

/**
 * Resolve a local asset URL for a documentation image path.
 */
export function resolveDocImage(src: string): string {
  return docsImages[src] ?? src
}
