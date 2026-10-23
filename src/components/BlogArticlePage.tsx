import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './BlogArticlePage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import blogArticles, { type ArticleSection } from './blogArticlesData'
import { Editable, EditableImage } from './ContentContext'

const popularLinks = [
  { title: 'Top 5 Greșeli Care Încetinesc un Restaurant', href: '/blog/reducere-pierderi-horeca', readTime: '5 min' },
  { title: 'Ce Înseamnă Gestiune Integrată pentru HoReCa', href: '/blog/automatizare-horeca', readTime: '7 min' },
  { title: 'Cum Alegi Cel Mai Bun Sistem POS', href: '/blog/pos-cafenele', readTime: '6 min' },
]

const categories = [
  'Automatizare Restaurante', 'Automatizare Cafenele', 'Fast Food & Delivery',
  'Gestiune HoReCa', 'POS & Fiscalizare', 'Digital Signage',
]

function renderSection(s: ArticleSection, i: number, slug: string) {
  const id = `blogarticle.${slug}.s.${i}`
  switch (s.type) {
    case 'h2':
      return <h2 id={s.id} key={i} className="ba-h2"><Editable id={id} defaultText={s.text} /></h2>
    case 'h3':
      return <h3 key={i} className="ba-h3"><Editable id={id} defaultText={s.text} /></h3>
    case 'p':
      return <p key={i} className="ba-p"><Editable id={id} defaultText={s.text} /></p>
    case 'ul':
      return (
        <ul key={i} className="ba-ul">
          {s.items.map((item, j) => <li key={j}><Editable id={`${id}.${j}`} defaultText={item} /></li>)}
        </ul>
      )
    case 'highlight':
      return (
        <div key={i} className="ba-highlight">
          <p><Editable id={id} defaultText={s.text} /></p>
        </div>
      )
    default:
      return null
  }
}

