import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './AdminPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { useContent, type StoredProduct } from './ContentContext'
import { CATEGORY_MAP, ACTIVE_CATEGORY_SLUGS } from './productsData'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function fileNameToPath(name: string): string {
  const dot = name.lastIndexOf('.')
  const base = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase() : 'png'
  return `/img/${slugify(base) || 'imagine'}.${ext}`
}

function AdminPage() {
  const {
    isAdmin,
    login,
    logout,
    editMode,
    setEditMode,
    draftCount,
    publishedCount,
    exportJson,
    importJson,
    discardDraft,
    getAdminProducts,
    deleteProduct,
    restoreProduct,
    addProduct,
    isDeletedProduct,
    isAddedInDraft,
    productsDraftCount,
    discardProductsDraft,
    exportProductsJson,
    importProductsJson,
    publishAll,
    publishing,
  } = useContent()

  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [lockedUntil, setLockedUntil] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem('rsistems.cms.loginAttempts') ?? 'null')
      return typeof parsed?.lockedUntil === 'number' ? parsed.lockedUntil : 0
    } catch {
      return 0
    }
  })
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (lockedUntil <= Date.now()) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [lockedUntil])

  const remainingMs = Math.max(0, lockedUntil - now)
  const locked = remainingMs > 0
  const fileRef = useRef<HTMLInputElement>(null)
  const productsFileRef = useRef<HTMLInputElement>(null)

  const [newProduct, setNewProduct] = useState({
    title: '',
    categorySlug: ACTIVE_CATEGORY_SLUGS[0],
    price: '',
    stock_status: 'In stoc',
    image: '',
    description: '',
  })
  const [addError, setAddError] = useState('')
  const [draggingImg, setDraggingImg] = useState(false)

  const allProducts = getAdminProducts(ACTIVE_CATEGORY_SLUGS)

  const formatRemaining = (ms: number) => {
    const s = Math.ceil(ms / 1000)
    if (s < 60) return `${s} sec`
    const m = Math.ceil(s / 60)
    if (m < 60) return `${m} min`
    return `${Math.ceil(m / 60)} h`
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(pass)
    if (res.ok) return
    if (res.lockedUntil > Date.now()) {
      setLockedUntil(res.lockedUntil)
      setNow(Date.now())
      setError(`Prea multe încercări greșite. Încearcă din nou peste ${formatRemaining(res.lockedUntil - Date.now())}.`)
    } else {
      setError('Parolă incorectă.')
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      await importJson(file)
      setInfo('Conținutul a fost importat în draft.')
    } catch {
      setInfo('Fișier invalid — nu s-a putut importa.')
    }
    e.target.value = ''
  }

  const handleImportProducts = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      await importProductsJson(file)
      setInfo('Produsele au fost importate în draft.')
    } catch {
      setInfo('Fișier products.json invalid — nu s-a putut importa.')
    }
    e.target.value = ''
  }

  const handlePublish = async () => {
    if (publishing) return
    setInfo('Se publică pe host…')
    try {
      await publishAll()
      setInfo('✅ Publicat pe site! Modificările sunt vizibile acum pentru toți vizitatorii. Draft-urile locale au fost golite.')
      // Verificăm ce s-a salvat pe host (dublu control anti-cache)
      setTimeout(() => {
        fetch(`/content.json?v=${Date.now()}`, { cache: 'no-store' })
          .then(r => r.json())
          .then(d => {
            const keys = d && typeof d === 'object' ? Object.keys(d).length : 0
            if (keys > 0) setInfo(`✅ Publicat pe site și confirmat pe host (${keys} câmpuri). Panoul poate rămâne deschis.`)
          })
          .catch(() => {})
      }, 1500)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'eroare necunoscută'
      setInfo(`❌ Publicarea a eșuat: ${msg}. Dacă ești pe localhost, publicarea funcționează doar pe site-ul live. Alternativ: export + upload manual în cPanel.`)
    }
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    const title = newProduct.title.trim()
    if (!title) {
      setAddError('Titlul produsului este obligatoriu.')
      return
    }
    const baseSlug = slugify(title) || `produs-${Date.now()}`
    const existing = new Set(allProducts.map(p => p.slug))
    let slug = baseSlug
    let i = 2
    while (existing.has(slug)) slug = `${baseSlug}-${i++}`

    const catLabel = CATEGORY_MAP[newProduct.categorySlug]?.label ?? newProduct.categorySlug
    const product: StoredProduct = {
      slug,
      title,
      category: catLabel,
      categorySlug: newProduct.categorySlug,
      stock_status: newProduct.stock_status,
      price: newProduct.price.trim(),
      images: newProduct.image.trim() ? [newProduct.image.trim()] : [],
      description: newProduct.description.trim(),
      characteristics: '',
      specifications: {},
      tags: [],
      url: '',
    }
    addProduct(product)
    setNewProduct({ title: '', categorySlug: newProduct.categorySlug, price: '', stock_status: 'In stoc', image: '', description: '' })
    setAddError('')
    setInfo(`Produsul „${title}" a fost adăugat în draft. Exportă products.json pentru a-l publica.`)
  }

  return (
    <div className="admin-page">
      <SEO title="Admin" description="Panou de administrare" noindex />
      <Header />
      <main className="admin-main">
        <div className="admin-card">
          <h1>Administrare conținut</h1>

          {!isAdmin ? (
            <>
              <p>Autentifică-te pentru a edita textele și imaginile site-ului.</p>
              <form className="admin-login-form" onSubmit={handleLogin}>
                <input
                  className="admin-login-input"
                  type="password"
                  placeholder="Parolă administrator"
                  value={pass}
                  onChange={e => { setPass(e.target.value); setError('') }}
                  autoComplete="current-password"
                  disabled={locked}
                />
                {locked && <span className="admin-login-error">Blocat — reîncearcă peste {formatRemaining(remainingMs)}.</span>}
                {error && !locked && <span className="admin-login-error">{error}</span>}
                <button type="submit" className="admin-submit" disabled={locked}>Autentificare</button>
              </form>
            </>
          ) : (
            <>
              <div className="admin-stats">
                <div className="admin-stat">
                  <div className="admin-stat-num">{draftCount}</div>
                  <div className="admin-stat-label">Texte în draft</div>
                </div>
                <div className="admin-stat">
                  <div className="admin-stat-num">{publishedCount}</div>
                  <div className="admin-stat-label">Câmpuri publicate</div>
                </div>
              </div>

              <p><strong>Cum funcționează:</strong></p>
              <ol className="admin-steps">
                <li>Activezi modul „Editare" (jos, pe orice pagină).</li>
                <li>Dai click pe texte sau imagini și le modifici direct pe pagină.</li>
                <li>Modificările se salvează automat în draft (local, în browser).</li>
                <li>Apesi <strong>„Publică pe site"</strong> — panoul transmite singur <code>content.json</code> și <code>products.json</code> pe host. Nu e nevoie de cPanel.</li>
                <li>Toți vizitatorii văd imediat modificările.</li>
              </ol>
              <p className="admin-note">Dacă publicarea eșuează (ex. scriptul <code>save.php</code> nu e încă pe host), folosește varianta manuală: export + încărcare în cPanel.</p>

              <div className="admin-actions">
                <button className="admin-submit admin-submit--publish" onClick={handlePublish} disabled={publishing}>
                  {publishing ? 'Se publică…' : '✅ Publică pe site (content + produse)'}
                </button>
                <button className="admin-submit" onClick={() => setEditMode(!editMode)}>
                  {editMode ? 'Oprește editarea' : 'Pornește editarea'}
                </button>
                <button className="admin-submit admin-submit--ghost" onClick={exportJson}>
                  Exportă content.json
                </button>
                <button className="admin-submit admin-submit--ghost" onClick={() => fileRef.current?.click()}>
                  Importă content.json
                </button>
                <input
                  ref={fileRef}
                  className="admin-file-input"
                  type="file"
                  accept="application/json"
                  onChange={handleImport}
                />
                <button className="admin-submit admin-submit--danger" onClick={discardDraft}>
                  Renunță la draft texte ({draftCount})
                </button>
                <button className="admin-submit admin-submit--danger" onClick={logout}>
                  Delogare
                </button>
              </div>

              {info && <p>{info}</p>}
              <Link to="/" className="admin-back">← Înapoi la site</Link>
            </>
          )}
        </div>

        {isAdmin && (
          <div className="admin-card">
            <h1>Produse (catalog)</h1>
            <div className="admin-stats">
              <div className="admin-stat">
                <div className="admin-stat-num">{allProducts.length}</div>
                <div className="admin-stat-label">Produse în catalog</div>
              </div>
              <div className="admin-stat">
                <div className="admin-stat-num">{productsDraftCount}</div>
                <div className="admin-stat-label">Modificări în draft</div>
              </div>
            </div>

            <form className="admin-product-form" onSubmit={handleAddProduct}>
              <p><strong>Adaugă produs nou</strong></p>
              <div className="admin-product-grid">
                <input
                  className="admin-login-input"
                  type="text"
                  placeholder="Titlu produs *"
                  value={newProduct.title}
                  onChange={e => setNewProduct(p => ({ ...p, title: e.target.value }))}
                />
                <select
                  className="admin-login-input"
                  value={newProduct.categorySlug}
                  onChange={e => setNewProduct(p => ({ ...p, categorySlug: e.target.value }))}
                >
                  {ACTIVE_CATEGORY_SLUGS.map(slug => (
                    <option key={slug} value={slug}>{CATEGORY_MAP[slug]?.label ?? slug}</option>
                  ))}
                </select>
                <input
                  className="admin-login-input"
                  type="text"
                  placeholder="Preț (ex. 1299 RON)"
                  value={newProduct.price}
                  onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))}
                />
                <select
                  className="admin-login-input"
                  value={newProduct.stock_status}
                  onChange={e => setNewProduct(p => ({ ...p, stock_status: e.target.value }))}
                >
                  <option value="In stoc">In stoc</option>
                  <option value="Stoc epuizat">Stoc epuizat</option>
                  <option value="">Fără status</option>
                </select>
                <div
                  className={`admin-dropzone${draggingImg ? ' admin-dropzone--over' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDraggingImg(true) }}
                  onDragLeave={() => setDraggingImg(false)}
                  onDrop={e => {
                    e.preventDefault()
                    setDraggingImg(false)
                    const file = e.dataTransfer.files?.[0]
                    if (file) setNewProduct(p => ({ ...p, image: fileNameToPath(file.name) }))
                  }}
                >
                  <input
                    className="admin-login-input"
                    type="text"
                    placeholder="Imagine: link, cale /img/… sau trage fișierul aici"
                    value={newProduct.image}
                    onChange={e => setNewProduct(p => ({ ...p, image: e.target.value }))}
                  />
                  <small className="admin-dropzone-hint">Drag & drop completează doar calea — fișierul se încarcă separat pe hosting în <code>public/img/</code></small>
                </div>
                <textarea
                  className="admin-login-input"
                  placeholder="Descriere"
                  rows={2}
                  value={newProduct.description}
                  onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                />
              </div>
              {addError && <span className="admin-login-error">{addError}</span>}
              <button type="submit" className="admin-submit">Adaugă produs</button>
            </form>

            <div className="admin-products-list">
              {allProducts.map(p => {
                const deleted = isDeletedProduct(p.slug)
                const added = isAddedInDraft(p.slug)
                return (
                  <div key={p.slug} className={`admin-product-row${deleted ? ' admin-product-row--deleted' : ''}`}>
                    <img src={p.images?.[0] || '/img/blogph.svg'} alt="" className="admin-product-thumb" />
                    <div className="admin-product-info">
                      <span className="admin-product-title">
                        {p.title}
                        {added && <em className="admin-product-badge">nou</em>}
                        {deleted && <em className="admin-product-badge admin-product-badge--del">șters</em>}
                      </span>
                      <span className="admin-product-meta">{CATEGORY_MAP[p.categorySlug]?.label ?? p.categorySlug} · {p.price || 'fără preț'}</span>
                    </div>
                    {deleted ? (
                      <button type="button" className="admin-product-btn" onClick={() => restoreProduct(p.slug)}>Restaurează</button>
                    ) : (
                      <button type="button" className="admin-product-btn admin-product-btn--del" onClick={() => deleteProduct(p.slug)}>Șterge</button>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="admin-actions">
              <button className="admin-submit admin-submit--publish" onClick={handlePublish} disabled={publishing}>
                {publishing ? 'Se publică…' : '✅ Publică pe site (content + produse)'}
              </button>
              <button className="admin-submit admin-submit--ghost" onClick={exportProductsJson}>
                Exportă products.json
              </button>
              <button className="admin-submit admin-submit--ghost" onClick={() => productsFileRef.current?.click()}>
                Importă products.json
              </button>
              <input
                ref={productsFileRef}
                className="admin-file-input"
                type="file"
                accept="application/json"
                onChange={handleImportProducts}
              />
              <button className="admin-submit admin-submit--danger" onClick={discardProductsDraft}>
                Renunță la draft produse ({productsDraftCount})
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default AdminPage
