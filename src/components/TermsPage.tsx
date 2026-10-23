import { useEffect } from 'react'
import './LegalPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { Editable } from './ContentContext'

function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="legal-page">
      <SEO title="Termeni și Condiții" description="Termenii și condițiile de utilizare ale platformei RSistems." canonical="/termeni" noindex />
      <Header />

      <section className="legal-hero">
        <div className="legal-hero-inner">
          <span className="legal-tag"><Editable id="legal.tag" defaultText="Legal" /></span>
          <h1 className="legal-hero-h1"><Editable id="legal.terms.title" defaultText="Termeni &amp; Condiții" /></h1>
          <p className="legal-hero-meta"><Editable id="legal.terms.meta" defaultText="Ultima actualizare: 1 octombrie 2026" /></p>
        </div>
      </section>

      <div className="legal-content">
        <div className="legal-content-inner">

          {/* Table of contents */}
          <nav className="legal-toc" aria-label="Cuprins">
            <p className="legal-toc-title"><Editable id="legal.toc" defaultText="Cuprins" /></p>
            <ol>
              <li><a href="#definitii"><Editable id="legal.terms.toc.1" defaultText="Definiții" /></a></li>
              <li><a href="#acceptare"><Editable id="legal.terms.toc.2" defaultText="Acceptarea termenilor" /></a></li>
              <li><a href="#servicii"><Editable id="legal.terms.toc.3" defaultText="Descrierea serviciilor" /></a></li>
              <li><a href="#cont"><Editable id="legal.terms.toc.4" defaultText="Contul utilizatorului" /></a></li>
              <li><a href="#plati"><Editable id="legal.terms.toc.5" defaultText="Plăți și abonamente" /></a></li>
              <li><a href="#rambursare"><Editable id="legal.terms.toc.6" defaultText="Politica de rambursare" /></a></li>
              <li><a href="#proprietate"><Editable id="legal.terms.toc.7" defaultText="Proprietate intelectuală" /></a></li>
              <li><a href="#raspundere"><Editable id="legal.terms.toc.8" defaultText="Limitarea răspunderii" /></a></li>
              <li><a href="#modificari"><Editable id="legal.terms.toc.9" defaultText="Modificarea termenilor" /></a></li>
              <li><a href="#contact-legal"><Editable id="legal.terms.toc.10" defaultText="Contact" /></a></li>
            </ol>
          </nav>

          <div className="legal-section" id="definitii">
            <span className="legal-section-num">Secțiunea 1</span>
            <h2><Editable id="legal.terms.s1.h" defaultText="Definiții" /></h2>
            <p><Editable id="legal.terms.s1.p" defaultText="În cadrul acestor Termeni și Condiții, următorii termeni au semnificațiile de mai jos:" /></p>
            <ul>
              <li><strong>„RSistems"</strong> sau <strong>„noi"</strong> — <Editable id="legal.terms.s1.l1" defaultText="societatea RSistems SRL, furnizor al platformei software." /></li>
              <li><strong>„Utilizator"</strong> sau <strong>„Client"</strong> — <Editable id="legal.terms.s1.l2" defaultText="orice persoană fizică sau juridică care accesează sau utilizează serviciile RSistems." /></li>
              <li><strong>„Platforma"</strong> — <Editable id="legal.terms.s1.l3" defaultText="ansamblul aplicațiilor software, instrumentelor și serviciilor oferite de RSistems, inclusiv sistemul POS, modulul de gestiune a stocurilor, kitchen display, comenzi digitale și alte componente." /></li>
              <li><strong>„Abonament"</strong> — <Editable id="legal.terms.s1.l4" defaultText="planul de tarifare ales de Client (Basic, Professional sau Enterprise) ce conferă dreptul de acces la Platformă." /></li>
              <li><strong>„Date"</strong> — <Editable id="legal.terms.s1.l5" defaultText="orice informație introdusă sau generată de Client în cadrul utilizării Platformei." /></li>
            </ul>
          </div>

          <div className="legal-section" id="acceptare">
            <span className="legal-section-num">Secțiunea 2</span>
            <h2><Editable id="legal.terms.s2.h" defaultText="Acceptarea termenilor" /></h2>
            <p><Editable id="legal.terms.s2.p1" defaultText="Prin accesarea, înregistrarea sau utilizarea Platformei RSistems, confirmi că ai citit, înțeles și ești de acord să respecți acești Termeni și Condiții, împreună cu Politica de Confidențialitate și Politica de cookieuri." /></p>
            <p><Editable id="legal.terms.s2.p2" defaultText="Dacă utilizezi Platforma în numele unei organizații, declari că ești autorizat să angajezi respectiva organizație prin acceptarea acestor termeni." /></p>
            <div className="legal-highlight">
              <p><Editable id="legal.terms.s2.hl" defaultText="Dacă nu ești de acord cu oricare dintre termenii de mai jos, te rugăm să nu utilizezi serviciile RSistems." /></p>
            </div>
          </div>

          <div className="legal-section" id="servicii">
            <span className="legal-section-num">Secțiunea 3</span>
            <h2><Editable id="legal.terms.s3.h" defaultText="Descrierea serviciilor" /></h2>
            <p><Editable id="legal.terms.s3.p" defaultText="RSistems oferă un ecosistem software dedicat industriei HoReCa, care include, fără a se limita la:" /></p>
            <ul>
              <li><Editable id="legal.terms.s3.l1" defaultText="Sistem POS (Point of Sale) pentru vânzări rapide și gestionarea comenzilor" /></li>
              <li><Editable id="legal.terms.s3.l2" defaultText="Gestiunea stocurilor și a rețetelor" /></li>
              <li><Editable id="legal.terms.s3.l3" defaultText="Kitchen Display System (KDS) pentru comunicare în timp real" /></li>
              <li><Editable id="legal.terms.s3.l4" defaultText="Rapoarte și analize detaliate" /></li>
              <li><Editable id="legal.terms.s3.l5" defaultText="Gestionarea livrărilor și comenzilor online" /></li>
              <li><Editable id="legal.terms.s3.l6" defaultText="Managementul echipei și al programului de lucru" /></li>
              <li><Editable id="legal.terms.s3.l7" defaultText="Integrare cu case de marcat fiscale și platforme externe" /></li>
            </ul>
            <p><Editable id="legal.terms.s3.p2" defaultText="RSistems își rezervă dreptul de a adăuga, modifica sau elimina funcționalități din Platformă, cu notificare prealabilă acolo unde este posibil." /></p>
          </div>

          <div className="legal-section" id="cont">
            <span className="legal-section-num">Secțiunea 4</span>
            <h2><Editable id="legal.terms.s4.h" defaultText="Contul utilizatorului" /></h2>
            <p><Editable id="legal.terms.s4.p" defaultText="Pentru a accesa Platforma, este necesară crearea unui cont. Ești responsabil de:" /></p>
            <ul>
              <li><Editable id="legal.terms.s4.l1" defaultText="Corectitudinea informațiilor furnizate la înregistrare" /></li>
              <li><Editable id="legal.terms.s4.l2" defaultText="Confidențialitatea credențialelor de acces" /></li>
              <li><Editable id="legal.terms.s4.l3" defaultText="Toate activitățile desfășurate sub contul tău" /></li>
            </ul>
            <p><Editable id="legal.terms.s4.p2" defaultText="Trebuie să ne notifici imediat la welcome@rsistems.ro în cazul oricărui acces neautorizat sau al oricărei breșe de securitate a contului tău." /></p>
          </div>

          <div className="legal-section" id="plati">
            <span className="legal-section-num">Secțiunea 5</span>
            <h2><Editable id="legal.terms.s5.h" defaultText="Plăți și abonamente" /></h2>
            <p><Editable id="legal.terms.s5.p" defaultText="Accesul la funcționalitățile complete ale Platformei se face pe baza unui abonament lunar sau anual, în funcție de planul ales. Prețurile sunt afișate pe pagina Prețuri și pot fi modificate cu un preaviz de 30 de zile." /></p>
            <ul>
              <li><Editable id="legal.terms.s5.l1" defaultText="Plata se efectuează în avans, la începutul fiecărei perioade de facturare." /></li>
              <li><Editable id="legal.terms.s5.l2" defaultText="Facturile sunt emise electronic și transmise pe adresa de email asociată contului." /></li>
              <li><Editable id="legal.terms.s5.l3" defaultText="Neplata în termen de 14 zile de la scadență poate duce la suspendarea temporară a accesului." /></li>
              <li><Editable id="legal.terms.s5.l4" defaultText="Toate prețurile sunt exprimate în EUR și nu includ TVA, unde este aplicabil." /></li>
            </ul>
          </div>

          <div className="legal-section" id="rambursare">
            <span className="legal-section-num">Secțiunea 6</span>
            <h2><Editable id="legal.terms.s6.h" defaultText="Politica de rambursare" /></h2>
            <p><Editable id="legal.terms.s6.p" defaultText="RSistems oferă o perioadă de testare gratuită de 14 zile fără obligații. După expirarea acestei perioade:" /></p>
            <ul>
              <li><Editable id="legal.terms.s6.l1" defaultText="Abonamentele lunare nu sunt rambursabile după debitul efectuat." /></li>
              <li><Editable id="legal.terms.s6.l2" defaultText="Abonamentele anuale sunt eligibile pentru rambursare proporțională în primele 30 de zile de la activare." /></li>
              <li><Editable id="legal.terms.s6.l3" defaultText="Rambursările se procesează în 5–10 zile lucrătoare." /></li>
            </ul>
            <p><Editable id="legal.terms.s6.p2" defaultText="Pentru solicitări de rambursare, contactați echipa noastră la welcome@rsistems.ro." /></p>
          </div>

          <div className="legal-section" id="proprietate">
            <span className="legal-section-num">Secțiunea 7</span>
            <h2><Editable id="legal.terms.s7.h" defaultText="Proprietate intelectuală" /></h2>
            <p><Editable id="legal.terms.s7.p1" defaultText="Toate drepturile de proprietate intelectuală asupra Platformei, inclusiv codul sursă, designul, logourile, textele și funcționalitățile, aparțin exclusiv RSistems sau licențiatorilor săi." /></p>
            <p><Editable id="legal.terms.s7.p2" defaultText="Clientul nu are dreptul să copieze, modifice, distribuie, vândă sau exploateze comercial nicio parte a Platformei fără acordul scris prealabil al RSistems." /></p>
            <p><Editable id="legal.terms.s7.p3" defaultText="Datele introduse de Client în Platformă rămân proprietatea Clientului. RSistems nu revendică niciun drept de proprietate asupra acestor date." /></p>
          </div>

          <div className="legal-section" id="raspundere">
            <span className="legal-section-num">Secțiunea 8</span>
            <h2><Editable id="legal.terms.s8.h" defaultText="Limitarea răspunderii" /></h2>
            <p><Editable id="legal.terms.s8.p" defaultText={'RSistems depune eforturi rezonabile pentru a asigura disponibilitatea și funcționarea corespunzătoare a Platformei. Cu toate acestea, Platforma este furnizată „ca atare", fără garanții exprese sau implicite privind:'} /></p>
            <ul>
              <li><Editable id="legal.terms.s8.l1" defaultText="Disponibilitatea neîntreruptă a serviciului" /></li>
              <li><Editable id="legal.terms.s8.l2" defaultText="Absența erorilor sau a virușilor" /></li>
              <li><Editable id="legal.terms.s8.l3" defaultText="Potrivirea pentru un scop specific" /></li>
            </ul>
            <p><Editable id="legal.terms.s8.p2" defaultText="În nicio circumstanță RSistems nu va fi răspunzător pentru daune indirecte, incidentale, speciale sau consecvente, inclusiv pierderi de profit, date sau oportunități de afaceri." /></p>
          </div>

          <div className="legal-section" id="modificari">
            <span className="legal-section-num">Secțiunea 9</span>
            <h2><Editable id="legal.terms.s9.h" defaultText="Modificarea termenilor" /></h2>
            <p><Editable id="legal.terms.s9.p" defaultText="RSistems poate actualiza acești Termeni și Condiții periodic. Modificările vor fi comunicate prin:" /></p>
            <ul>
              <li><Editable id="legal.terms.s9.l1" defaultText="Notificare prin email la adresa asociată contului" /></li>
              <li><Editable id="legal.terms.s9.l2" defaultText="Afișarea unui banner de informare la accesarea Platformei" /></li>
              <li><Editable id="legal.terms.s9.l3" defaultText={'Actualizarea datei „Ultima actualizare" din antetul acestui document'} /></li>
            </ul>
            <p><Editable id="legal.terms.s9.p2" defaultText="Continuarea utilizării Platformei după intrarea în vigoare a modificărilor constituie acceptarea noilor termeni." /></p>
          </div>

          <div className="legal-section" id="contact-legal">
            <span className="legal-section-num">Secțiunea 10</span>
            <h2><Editable id="legal.terms.s10.h" defaultText="Contact" /></h2>
            <p><Editable id="legal.terms.s10.p" defaultText="Pentru orice întrebări legate de acești Termeni și Condiții, ne poți contacta:" /></p>
            <ul>
              <li><strong>Email:</strong> <a href="mailto:welcome@rsistems.ro">welcome@rsistems.ro</a></li>
              <li><strong>Telefon:</strong> <a href="tel:+40751088772">+40 751 088 772</a></li>
              <li><strong>WhatsApp:</strong> <a href="https://wa.me/40751088772" target="_blank" rel="noopener noreferrer"><Editable id="legal.terms.s10.wa" defaultText="Deschide conversația" /></a></li>
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default TermsPage
