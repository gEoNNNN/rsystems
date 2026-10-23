import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './MagazinPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { CATEGORY_MAP, ACTIVE_CATEGORY_SLUGS, type Product } from './productsData'
import { useAuth } from './AuthContext'
import { useContent, Editable, EditableImage } from './ContentContext'

function MagazinPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('toate')
  const { isPartner } = useAuth()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('[data-animate], [data-stagger]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const { getAllProducts, getCategoryProducts } = useContent()

  const allProducts = getAllProducts(ACTIVE_CATEGORY_SLUGS)

  const filteredProducts = allProducts.filter(p => {
    if (selectedCategory !== 'toate' && p.categorySlug !== selectedCategory) return false
    return true
  })

  return (
    <div className="magazin-page">
      <SEO
        title="Magazin RSistems - Echipamente pentru Restaurante, Cafenele și Baruri"
        description="Echipamente performante pentru restaurante eficiente. Descoperă gama completă de produse RSistems: POS, imprimante, cântare, scanere și multe altele."
        canonical="/magazin"
      />
      <Header />

      <section className="magazin-hero">
        <div className="magazin-hero-overlay" />
        <img src="/img/tip-bg.svg" alt="" className="magazin-hero-bg" />
        <div className="magazin-hero-content">
          <h1 className="magazin-hero-title"><Editable id="shop.hero.title" defaultText="Magazin RSistems" /></h1>
          <p className="magazin-hero-subtitle"><Editable id="shop.hero.subtitle" defaultText="Echipamente performante pentru restaurante eficiente." /></p>
          <div className="magazin-hero-features">
            <div className="magazin-hero-feature">
              <img src="/img/comenzi.svg" alt="Livrare" />
              <span><Editable id="shop.hero.f1" defaultText="Livrare rapidă" /></span>
            </div>
            <div className="magazin-hero-feature">
              <img src="/img/rapoarte.svg" alt="Compatibile" />
              <span><Editable id="shop.hero.f2" defaultText="Compatibile cu soluțiile RSistems" /></span>
            </div>
            <div className="magazin-hero-feature">
              <img src="/img/suport.svg" alt="Suport" />
              <span><Editable id="shop.hero.f3" defaultText="Suport tehnic operațional" /></span>
            </div>
            <div className="magazin-hero-feature">
              <img src="/img/optimizare.svg" alt="Flexibilitate" />
              <span><Editable id="shop.hero.f4" defaultText="Plată flexibilă" /></span>
            </div>
          </div>
        </div>
      </section>

      <div className="magazin-body">
        <aside className="magazin-sidebar">
          <div className="magazin-sidebar-box">
            <h3 className="magazin-sidebar-title"><Editable id="shop.sidebar.title" defaultText="Categorii de produse" /></h3>
            <ul className="magazin-sidebar-list">
              <li>
                <button
                  className={`magazin-sidebar-btn${selectedCategory === 'toate' ? ' active' : ''}`}
                  onClick={() => setSelectedCategory('toate')}
                >
                  <span className="magazin-sidebar-cat-label">
                    <img src="/img/iPOS.svg" alt="" className="magazin-sidebar-cat-icon" />
                    <Editable id="shop.sidebar.all" defaultText="Toate produsele" />
                  </span>
                  <span className="magazin-sidebar-count">{allProducts.length}</span>
                </button>
              </li>
              {ACTIVE_CATEGORY_SLUGS.map(catSlug => {
                const cat = CATEGORY_MAP[catSlug]
                if (!cat) return null
                return (
                  <li key={catSlug}>
                    <button
                      className={`magazin-sidebar-btn${selectedCategory === catSlug ? ' active' : ''}`}
                      onClick={() => setSelectedCategory(catSlug)}
                    >
                      <span className="magazin-sidebar-cat-label">
                        <img src={cat.icon} alt="" className="magazin-sidebar-cat-icon" />
                        <Editable id={`shop.category.${catSlug}`} defaultText={cat.label} />
                      </span>
                      <span className="magazin-sidebar-count">{getCategoryProducts(catSlug).length}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="magazin-sidebar-box">
            <div className="magazin-help-icon">💬</div>
            <h3 className="magazin-help-title"><Editable id="shop.help.title" defaultText="Ai nevoie de ajutor?" /></h3>
            <p className="magazin-help-text"><Editable id="shop.help.text" defaultText="Echipa noastră te ajută să alegi produsele potrivite pentru afacerea ta." /></p>
            <a
              href="https://wa.me/40751088772?text=Bună! Am nevoie de ajutor."
              target="_blank"
              rel="noopener noreferrer"
              className="magazin-help-btn"
            >
              <Editable id="shop.help.btn" defaultText="Contactează-ne" />
            </a>
          </div>
        </aside>

        <main className="magazin-main">
          <div className="magazin-toolbar">
            <div className="magazin-toolbar-left">
              <h2 className="magazin-toolbar-title">
                {selectedCategory === 'toate' ? 'Toate produsele' : CATEGORY_MAP[selectedCategory]?.label}
              </h2>
              <span className="magazin-toolbar-count">{filteredProducts.length} produse găsite</span>
            </div>
            <div className="magazin-toolbar-right">
              <select className="magazin-sort-select">
                <option>Sortează după</option>
                <option>Cele mai populare</option>
                <option>Preț crescător</option>
                <option>Preț descrescător</option>
              </select>
            </div>
          </div>

          <div className="magazin-grid" data-stagger>
            {filteredProducts.map((p, i) => (
              <ProductCard key={i} product={p} categorySlug={p.categorySlug} isPartner={isPartner} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="magazin-no-results">
              <p><Editable id="shop.noresults" defaultText="Nu am găsit produse care să corespundă criteriilor tale." /></p>
            </div>
          )}
        </main>
      </div>

      <section className="magazin-cta" data-animate>
        <div className="magazin-cta-content">
          <h2 className="magazin-cta-title"><Editable id="shop.cta.title" defaultText="Nu ești sigur ce echipamente ai nevoie?" /></h2>
          <p className="magazin-cta-text">
            <Editable id="shop.cta.text" defaultText="Echipa noastră te ajută să alegi soluția perfectă pentru afacerea ta și îți oferă o ofertă personalizată." />
          </p>
          <a
            href="https://wa.me/40751088772?text=Bună! Vreau o ofertă personalizată."
            target="_blank"
            rel="noopener noreferrer"
            className="magazin-cta-btn"
          >
            <Editable id="shop.cta.btn" defaultText="Solicită ofertă" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function ProductCard({ product, categorySlug, isPartner }: { product: Product; categorySlug: string; isPartner: boolean }) {
  const [imgIdx, setImgIdx] = useState(0)
  const { get } = useContent()
  const img = get(`product.${product.slug}.img.${imgIdx}`, product.images?.[imgIdx] || '/img/blogph.svg')
  const descFull = get(`product.${product.slug}.description`, product.description ?? '')
  const desc = descFull.slice(0, 90) + (descFull.length > 90 ? '…' : '')

  return (
    <Link
      to={`/produse/${categorySlug}/${product.slug}`}
      className="magazin-card"
      onMouseEnter={() => product.images?.[1] && setImgIdx(1)}
      onMouseLeave={() => setImgIdx(0)}
    >
      <div className="magazin-card-img-wrap">
        <EditableImage id={`product.${product.slug}.img.${imgIdx}`} src={img} alt={product.title} className="magazin-card-img" />
        {product.stock_status && (
          <span className={`magazin-stock ${product.stock_status === 'In stoc' ? 'in' : 'out'}`}>
            <Editable id={`product.${product.slug}.stock`} defaultText={product.stock_status} />
          </span>
        )}
      </div>
      <div className="magazin-card-body">
        {product.category && <span className="magazin-card-tag"><Editable id={`product.${product.slug}.category`} defaultText={product.category} /></span>}
        <h3 className="magazin-card-title"><Editable id={`product.${product.slug}.title`} defaultText={product.title} /></h3>
        <p className="magazin-card-desc">{desc}</p>
        <div className="magazin-card-footer">
          <button className="magazin-card-btn-details"><Editable id="shop.card.details" defaultText="Vezi detalii" /></button>
          {isPartner ? (
            <div className="magazin-card-price"><Editable id={`product.${product.slug}.price`} defaultText={product.price || 'Preț la cerere'} /></div>
          ) : (
            <button className="magazin-card-btn-order"><Editable id="shop.card.order" defaultText="Solicită ofertă" /></button>
          )}
        </div>
      </div>
    </Link>
  )
}

export default MagazinPage
