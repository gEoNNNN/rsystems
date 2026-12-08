import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import './AdminPage.css'
import { CATEGORY_MAP, type Product } from './productsData'
import { clearSession, getCmsSession, saveSession, type CmsSession, type CmsUser } from './cmsSession'

const DRAFT_KEY = 'rsistems.cms.draft'
const PRODUCTS_DRAFT_KEY = 'rsistems.cms.productsDraft'
const DEV_PASSWORD = 'rs2026adminpass@'

type LoginResult = { ok: true } | { ok: false; error: string }

type ContentMap = Record<string, string>
export type StoredProduct = Product & { categorySlug: string }
type ProductsDelta = { deleted: string[]; added: StoredProduct[]; restored: string[] }

type ContentContextType = {
  isAdmin: boolean
  currentUser: CmsUser | null
  editMode: boolean
  setEditMode: (v: boolean) => void
  login: (user: string, password: string) => Promise<LoginResult>
  logout: () => void
  get: (id: string, fallback: string) => string
  setValue: (id: string, value: string) => void
  draftCount: number
  publishedCount: number
  discardDraft: () => void
  exportJson: () => void
  importJson: (file: File) => Promise<void>
  getCategoryProducts: (slug: string) => Product[]
  getAllProducts: (slugs: string[]) => StoredProduct[]
  getAdminProducts: (slugs: string[]) => StoredProduct[]
  deleteProduct: (slug: string) => void
  restoreProduct: (slug: string) => void
  addProduct: (product: StoredProduct) => void
  isDeletedProduct: (slug: string) => boolean
  isAddedInDraft: (slug: string) => boolean
  productsDraftCount: number
  discardProductsDraft: () => void
  exportProductsJson: () => void
  importProductsJson: (file: File) => Promise<void>
  publishAll: () => Promise<void>
  publishing: boolean
}

const ContentContext = createContext<ContentContextType>({
  isAdmin: false,
  currentUser: null,
  editMode: false,
  setEditMode: () => {},
  login: async () => ({ ok: false as const, error: '' }),
  logout: () => {},
  get: (_id, fallback) => fallback,
  setValue: () => {},
  draftCount: 0,
  publishedCount: 0,
  discardDraft: () => {},
  exportJson: () => {},
  importJson: async () => {},
  getCategoryProducts: () => [],
  getAllProducts: () => [],
  getAdminProducts: () => [],
  deleteProduct: () => {},
  restoreProduct: () => {},
  addProduct: () => {},
  isDeletedProduct: () => false,
  isAddedInDraft: () => false,
  productsDraftCount: 0,
  discardProductsDraft: () => {},
  exportProductsJson: () => {},
  importProductsJson: async () => {},
  publishAll: async () => {},
  publishing: false,
})

