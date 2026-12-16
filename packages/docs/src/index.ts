import { type DocCategoryId, type DocEntry, docsCatalog, docsImages } from './catalog'

export type { DocCategoryId, DocEntry, DocHeading } from './catalog'

export interface DocCategoryGroup {
  docs: DocEntry[]
  id: DocCategoryId
}

const CATEGORY_ORDER: DocCategoryId[] = ['getting-started', 'features', 'setup']

/**
 * Return all documentation entries in catalog order.
 */
export function getAllDocs(): DocEntry[] {
  return docsCatalog
}

/**
 * Group documentation entries by category in display order.
 */
export function getDocsByCategory(): DocCategoryGroup[] {
  return CATEGORY_ORDER.map((categoryId) => ({
    id: categoryId,
    docs: docsCatalog
      .filter((doc) => doc.categoryId === categoryId)
      .sort((a, b) => a.order - b.order)
  })).filter((group) => group.docs.length > 0)
}

/**
 * Look up a documentation entry by slug or URL path.
 */
export function getDocBySlug(slugOrPath: string): DocEntry | undefined {
  const normalized = slugOrPath
    .replace(/^https?:\/\/vidbee\.org/, '')
    .replace(/^\/docs\/?/, '')
    .replace(/\/$/, '')
    .trim()
  const targetSlug = normalized === '' ? 'index' : normalized
  return docsCatalog.find((doc) => doc.slug === targetSlug)
}

/**
 * Search documentation entries by title, description, or markdown body.
 */
export function searchDocs(query: string): DocEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) {
    return docsCatalog
  }
  return docsCatalog.filter(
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
