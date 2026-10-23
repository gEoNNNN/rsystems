import { useState, useEffect, useRef } from 'react'
import './ParteneriPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { FiDollarSign, FiAward } from 'react-icons/fi'
import { Editable, EditableImage } from './ContentContext'

const partnerLogos = [
  '/img/logoparteneri/27.sushi_master_png.png',
  '/img/logoparteneri/LogoDesktop.png',
  '/img/logoparteneri/Logo_Rem_s.png',
  '/img/logoparteneri/baneasa-logo-maramura.jpg',
  '/img/logoparteneri/bosco-meaning-forest.jpg',
  '/img/logoparteneri/223207132_1662595560618228_7621162525100529872_n.jpg',
  '/img/logoparteneri/328154078_940766720248327_5305514490057701471_n.jpg',
  '/img/logoparteneri/347796824_1447988932613792_6813527696715963790_n.jpg',
  '/img/logoparteneri/431080677_786494806847675_8878245591464981613_n.jpg',
  '/img/logoparteneri/461414983_956360793189966_803625503366461516_n.jpg',
  '/img/logoparteneri/IOS Icon - 1.png',
  '/img/logoparteneri/images (1).jpg',
]

function ParteneriPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    activity: '',
    message: ''
  })

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('[data-animate], [data-stagger]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Bună! Vreau să devin partener RSistems.%0A%0ANume: ${formData.name}%0AEmail: ${formData.email}%0ATelefon: ${formData.phone}%0ACompanie: ${formData.company}%0ATip activitate: ${formData.activity}%0AMesaj: ${formData.message}`
    window.open(`https://wa.me/40751088772?text=${message}`, '_blank')
  }

  return (
    <div className="parteneri-page">
      <SEO
        title="Devino Partener RSistems - Creștem împreună"
        description="Oferă clienților tăi soluții performante pentru automatizarea restaurantelor și descoperă o nouă sursă de venit cu programul de parteneriat RSistems."
        canonical="/devino-partener"
      />
      <Header />

      <section className="parteneri-hero">
        <div className="parteneri-hero-bg-glow" />
        <div className="parteneri-hero-dots" />
        <div className="parteneri-hero-container">
          <div className="parteneri-hero-left">
            <h1 className="parteneri-hero-title">
              <Editable id="part.hero.title.1" defaultText="Construim viitorul" /><br/>
              <span className="parteneri-hero-accent"><Editable id="part.hero.accent" defaultText="HoReCa" /></span> <Editable id="part.hero.title.2" defaultText="împreună" />
            </h1>
            <p className="parteneri-hero-subtitle">
              <Editable id="part.hero.sub" defaultText="Oferă clienților tăi soluții performante pentru automatizarea restaurantelor și descoperă o nouă sursă de venit." />
            </p>
            <div className="parteneri-hero-stats">
              <div className="parteneri-hero-stat">
                <span className="parteneri-hero-stat-val"><Editable id="part.stat.1.val" defaultText="500+" /></span>
                <span className="parteneri-hero-stat-label"><Editable id="part.stat.1.label" defaultText="Clienți deserviți" /></span>
              </div>
              <div className="parteneri-hero-stat-sep" />
              <div className="parteneri-hero-stat">
                <span className="parteneri-hero-stat-val"><Editable id="part.stat.2.val" defaultText="30+" /></span>
                <span className="parteneri-hero-stat-label"><Editable id="part.stat.2.label" defaultText="Parteneri activi" /></span>
              </div>
              <div className="parteneri-hero-stat-sep" />
              <div className="parteneri-hero-stat">
                <span className="parteneri-hero-stat-val"><Editable id="part.stat.3.val" defaultText="24h" /></span>
                <span className="parteneri-hero-stat-label"><Editable id="part.stat.3.label" defaultText="Timp de răspuns" /></span>
              </div>
            </div>
            <div className="parteneri-hero-btns">
              <a href="#formular" className="parteneri-hero-btn" onClick={scrollTo('formular')}>
                <Editable id="part.hero.btn.1" defaultText="Devino partener" />
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#cum-functioneaza" className="parteneri-hero-btn-ghost" onClick={scrollTo('cum-functioneaza')}>
                <Editable id="part.hero.btn.2" defaultText="Cum funcționează" />
                <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                  <path d="M10 5v10M5 12.5L10 17.5L15 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="parteneri-hero-right">
            <div className="parteneri-hero-img-wrap">
              <div className="parteneri-hero-img-glow" />
              <EditableImage id="part.hero.img" src="/img/pos-1.jpg" alt="Parteneriat RSistems" className="parteneri-hero-image" />
              <div className="parteneri-hero-card parteneri-hero-card--tl">
                <div className="parteneri-hero-card-icon"><FiDollarSign size={22} color="#1fb6b2" /></div>
                <div className="parteneri-hero-card-text">
                  <span className="parteneri-hero-card-val"><Editable id="part.hero.card.1.val" defaultText="Comisioane atractive" /></span>
                  <span className="parteneri-hero-card-sub"><Editable id="part.hero.card.1.sub" defaultText="La fiecare client recomandat" /></span>
                </div>
              </div>
              <div className="parteneri-hero-card parteneri-hero-card--br">
                <div className="parteneri-hero-card-icon"><FiAward size={22} color="#1fb6b2" /></div>
                <div className="parteneri-hero-card-text">
                  <span className="parteneri-hero-card-val"><Editable id="part.hero.card.2.val" defaultText="Partener certificat" /></span>
                  <span className="parteneri-hero-card-sub"><Editable id="part.hero.card.2.sub" defaultText="Training & materiale incluse" /></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="parteneri-logos" data-animate>
        <div className="parteneri-logos-header">
          <h2 className="parteneri-logos-title"><Editable id="part.logos.title" defaultText="Partenerii noștri de încredere" /></h2>
        </div>
        <LogoCarousel logos={partnerLogos} />
      </section>

      <section className="parteneri-benefits" data-animate>
        <div className="parteneri-benefits-header">
          <p className="parteneri-section-eyebrow"><Editable id="part.benefits.eyebrow" defaultText="De ce să devii partener RSistems" /></p>
          <h2 className="parteneri-benefits-title"><Editable id="part.benefits.title" defaultText="Avantaje pentru tine și clienții tăi" /></h2>
        </div>
        <div className="parteneri-benefits-grid" data-stagger>
          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <img src="/img/comenzi.svg" alt="Soluții complete" />
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.0.title" defaultText="Soluții complete HoReCa" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.0.text" defaultText="Acces la un portofoliu complet de software și hardware pentru restaurante, cafenele și baruri." />
            </p>
          </div>

          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <img src="/img/rapoarte.svg" alt="Parteneriat profitabil" />
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.1.title" defaultText="Parteneriat profitabil" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.1.text" defaultText="Creează o nouă sursă de venit și câștigă comisioane atractive din fiecare proiect sau client recomandat." />
            </p>
          </div>

          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <img src="/img/suport.svg" alt="Suport dedicat" />
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.2.title" defaultText="Suport dedicat" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.2.text" defaultText="Echipa noastră tehnici și de vânzări te ajută la fiecare pas, de la prezentare până la implementare." />
            </p>
          </div>

          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <img src="/img/optimizare.svg" alt="Training și certificare" />
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.3.title" defaultText="Training și certificare" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.3.text" defaultText="Instruire completă pe produse și acces la materiale de marketing pentru a-ți prezenta oferta." />
            </p>
          </div>

          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <img src="/img/integrare.svg" alt="Marketing și materiale" />
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.4.title" defaultText="Marketing și materiale dedicate" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.4.text" defaultText="Beneficiezi de materiale promoționale, prezentări și suport pentru promovarea soluțiilor RSistems." />
            </p>
          </div>

          <div className="parteneri-benefit-card">
            <div className="parteneri-benefit-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="#1fb6b2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="#1fb6b2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="22.08" x2="12" y2="12" stroke="#1fb6b2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="parteneri-benefit-title"><Editable id="part.benefit.5.title" defaultText="Flexibilitate în colaborare" /></h3>
            <p className="parteneri-benefit-text">
              <Editable id="part.benefit.5.text" defaultText="Adaptăm programul de parteneriat la nevoile tale specifice și ale clienților tăi." />
            </p>
          </div>
        </div>
      </section>

      <section className="parteneri-program" data-animate>
        <div className="parteneri-program-split">
          <div className="parteneri-program-left">
            <p className="parteneri-section-eyebrow"><Editable id="part.program.eyebrow" defaultText="Pentru cine este programul" /></p>
            <h2 className="parteneri-program-title"><Editable id="part.program.title" defaultText="Căutăm parteneri ambițioși ca tine" /></h2>
            <div className="parteneri-program-list">
              {['Integratori IT și software', 'Consultanți și specialiști POS', 'Distribuitori de echipamente', 'Agenți de marketing și digitalizare'].map((item, i) => (
                <div className="parteneri-program-item" key={i}>
                  <div className="parteneri-program-check">✓</div>
                  <span><Editable id={`part.program.item.${i}`} defaultText={item} /></span>
                </div>
              ))}
            </div>
          </div>
          <div className="parteneri-program-right">
            <EditableImage id="part.program.img" src="/img/tip-bg.svg" alt="Program parteneriat" className="parteneri-program-image" />
          </div>
        </div>
      </section>

      <section className="parteneri-process" id="cum-functioneaza" data-animate>
        <div className="parteneri-process-header">
          <h2 className="parteneri-process-title"><Editable id="part.process.title" defaultText="Cum funcționează" /></h2>
          <p className="parteneri-process-subtitle"><Editable id="part.process.subtitle" defaultText="Un proces simplu, beneficii reale" /></p>
        </div>
        <div className="parteneri-process-grid" data-stagger>
          {[
            { n: '1', t: 'Completezi formularul', d: 'Trimite cererea și contactează-ne. Echipa noastră te va contacta în maximum 24h.', center: false },
            { n: '2', t: 'Discutăm colaborarea', d: 'Stabilim împreună condițiile de parteneriat și îți trimitem toate detaliile contractuale.', center: false },
            { n: '3', t: 'Devii partener', d: 'Semnăm contractul de parteneriat și îți oferim acces la platformă și materiale de training.', center: false },
            { n: '4', t: 'Începi să vinzi', d: 'Promovezi soluțiile RSistems, iar noi te ajutăm cu suport tehnic și la fiecare pas.', center: true },
          ].map((s, i) => (
            <div className={`parteneri-process-step${s.center ? ' parteneri-process-step--center' : ''}`} key={i}>
              <div className="parteneri-process-number">{s.n}</div>
              <div className="parteneri-process-content">
                <h3 className="parteneri-process-step-title"><Editable id={`part.step.${i}.title`} defaultText={s.t} /></h3>
                <p className="parteneri-process-text">
                  <Editable id={`part.step.${i}.text`} defaultText={s.d} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="parteneri-form-section" id="formular" data-animate>
        <div className="parteneri-form-container">
          <div className="parteneri-form-left">
            <h2 className="parteneri-form-title"><Editable id="part.form.title" defaultText="Mai să colaborăm" /></h2>
            <p className="parteneri-form-subtitle">
              <Editable id="part.form.subtitle" defaultText="Completează formularul sau contactează-ne direct și echipa noastră îți va răspunde în cel mai scurt timp pentru a discuta despre parteneriat." />
            </p>
            <div className="parteneri-form-contact">
              <div className="parteneri-form-contact-item">
                <img src="/img/suport.svg" alt="Phone" />
                <div>
                  <div className="parteneri-form-contact-label"><Editable id="part.contact.0.label" defaultText="Răspuns rapid" /></div>
                  <div className="parteneri-form-contact-value"><Editable id="part.contact.0.value" defaultText="Te contactăm în maximum 24h" /></div>
                </div>
              </div>
              <div className="parteneri-form-contact-item">
                <img src="/img/comenzi.svg" alt="Email" />
                <div>
                  <div className="parteneri-form-contact-label"><Editable id="part.contact.1.label" defaultText="Parteneriat pe termen lung" /></div>
                  <div className="parteneri-form-contact-value"><Editable id="part.contact.1.value" defaultText="Construim împreună o relație de durată" /></div>
                </div>
              </div>
              <div className="parteneri-form-contact-item">
                <img src="/img/optimizare.svg" alt="Location" />
                <div>
                  <div className="parteneri-form-contact-label"><Editable id="part.contact.2.label" defaultText="Consultanță și suport" /></div>
                  <div className="parteneri-form-contact-value"><Editable id="part.contact.2.value" defaultText="Echipă dedicată pentru parteneri" /></div>
                </div>
              </div>
            </div>
          </div>

          <div className="parteneri-form-right">
            <form className="parteneri-form" onSubmit={handleSubmit}>
              <div className="parteneri-form-row">
                <div className="parteneri-form-group">
                  <label className="parteneri-form-label"><Editable id="part.form.name" defaultText="Nume*" /></label>
                  <input
                    type="text"
                    className="parteneri-form-input"
                    placeholder="Numele tău"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="parteneri-form-group">
                  <label className="parteneri-form-label"><Editable id="part.form.email" defaultText="Email*" /></label>
                  <input
                    type="email"
                    className="parteneri-form-input"
                    placeholder="email@exemplu.ro"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="parteneri-form-row">
                <div className="parteneri-form-group">
                  <label className="parteneri-form-label"><Editable id="part.form.phone" defaultText="Telefon*" /></label>
                  <input
                    type="tel"
                    className="parteneri-form-input"
                    placeholder="+40 XXX XXX XXX"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="parteneri-form-group">
                  <label className="parteneri-form-label"><Editable id="part.form.company" defaultText="Companie" /></label>
                  <input
                    type="text"
                    className="parteneri-form-input"
                    placeholder="Numele companiei"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>

              <div className="parteneri-form-group">
                <label className="parteneri-form-label"><Editable id="part.form.activity" defaultText="Tip de activitate*" /></label>
                <select
                  className="parteneri-form-select"
                  value={formData.activity}
                  onChange={e => setFormData({ ...formData, activity: e.target.value })}
                  required
                >
                  <option value="">Selectează</option>
                  <option value="integrator">Integrator IT și software</option>
                  <option value="consultant">Consultant și specialist POS</option>
                  <option value="distribuitor">Distribuitor de echipamente</option>
                  <option value="marketing">Agent de marketing și digitalizare</option>
                  <option value="altele">Altele</option>
                </select>
              </div>

              <div className="parteneri-form-group">
                <label className="parteneri-form-label"><Editable id="part.form.message" defaultText="Mesaj" /></label>
                <textarea
                  className="parteneri-form-textarea"
                  placeholder="Spune-ne mai multe despre tine și despre cum vrei să colaborăm..."
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="parteneri-form-footer">
                <label className="parteneri-form-checkbox">
                  <input type="checkbox" required />
                  <span><Editable id="part.form.consent" defaultText="Sunt de acord cu prelucrarea datelor personale. Citește " /><a href="/confidentialitate"><Editable id="part.form.consent.link" defaultText="Politica de confidențialitate" /></a></span>
                </label>
                <button type="submit" className="parteneri-form-submit">
                  <Editable id="part.form.submit" defaultText="Trimite solicitarea" />
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="parteneri-cta" data-animate>
        <div className="parteneri-cta-content">
          <h2 className="parteneri-cta-title"><Editable id="part.cta.title" defaultText="Vrei să dezvoltăm împreună piața HoReCa?" /></h2>
          <p className="parteneri-cta-text">
            <Editable id="part.cta.text" defaultText="Contactează-ne acum și descoperă cum putem construi un parteneriat de succes." />
          </p>
          <a
            href="https://wa.me/40751088772?text=Bună! Vreau să devin partener RSistems."
            target="_blank"
            rel="noopener noreferrer"
            className="parteneri-cta-btn"
          >
            <Editable id="part.cta.btn" defaultText="Devino partener acum" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function LogoCarousel({ logos }: { logos: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const scrollWidth = track.scrollWidth
    const animationDuration = logos.length * 3

    track.style.setProperty('--scroll-width', `${scrollWidth}px`)
    track.style.setProperty('--animation-duration', `${animationDuration}s`)
  }, [logos])

  return (
    <div className="logo-carousel">
      <div className="logo-carousel-track" ref={trackRef}>
        {[...logos, ...logos].map((logo, i) => (
          <div key={i} className="logo-carousel-item">
            <EditableImage id={`part.logo.${i % logos.length}`} src={logo} alt="Partner logo" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ParteneriPage