function readDraft(): ContentMap {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function readProductsDraft(): ProductsDelta {
  try {
    const raw = localStorage.getItem(PRODUCTS_DRAFT_KEY)
    if (!raw) return { deleted: [], added: [], restored: [] }
    const parsed = JSON.parse(raw)
    return {
      deleted: Array.isArray(parsed?.deleted) ? parsed.deleted.filter((s: unknown) => typeof s === 'string') : [],
      added: Array.isArray(parsed?.added) ? parsed.added : [],
      restored: Array.isArray(parsed?.restored) ? parsed.restored.filter((s: unknown) => typeof s === 'string') : [],
    }
  } catch {
    return { deleted: [], added: [], restored: [] }
  }
}

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function cleanStringMap(data: unknown): ContentMap {
  const cleaned: ContentMap = {}
  if (!data || typeof data !== 'object' || Array.isArray(data)) return cleaned
  for (const [k, v] of Object.entries(data)) {
    if (typeof v === 'string') cleaned[k] = v
  }
  return cleaned
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [published, setPublished] = useState<ContentMap>({})
  const [draft, setDraft] = useState<ContentMap>(readDraft)
  const [publishedProducts, setPublishedProducts] = useState<ProductsDelta>({ deleted: [], added: [], restored: [] })
  const [productsDraft, setProductsDraft] = useState<ProductsDelta>(readProductsDraft)
  const [session, setSession] = useState<CmsSession | null>(getCmsSession)
  const isAdmin = session !== null
  const [editMode, setEditMode] = useState(false)
  const [publishing, setPublishing] = useState(false)

  useEffect(() => {
    if (!editMode) return
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (target.closest('.cms-bar, .cms-img-btn, .admin-page')) return
      if (target.closest('a, button')) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    document.addEventListener('click', handler, true)
    return () => document.removeEventListener('click', handler, true)
  }, [editMode])

  useEffect(() => {
    fetch('/content.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : {}))
      .then((data: unknown) => setPublished(cleanStringMap(data)))
      .catch(() => {})

    fetch('/products.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : {}))
      .then((data: unknown) => {
        if (!data || typeof data !== 'object') return
        const d = data as ProductsDelta
        setPublishedProducts({
          deleted: Array.isArray(d.deleted) ? d.deleted.filter(s => typeof s === 'string') : [],
          added: Array.isArray(d.added) ? d.added : [],
          restored: [],
        })
      })
      .catch(() => {})
  }, [])

  const persistDraft = (next: ContentMap) => {
    setDraft(next)
    localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
  }

  const persistProductsDraft = (next: ProductsDelta) => {
    setProductsDraft(next)
    localStorage.setItem(PRODUCTS_DRAFT_KEY, JSON.stringify(next))
  }

  const login = async (user: string, password: string): Promise<LoginResult> => {
    const username = user.trim().toLowerCase()
    try {
      const res = await fetch('/api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', user: username, pass: password }),
      })
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; token?: string; user?: CmsUser; exp?: number; error?: string }
        | null
      if (res.ok && data?.ok && data.token && data.user && typeof data.exp === 'number') {
        const next: CmsSession = { ...data.user, token: data.token, exp: data.exp }
        saveSession(next)
        setSession(next)
        return { ok: true }
      }
      return { ok: false, error: data?.error ?? 'Autentificare eșuată.' }
    } catch {
      // Fără PHP în development: un singur cont local, doar pe localhost.
      const dev = ['localhost', '127.0.0.1'].includes(window.location.hostname)
      if (dev && username === 'admin' && password === DEV_PASSWORD) {
        const next: CmsSession = {
          user: 'admin',
          name: 'Administrator (dev)',
          token: 'dev',
          exp: Math.floor(Date.now() / 1000) + 12 * 3600,
        }
        saveSession(next)
        setSession(next)
        return { ok: true }
      }
      return { ok: false, error: 'Serverul de autentificare nu răspunde. Verifică api.php pe host.' }
    }
  }

  const logout = () => {
    if (session && session.token !== 'dev') {
      void fetch('/api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout', token: session.token }),
      }).catch(() => {})
    }
    clearSession()
    setSession(null)
    setEditMode(false)
  }

  const get = (id: string, fallback: string) => draft[id] ?? published[id] ?? fallback

  const setValue = (id: string, value: string) => {
    persistDraft({ ...draft, [id]: value })
  }

  const discardDraft = () => {
    setDraft({})
    localStorage.removeItem(DRAFT_KEY)
  }

  const exportJson = () => {
    downloadJson('content.json', { ...published, ...draft })
  }

  const importJson = async (file: File) => {
    const parsed = JSON.parse(await file.text())
    const cleaned = cleanStringMap(parsed)
    if (Object.keys(cleaned).length === 0) throw new Error('Fișier invalid')
    persistDraft(cleaned)
  }

  // ── Products ──

  const mergedDeleted = new Set(
    [...publishedProducts.deleted, ...productsDraft.deleted]
      .filter(s => !productsDraft.restored.includes(s))
  )
  const mergedAdded = [...publishedProducts.added, ...productsDraft.added]

  const getCategoryProducts = (slug: string): Product[] => {
    const base = (CATEGORY_MAP[slug]?.products ?? []).filter(p => !mergedDeleted.has(p.slug))
    const added = mergedAdded.filter(p => p.categorySlug === slug && !mergedDeleted.has(p.slug))
    return [...base, ...added]
  }

  const getAllProducts = (slugs: string[]): StoredProduct[] =>
    slugs.flatMap(s => getCategoryProducts(s).map(p => ({ ...p, categorySlug: s })))

  const getAdminProducts = (slugs: string[]): StoredProduct[] =>
    slugs.flatMap(s => {
      const base = CATEGORY_MAP[s]?.products ?? []
      const added = mergedAdded.filter(p => p.categorySlug === s)
      return [...base, ...added].map(p => ({ ...p, categorySlug: s }))
    })

  const deleteProduct = (slug: string) => {
    if (productsDraft.added.some(p => p.slug === slug)) {
      persistProductsDraft({ ...productsDraft, added: productsDraft.added.filter(p => p.slug !== slug) })
    } else if (!mergedDeleted.has(slug)) {
      persistProductsDraft({ ...productsDraft, deleted: [...productsDraft.deleted, slug] })
    }
  }

  const restoreProduct = (slug: string) => {
    if (productsDraft.deleted.includes(slug)) {
      persistProductsDraft({ ...productsDraft, deleted: productsDraft.deleted.filter(s => s !== slug) })
    } else if (publishedProducts.deleted.includes(slug) && !productsDraft.restored.includes(slug)) {
      persistProductsDraft({ ...productsDraft, restored: [...productsDraft.restored, slug] })
    }
  }

  const addProduct = (product: StoredProduct) => {
    persistProductsDraft({ ...productsDraft, added: [...productsDraft.added, product] })
  }

  const isDeletedProduct = (slug: string) => mergedDeleted.has(slug)
  const isAddedInDraft = (slug: string) => productsDraft.added.some(p => p.slug === slug)

  const discardProductsDraft = () => {
    setProductsDraft({ deleted: [], added: [], restored: [] })
    localStorage.removeItem(PRODUCTS_DRAFT_KEY)
  }

  const mergedProductsDelta = () => {
    const added = [...publishedProducts.added, ...productsDraft.added]
    const addedSlugs = new Set(added.map(p => p.slug))
    const deleted = Array.from(new Set([...publishedProducts.deleted, ...productsDraft.deleted]))
      .filter(s => !addedSlugs.has(s) && !productsDraft.restored.includes(s))
    return { deleted, added }
  }

  const exportProductsJson = () => {
    downloadJson('products.json', mergedProductsDelta())
  }

  const importProductsJson = async (file: File) => {
    const parsed = JSON.parse(await file.text())
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.deleted) || !Array.isArray(parsed.added)) {
      throw new Error('Fișier invalid')
    }
    persistProductsDraft({
      deleted: parsed.deleted.filter((s: unknown) => typeof s === 'string'),
      added: parsed.added,
      restored: [],
    })
  }

  // ── Publicare pe host ──
  // Trimite content.json / products.json către save.php aflat pe hosting,
  // care scrie fișierele în rădăcina site-ului (vezi public/save.php).
  const publishJsonFile = async (file: 'content.json' | 'products.json', data: unknown) => {
    const active = getCmsSession()
    if (!active) throw new Error('Sesiune inexistentă — autentifică-te din nou.')
    const res = await fetch('/save.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: active.token, file, data }),
    })
    if (res.ok) return
    let detail = `HTTP ${res.status}`
    try {
      const parsed = (await res.json()) as { error?: string }
      if (parsed?.error) detail = parsed.error
    } catch {
      // răspunsul nu a fost JSON — păstrăm codul HTTP
    }
    throw new Error(`${file} → ${detail}`)
  }

  const publishAll = async () => {
    setPublishing(true)
    try {
      const contentData = { ...published, ...draft }
      const productsData = mergedProductsDelta()
      await publishJsonFile('content.json', contentData)
      await publishJsonFile('products.json', productsData)

      // Modificările sunt acum pe host: le trecem în "publicat" și golim draft-urile locale.
      setPublished(contentData)
      setPublishedProducts({ deleted: productsData.deleted, added: productsData.added, restored: [] })
      setDraft({})
      localStorage.removeItem(DRAFT_KEY)
      setProductsDraft({ deleted: [], added: [], restored: [] })
      localStorage.removeItem(PRODUCTS_DRAFT_KEY)
    } finally {
      setPublishing(false)
    }
  }

  return (
    <ContentContext.Provider value={{
      isAdmin,
      currentUser: session ? { user: session.user, name: session.name } : null,
      editMode,
      setEditMode,
      login,
      logout,
      get,
      setValue,
      draftCount: Object.keys(draft).length,
      publishedCount: Object.keys(published).length,
      discardDraft,
      exportJson,
      importJson,
      getCategoryProducts,
      getAllProducts,
      getAdminProducts,
      deleteProduct,
      restoreProduct,
      addProduct,
      isDeletedProduct,
      isAddedInDraft,
      productsDraftCount: productsDraft.deleted.length + productsDraft.added.length + productsDraft.restored.length,
      discardProductsDraft,
      exportProductsJson,
      importProductsJson,
      publishAll,
      publishing,
    }}>
      {children}
    </ContentContext.Provider>
  )
}

