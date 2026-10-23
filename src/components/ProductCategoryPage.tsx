import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './ProductCategoryPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { CATEGORY_MAP, ACTIVE_CATEGORY_SLUGS, type Product } from './productsData'
import { useContent, Editable, EditableImage } from './ContentContext'

function ProductCategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const { getCategoryProducts } = useContent()

  const config = slug ? CATEGORY_MAP[slug] : undefined
  const products: Product[] = config ? getCategoryProducts(slug!) : []

  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('[data-animate], [data-stagger]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [slug])

  if (!config) {
    return (
      <div className="pc-page">
        <Header />
        <div className="pc-not-found">
          <h2>Categorie negăsită</h2>
          <Link to="/" className="pc-back-link">← Înapoi acasă</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="pc-page">
      <SEO
        title={`${config.label} – Echipamente HoReCa`}
        description={`Descoperă gama de ${config.label.toLowerCase()} RSistems. Echipamente profesionale pentru restaurante, cafenele și baruri din România.`}
        canonical={`/produse/${slug}`}
      />
      <Header />

      {/* Hero */}
      <section className="pc-hero">
        <div className="pc-hero-overlay" />
        <img src="/img/tip-bg.svg" alt="" className="pc-hero-bg" />
        <div className="pc-hero-content">
          <nav className="pc-breadcrumb">
            <Link to="/">Acasă</Link>
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none"><path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span>Produse</span>
            <svg width="6" height="10" viewBox="0 0 6 10" fill="none"><path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span className="pc-breadcrumb-current">{config.label}</span>
          </nav>
          <div className="pc-hero-title-row">
            <div className="pc-hero-icon-wrap">
              <img src={config.icon} alt="" className="pc-hero-icon" />
            </div>
            <div>
              <h1 className="pc-hero-heading"><Editable id={`shop.category.${slug}`} defaultText={config.label} /></h1>
              <p className="pc-hero-sub">{products.length} <Editable id="pc.count" defaultText="produse disponibile" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="pc-body">
        <aside className="pc-sidebar">
          {/* Category navigation */}
          <div className="pc-sidebar-box">
            <h3 className="pc-sidebar-title">Categorii</h3>
            <ul className="pc-sidebar-list">
              {ACTIVE_CATEGORY_SLUGS.map(catSlug => {
                const cat = CATEGORY_MAP[catSlug]
                if (!cat) return null
                return (
                  <li key={catSlug}>
                    <Link
                      to={`/produse/${catSlug}`}
                      className={`pc-sidebar-btn${slug === catSlug ? ' active' : ''}`}
                    >
                      <span className="pc-sidebar-cat-label">
                        <img src={cat.icon} alt="" className="pc-sidebar-cat-icon" />
                        <Editable id={`shop.category.${catSlug}`} defaultText={cat.label} />
                      </span>
                      <span className="pc-sidebar-count">{getCategoryProducts(catSlug).length}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="pc-sidebar-cta">
            <div className="pc-sidebar-cta-icon">💬</div>
            <p><Editable id="pc.help" defaultText="Ai nevoie de ajutor la alegerea produsului?" /></p>
            <a href="https://wa.me/40751088772?text=Bun%C4%83!+Am+nevoie+de+ajutor." target="_blank" rel="noopener noreferrer" className="pc-sidebar-cta-btn">
              <Editable id="pc.help.btn" defaultText="Contactăm acum" />
            </a>
          </div>
        </aside>

        <main className="pc-main">
          <div className="pc-subcategory" data-animate>
            <div className="pc-sub-header">
              <h2 className="pc-sub-heading"><Editable id={`shop.category.${slug}`} defaultText={config.label} /></h2>
              <span className="pc-sub-count">{products.length} <Editable id="pc.count.short" defaultText="produse" /></span>
            </div>
            <div className="pc-grid" data-stagger>
              {products.map((p, i) => (
                <ProductCard key={i} product={p} categorySlug={slug!} />
              ))}
            </div>
          </div>
          {products.length === 0 && <p className="pc-no-results"><Editable id="pc.noresults" defaultText="Niciun produs găsit." /></p>}
        </main>
      </div>

      <Footer />
    </div>
  )
}

function ProductCard({ product, categorySlug }: { product: Product; categorySlug: string }) {
  const [imgIdx, setImgIdx] = useState(0)
  const { get } = useContent()
  const img = get(`product.${product.slug}.img.${imgIdx}`, product.images?.[imgIdx] || '/img/blogph.svg')
  const descFull = get(`product.${product.slug}.description`, product.description ?? '')
  const desc = descFull.slice(0, 110) + (descFull.length > 110 ? '…' : '')

  return (
    <Link
      to={`/produse/${categorySlug}/${product.slug}`}
      className="pc-card"
      onMouseEnter={() => product.images?.[1] && setImgIdx(1)}
      onMouseLeave={() => setImgIdx(0)}
    >
      <div className="pc-card-img-wrap">
        <EditableImage id={`product.${product.slug}.img.${imgIdx}`} src={img} alt={product.title} className="pc-card-img" />
        {product.stock_status && (
          <span className={`pc-stock ${product.stock_status === 'In stoc' ? 'in' : 'out'}`}>
            <Editable id={`product.${product.slug}.stock`} defaultText={product.stock_status} />
          </span>
        )}

      </div>
      <div className="pc-card-body">
        {product.category && <span className="pc-card-tag"><Editable id={`product.${product.slug}.category`} defaultText={product.category} /></span>}
        <h3 className="pc-card-title"><Editable id={`product.${product.slug}.title`} defaultText={product.title} /></h3>
        <p className="pc-card-desc">{desc}</p>
        <div className="pc-card-footer">
          <span />
          <span className="pc-card-btn">
            <Editable id="pc.card.btn" defaultText="Vezi produs" />
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ProductCategoryPage