function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = blogArticles.find(a => a.slug === slug)

  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  if (!article) {
    return (
      <div className="ba-page">
        <Header />
        <div className="ba-not-found">
          <h1>Articol negăsit</h1>
          <Link to="/blog">← Înapoi la blog</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const toc = article.sections.filter(s => s.type === 'h2') as { type: 'h2'; id: string; text: string }[]
  const related = blogArticles.filter(a => a.slug !== article.slug).slice(0, 3)
  const articleIndex = blogArticles.findIndex(a => a.slug === slug)
  const altImg = ['/img/blog01.svg', '/img/blog02.svg', '/img/blog03.svg', '/img/blog04.svg', '/img/blog05.svg'][(articleIndex + 1) % 5]
  const midPoint = Math.floor(article.sections.length / 2)

  return (
    <div className="ba-page">
      <SEO
        title={article.title}
        description={article.metaDesc || article.intro || article.title}
        canonical={`/blog/${article.slug}`}
        ogType="article"
        keywords={`${article.category}, automatizare HoReCa, sisteme POS, software restaurant, ${article.title.toLowerCase().split(' ').slice(0, 5).join(', ')}`}
        breadcrumbs={[
          { name: 'Acasă', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: article.title, url: `/blog/${article.slug}` },
        ]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.metaDesc || article.intro || article.title,
            url: `https://rsistems.ro/blog/${article.slug}`,
            datePublished: article.date,
            dateModified: article.date,
            image: `https://rsistems.ro${article.img}`,
            author: { '@type': 'Organization', name: 'RSistems', url: 'https://rsistems.ro' },
            publisher: {
              '@type': 'Organization',
              name: 'RSistems',
              url: 'https://rsistems.ro',
              logo: { '@type': 'ImageObject', url: 'https://rsistems.ro/img/Logo.svg' },
            },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `https://rsistems.ro/blog/${article.slug}` },
            inLanguage: 'ro',
          },
          ...(article.faq.length > 0 ? [{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faq.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }] : []),
        ]}
      />
      <Header />

      {/* ── Hero (split layout) ── */}
      <section className="ba-hero">
        <div className="ba-hero-left">
          <div className="ba-breadcrumb">
            <Link to="/"><Editable id="ba.breadcrumb.home" defaultText="Acasă" /></Link>
            <span>/</span>
            <Link to="/blog"><Editable id="ba.breadcrumb.blog" defaultText="Blog" /></Link>
            <span>/</span>
            <span><Editable id={`blogarticle.${article.slug}.category`} defaultText={article.category} /></span>
          </div>
          <div className="ba-meta">
            <span className="ba-category-tag"><Editable id={`blogarticle.${article.slug}.category`} defaultText={article.category} /></span>
            <span className="ba-dot">·</span>
            <span><Editable id={`blogarticle.${article.slug}.date`} defaultText={article.date} /></span>
            <span className="ba-dot">·</span>
            <span><Editable id={`blogarticle.${article.slug}.readtime`} defaultText={`${article.readTime} lectură`} /></span>
          </div>
          <h1 className="ba-title"><Editable id={`blogarticle.${article.slug}.title`} defaultText={article.title} /></h1>
          <p className="ba-intro"><Editable id={`blogarticle.${article.slug}.intro`} defaultText={article.intro} /></p>
        </div>
        <div className="ba-hero-right">
          <EditableImage id={`blogarticle.${article.slug}.img`} src={article.img} alt={article.title} className="ba-hero-img" />
        </div>
      </section>

      {/* ── Content + Sidebar ── */}
      <div className="ba-content-wrap">
        <article className="ba-article">
          {article.sections.flatMap((s, i) => {
            const node = renderSection(s, i, article.slug)
            const imgBreak = i === midPoint ? [
              <div key="ba-mid-img" className="ba-inline-img">
                <img src={altImg} alt="" />
              </div>
            ] : []
            return node ? [node, ...imgBreak] : imgBreak
          })}

          {/* FAQ */}
          {article.faq.length > 0 && (
            <div className="ba-faq">
              <h2 className="ba-h2" style={{ borderTop: 'none', marginTop: '3rem' }}><Editable id="ba.faq.title" defaultText="Întrebări Frecvente" /></h2>
              {article.faq.map((f, i) => (
                <div key={i} className="ba-faq-item">
                  <h3 className="ba-faq-q"><Editable id={`blogarticle.${article.slug}.faq.${i}.q`} defaultText={f.q} /></h3>
                  <p className="ba-faq-a"><Editable id={`blogarticle.${article.slug}.faq.${i}.a`} defaultText={f.a} /></p>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="ba-cta">
            <h3><Editable id="ba.cta.title" defaultText="Vrei să automatizezi afacerea ta?" /></h3>
            <p><Editable id="ba.cta.desc" defaultText="Contactează echipa RSistems și descoperă soluțiile potrivite pentru restaurantul, cafeneaua sau fast food-ul tău." /></p>
            <a
              href="https://wa.me/40751088772?text=Bun%C4%83!+Vreau+s%C4%83+aflu+mai+multe+despre+automatizare+HoReCa."
              className="ba-cta-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Editable id="ba.cta.btn" defaultText="Cere Consultanță Gratuită" />
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </article>

        {/* ── Sidebar ── */}
        <aside className="ba-sidebar">
          {/* Table of contents */}
          {toc.length > 0 && (
            <div className="ba-sidebar-box">
              <h3 className="ba-sidebar-heading"><Editable id="ba.sidebar.toc" defaultText="Cuprins" /></h3>
              <ul className="ba-toc-list">
                {toc.map((h, i) => (
                  <li key={i}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Popular */}
          <div className="ba-sidebar-box">
            <h3 className="ba-sidebar-heading"><Editable id="ba.sidebar.popular" defaultText="Articole Populare" /></h3>
            <ul className="ba-popular-list">
              {popularLinks.map((p, i) => (
                <li key={i}>
                  <Link to={p.href}>
                    <strong><Editable id={`ba.popular.${i}.title`} defaultText={p.title} /></strong>
                    <span className="ba-pop-time"><Editable id={`ba.popular.${i}.time`} defaultText={p.readTime} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="ba-sidebar-box">
            <h3 className="ba-sidebar-heading"><Editable id="ba.sidebar.categories" defaultText="Categorii" /></h3>
            <ul className="ba-cat-list">
              {categories.map((c, i) => (
                <li key={i}><Link to="/blog"><Editable id={`ba.category.${i}`} defaultText={c} /></Link></li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="ba-sidebar-cta">
            <div className="ba-sidebar-cta-icon">💬</div>
            <h4><Editable id="ba.sidebar.cta.title" defaultText="Ai nevoie de o soluție personalizată?" /></h4>
            <p><Editable id="ba.sidebar.cta.desc" defaultText="Experții RSistems sunt disponibili pentru o consultanță gratuită." /></p>
            <a
              href="https://wa.me/40751088772"
              className="ba-sidebar-cta-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Editable id="ba.sidebar.cta.btn" defaultText="Contactează-ne" />
            </a>
          </div>
        </aside>
      </div>

      {/* ── Related articles ── */}
      {related.length > 0 && (
        <section className="ba-related">
          <h2 className="ba-related-heading"><Editable id="ba.related.heading" defaultText="Articole Similare" /></h2>
          <div className="ba-related-grid">
            {related.map((a, i) => (
              <Link key={i} to={`/blog/${a.slug}`} className="ba-related-card">
                <EditableImage id={`blogarticle.${a.slug}.img`} src={a.img} alt={a.title} className="ba-related-img" />
                <div className="ba-related-body">
                  <span className="ba-related-cat"><Editable id={`blogarticle.${a.slug}.category`} defaultText={a.category} /></span>
                  <h3><Editable id={`blogarticle.${a.slug}.title`} defaultText={a.title} /></h3>
                  <span className="ba-related-time"><Editable id={`blogarticle.${a.slug}.readtime`} defaultText={a.readTime} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── SEO text ── */}
      <section className="ba-seo-text">
        <p>
          <Editable id="ba.seo.text" defaultText="RSistems oferă soluții complete de automatizare HoReCa pentru restaurante, cafenele, baruri, fast food-uri și lanțuri multi-location din România. Sisteme POS profesionale, gestiune integrată, digital signage și suport tehnic dedicat." />
        </p>
      </section>

      <Footer />
    </div>
  )
}

export default BlogArticlePage