export const useContent = () => useContext(ContentContext)

export function Editable({ id, defaultText, className }: { id: string; defaultText: string; className?: string }) {
  const { get, setValue, editMode } = useContent()
  const value = get(id, defaultText)

  if (!editMode) {
    return <span className={className}>{value}</span>
  }

  return (
    <span
      className={`${className ?? ''} cms-editable`}
      contentEditable
      suppressContentEditableWarning
      onClick={e => e.stopPropagation()}
      onKeyDown={e => {
        if (e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
      onBlur={e => {
        const next = e.currentTarget.innerText.trim()
        if (next && next !== value) setValue(id, next)
      }}
    >
      {value}
    </span>
  )
}

export function EditableImage({ id, src, alt = '', className }: { id: string; src: string; alt?: string; className?: string }) {
  const { get, setValue, editMode } = useContent()
  const current = get(id, src)

  if (!editMode) {
    return <img src={current} alt={alt} className={className} />
  }

  return (
    <span className="cms-img-wrap">
      <img src={current} alt={alt} className={className} />
      <button
        type="button"
        className="cms-img-btn"
        title="Schimbă imaginea"
        onClick={e => {
          e.stopPropagation()
          const next = window.prompt(
            'Introdu calea noii imagini (ex. /img/fisier.png) sau un URL complet.\nFișierul trebuie încărcat mai întâi pe hosting în folderul /img/.',
            current
          )
          if (next && next.trim()) setValue(id, next.trim())
        }}
      >
        ✎
      </button>
    </span>
  )
}

export function AdminBar() {
  const { isAdmin, currentUser, editMode, setEditMode, draftCount, productsDraftCount, exportJson, discardDraft, publishAll, publishing, logout } = useContent()
  if (!isAdmin) return null

  return (
    <div className="cms-bar">
      <button
        type="button"
        className={`cms-bar-btn${editMode ? ' cms-bar-btn--on' : ''}`}
        onClick={() => setEditMode(!editMode)}
      >
        {editMode ? 'Editare: ON' : 'Editare: OFF'}
      </button>
      <span className="cms-bar-info">
        {draftCount} texte · {productsDraftCount} produse în draft{currentUser ? ` · ${currentUser.name}` : ''}
      </span>
      <button
        type="button"
        className="cms-bar-btn cms-bar-btn--publish"
        onClick={() => { void publishAll() }}
        disabled={publishing}
      >
        {publishing ? 'Se publică…' : '✅ Publică pe site'}
      </button>
      <button type="button" className="cms-bar-btn" onClick={exportJson}>
        Exportă content.json
      </button>
      <button type="button" className="cms-bar-btn" onClick={discardDraft}>
        Renunță la draft
      </button>
      <button type="button" className="cms-bar-btn" onClick={logout}>
        Ieșire
      </button>
    </div>
  )
}
