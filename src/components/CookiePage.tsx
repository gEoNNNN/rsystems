import { useEffect } from 'react'
import './LegalPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { Editable } from './ContentContext'

const cookieInventory = [
  { name: 'fr', provider: 'Meta/Facebook', category: 'Necesare', purpose: 'Publicitate, personalizarea reclamelor și măsurarea performanței acestora', duration: '3 luni' },
  { name: '_fbp', provider: 'Meta/Facebook', category: 'Necesare', purpose: 'Identificarea browserului pentru măsurarea vizitelor și conversiilor', duration: 'aprox. 90 de zile' },
  { name: '_fbc', provider: 'Meta/Facebook', category: 'Necesare', purpose: 'Atribuirea conversiilor provenite din reclame Facebook; apare când accesarea conține identificatorul', duration: 'aprox. 90 de zile' },
  { name: 'YSC', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Securitatea solicitărilor și măsurarea interacțiunilor cu videoclipurile pe durata sesiunii', duration: 'aprox. 6 luni' },
  { name: 'VISITOR_INFO1_LIVE', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Funcționarea playerului, preferințe, analiză și recomandări', duration: 'aprox. 6 luni' },
  { name: '__Secure-YNID', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Preferințe, analiză și detectarea problemelor serviciului', duration: 'aprox. 6 luni' },
  { name: 'VISITOR_PRIVACY_METADATA', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Memorarea preferințelor de confidențialitate pentru conținut', duration: 'aprox. 6 luni' },
  { name: '__Secure-YEC / __Secure-YENID', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Detectarea spamului, fraudei și abuzului; analiză', duration: 'aprox. 13 luni' },
  { name: '__Secure-ROLLOUT_TOKEN', provider: 'Google/YouTube', category: 'Necesare', purpose: 'Lansarea graduală a funcționalităților și măsurarea experimentelor', duration: 'aprox. 6 luni' },
]

function CookiePage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const handleResetConsent = () => {
    localStorage.removeItem('cookieConsent')
    window.location.href = '/'
  }

  return (
    <div className="legal-page">
      <SEO title="Politica de Cookieuri" description="Politica de cookieuri și tehnologii similare utilizate pe site-ul RSistems." canonical="/politica-cookieuri" noindex />
      <Header />

      <section className="legal-hero">
        <div className="legal-hero-inner">
          <span className="legal-tag"><Editable id="legal.tag" defaultText="Legal" /></span>
          <h1 className="legal-hero-h1"><Editable id="legal.cookie.title" defaultText="Politica de Cookieuri" /></h1>
          <p className="legal-hero-meta"><Editable id="legal.cookie.meta" defaultText="Ultima actualizare: 1 octombrie 2026 · Versiunea 1.0" /></p>
        </div>
      </section>

      <div className="legal-content">
        <div className="legal-content-inner">

          {/* Table of contents */}
          <nav className="legal-toc" aria-label="Cuprins">
            <p className="legal-toc-title"><Editable id="legal.toc" defaultText="Cuprins" /></p>
            <ol>
              <li><a href="#ce-sunt"><Editable id="legal.cookie.toc.1" defaultText="Ce sunt cookie-urile" /></a></li>
              <li><a href="#inventar"><Editable id="legal.cookie.toc.2" defaultText="Inventarul cookie-urilor" /></a></li>
              <li><a href="#tehnologii-similare"><Editable id="legal.cookie.toc.3" defaultText="Tehnologii similare" /></a></li>
              <li><a href="#date-personale"><Editable id="legal.cookie.toc.4" defaultText="Date personale colectate" /></a></li>
              <li><a href="#control"><Editable id="legal.cookie.toc.5" defaultText="Controlul opțiunilor" /></a></li>
              <li><a href="#securitate-cookies"><Editable id="legal.cookie.toc.6" defaultText="Securitate și confidențialitate" /></a></li>
              <li><a href="#actualizare"><Editable id="legal.cookie.toc.7" defaultText="Actualizarea politicii" /></a></li>
            </ol>
          </nav>

          <div className="legal-section" id="ce-sunt">
            <span className="legal-section-num">Secțiunea 1</span>
            <h2><Editable id="legal.cookie.s1.h" defaultText="Ce sunt cookie-urile" /></h2>
            <p><Editable id="legal.cookie.s1.p1" defaultText="Cookie-urile și tehnologiile similare sunt fișiere sau valori stocate pe dispozitiv pentru funcționarea site-ului, memorarea preferințelor, analiză ori marketing. Cookie-urile necesare sunt utilizate pentru funcțiile solicitate; celelalte categorii sunt activate numai după alegerea ta." /></p>
            <p><Editable id="legal.cookie.s1.p2" defaultText="Categorii:" /></p>
            <ul>
              <li><strong>Necesare:</strong> <Editable id="legal.cookie.s1.l1" defaultText="securitate, autentificare, sesiune și funcții esențiale." /></li>
              <li><strong>Preferințe:</strong> <Editable id="legal.cookie.s1.l2" defaultText="funcții opționale și conținut extern." /></li>
              <li><strong>Analiză:</strong> <Editable id="legal.cookie.s1.l3" defaultText="statistici și măsurarea utilizării." /></li>
              <li><strong>Marketing:</strong> <Editable id="legal.cookie.s1.l4" defaultText="măsurarea campaniilor și publicitate." /></li>
            </ul>
          </div>

          <div className="legal-section" id="inventar">
            <span className="legal-section-num">Secțiunea 2</span>
            <h2><Editable id="legal.cookie.s2.h" defaultText="Inventarul cookie-urilor" /></h2>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr>
                    <th><Editable id="legal.cookie.s2.th1" defaultText="Cookie" /></th>
                    <th><Editable id="legal.cookie.s2.th2" defaultText="Furnizor" /></th>
                    <th><Editable id="legal.cookie.s2.th3" defaultText="Categorie" /></th>
                    <th><Editable id="legal.cookie.s2.th4" defaultText="Scop" /></th>
                    <th><Editable id="legal.cookie.s2.th5" defaultText="Durata" /></th>
                  </tr>
                </thead>
                <tbody>
                  {cookieInventory.map(c => (
                    <tr key={c.name}>
                      <td><code>{c.name}</code></td>
                      <td>{c.provider}</td>
                      <td><Editable id={`legal.cookie.s2.${c.name}.cat`} defaultText={c.category} /></td>
                      <td><Editable id={`legal.cookie.s2.${c.name}.purpose`} defaultText={c.purpose} /></td>
                      <td><Editable id={`legal.cookie.s2.${c.name}.dur`} defaultText={c.duration} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p><Editable id="legal.cookie.s2.p" defaultText="Cookie-urile YouTube sunt relevante pentru pagina Demo, unde există videoclipuri încorporate. Lista poate varia în funcție de browser, setările utilizatorului și actualizările făcute de Meta sau Google." /></p>
          </div>

          <div className="legal-section" id="tehnologii-similare">
            <span className="legal-section-num">Secțiunea 3</span>
            <h2><Editable id="legal.cookie.s3.h" defaultText="Tehnologii similare" /></h2>
            <p><Editable id="legal.cookie.s3.p" defaultText={'Site-ul mai utilizează două mecanisme de stocare în browser care, tehnic, nu sunt cookie-uri, dar sunt menționate în această politică drept „tehnologii similare":'} /></p>
            <ul>
              <li><strong><code>cookieConsent</code></strong> — <Editable id="legal.cookie.s3.l1" defaultText="furnizor RSistems; memorează acceptarea sau refuzul din banner; este păstrat în localStorage până când ștergi datele site-ului." /></li>
              <li><strong><code>partnerLoggedIn</code></strong> — <Editable id="legal.cookie.s3.l2" defaultText="furnizor RSistems; memorează autentificarea în zona de parteneri; este păstrat în sessionStorage până la închiderea filei/sesiunii browserului." /></li>
            </ul>
          </div>

          <div className="legal-section" id="date-personale">
            <span className="legal-section-num">Secțiunea 4</span>
            <h2><Editable id="legal.cookie.s4.h" defaultText="Date personale colectate prin cookie-uri" /></h2>
            <p><Editable id="legal.cookie.s4.p" defaultText="Prin cookie-uri și tehnologii similare pot fi prelucrate identificatori online, adresa IP, tipul dispozitivului și al navigatorului, paginile vizitate și evenimentele de interacțiune. Cookie-urile necesare se folosesc pentru furnizarea serviciului solicitat; cele de preferințe, analiză și marketing numai în baza consimțământului, care poate fi retras oricând." /></p>
          </div>

          <div className="legal-section" id="control">
            <span className="legal-section-num">Secțiunea 5</span>
            <h2><Editable id="legal.cookie.s5.h" defaultText="Controlul opțiunilor" /></h2>
            <p><Editable id="legal.cookie.s5.p" defaultText="Poți accepta, refuza sau modifica separat categoriile opționale, la fel de simplu cum le-ai acordat. De asemenea, poți șterge cookie-urile din setările navigatorului; blocarea celor necesare poate împiedica funcționarea unor caracteristici." /></p>
            <button type="button" className="legal-consent-btn" onClick={handleResetConsent}>
              <Editable id="legal.cookie.s5.btn" defaultText="Modifică consimțământul cookie" />
            </button>
          </div>

          <div className="legal-section" id="securitate-cookies">
            <span className="legal-section-num">Secțiunea 6</span>
            <h2><Editable id="legal.cookie.s6.h" defaultText="Măsuri de securitate și confidențialitate" /></h2>
            <p><Editable id="legal.cookie.s6.p" defaultText="Opțiunile tale sunt păstrate local în navigator și înregistrate la operator împreună cu versiunea politicii, ca dovadă a alegerii. Identificatorii de rețea (adresa IP și agentul de navigare) se păstrează exclusiv sub formă de valori criptografice cu sare, nu în clar. Accesul administrativ la aceste evidențe este restricționat și jurnalizat. Transmiterea datelor se face prin conexiuni criptate." /></p>
          </div>

          <div className="legal-section" id="actualizare">
            <span className="legal-section-num">Secțiunea 7</span>
            <h2><Editable id="legal.cookie.s7.h" defaultText="Actualizarea politicii" /></h2>
            <p><Editable id="legal.cookie.s7.p" defaultText="Actualizăm această politică atunci când se modifică serviciile utilizate, scopurile, duratele de stocare sau destinatarii. Fiecare actualizare primește o versiune nouă, iar categoriile opționale sunt supuse din nou alegerii tale. Versiunile anterioare se păstrează de operator și pot fi solicitate la welcome@rsistems.ro." /></p>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CookiePage
