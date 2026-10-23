import { useEffect } from 'react'
import './LegalPage.css'
import Header from './Header'
import Footer from './Footer'
import SEO from './SEO'
import { Editable } from './ContentContext'

function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="legal-page">
      <SEO title="Politica de Confidențialitate" description="Politica de confidențialitate și protecția datelor personale pe platforma RSistems." canonical="/confidentialitate" noindex />
      <Header />

      <section className="legal-hero">
        <div className="legal-hero-inner">
          <span className="legal-tag"><Editable id="legal.tag" defaultText="Legal" /></span>
          <h1 className="legal-hero-h1"><Editable id="legal.privacy.title" defaultText="Politica de Confidențialitate" /></h1>
          <p className="legal-hero-meta"><Editable id="legal.privacy.meta" defaultText="Ultima actualizare: 1 octombrie 2026" /></p>
        </div>
      </section>

      <div className="legal-content">
        <div className="legal-content-inner">

          {/* Table of contents */}
          <nav className="legal-toc" aria-label="Cuprins">
            <p className="legal-toc-title"><Editable id="legal.toc" defaultText="Cuprins" /></p>
            <ol>
              <li><a href="#intro"><Editable id="legal.privacy.toc.1" defaultText="Cine suntem" /></a></li>
              <li><a href="#date-colectate"><Editable id="legal.privacy.toc.2" defaultText="Ce date colectăm" /></a></li>
              <li><a href="#utilizare"><Editable id="legal.privacy.toc.3" defaultText="Cum utilizăm datele" /></a></li>
              <li><a href="#partajare"><Editable id="legal.privacy.toc.4" defaultText="Partajarea datelor" /></a></li>
              <li><a href="#drepturi"><Editable id="legal.privacy.toc.5" defaultText="Drepturile tale" /></a></li>
              <li><a href="#cookies"><Editable id="legal.privacy.toc.6" defaultText="Cookies" /></a></li>
              <li><a href="#retentie"><Editable id="legal.privacy.toc.7" defaultText="Retenția datelor" /></a></li>
              <li><a href="#securitate"><Editable id="legal.privacy.toc.8" defaultText="Securitate" /></a></li>
              <li><a href="#copii"><Editable id="legal.privacy.toc.9" defaultText="Minori" /></a></li>
              <li><a href="#contact-privacy"><Editable id="legal.privacy.toc.10" defaultText="Contact DPO" /></a></li>
            </ol>
          </nav>

          <div className="legal-section" id="intro">
            <span className="legal-section-num">Secțiunea 1</span>
            <h2><Editable id="legal.privacy.s1.h" defaultText="Cine suntem" /></h2>
            <p><Editable id="legal.privacy.s1.p1" defaultText="RSistems SRL este operatorul datelor cu caracter personal colectate prin intermediul platformei noastre software și al site-ului web rsistems.ro." /></p>
            <p><Editable id="legal.privacy.s1.p2" defaultText="Ne angajăm să protejăm confidențialitatea datelor tale și să respectăm legislația aplicabilă în domeniu, inclusiv Regulamentul General privind Protecția Datelor (GDPR — Regulamentul UE 2016/679)." /></p>
            <div className="legal-highlight">
              <p><Editable id="legal.privacy.s1.hl" defaultText="Această politică descrie ce date colectăm, de ce le colectăm și cum le utilizăm. Te rugăm să o citești cu atenție." /></p>
            </div>
          </div>

          <div className="legal-section" id="date-colectate">
            <span className="legal-section-num">Secțiunea 2</span>
            <h2><Editable id="legal.privacy.s2.h" defaultText="Ce date colectăm" /></h2>
            <p><Editable id="legal.privacy.s2.p" defaultText="Colectăm date în mai multe moduri, în funcție de modul în care interacționezi cu RSistems:" /></p>
            <ul>
              <li><strong>Date de înregistrare:</strong> <Editable id="legal.privacy.s2.l1" defaultText="Nume, prenume, adresă de email, număr de telefon, denumire companie, CUI." /></li>
              <li><strong>Date de utilizare:</strong> <Editable id="legal.privacy.s2.l2" defaultText="Informații despre cum utilizezi Platforma — comenzi procesate, rapoarte generate, sesiuni de conectare, adresă IP." /></li>
              <li><strong>Date de facturare:</strong> <Editable id="legal.privacy.s2.l3" defaultText="Informații necesare emiterii facturilor fiscale (denumire firmă, adresă, date de contact)." /></li>
              <li><strong>Date de suport:</strong> <Editable id="legal.privacy.s2.l4" defaultText="Mesaje și solicitări transmise echipei noastre de suport." /></li>
              <li><strong>Date tehnice:</strong> <Editable id="legal.privacy.s2.l5" defaultText="Tipul browser-ului, sistemul de operare, rezoluția ecranului, pagini vizitate și durata sesiunilor — colectate automat prin cookies și instrumente de analiză." /></li>
            </ul>
          </div>

          <div className="legal-section" id="utilizare">
            <span className="legal-section-num">Secțiunea 3</span>
            <h2><Editable id="legal.privacy.s3.h" defaultText="Cum utilizăm datele" /></h2>
            <p><Editable id="legal.privacy.s3.p" defaultText="Datele colectate sunt utilizate pentru:" /></p>
            <ul>
              <li><Editable id="legal.privacy.s3.l1" defaultText="Furnizarea, operarea și îmbunătățirea serviciilor RSistems" /></li>
              <li><Editable id="legal.privacy.s3.l2" defaultText="Gestionarea contului tău și autentificarea în Platformă" /></li>
              <li><Editable id="legal.privacy.s3.l3" defaultText="Procesarea plăților și emiterea facturilor" /></li>
              <li><Editable id="legal.privacy.s3.l4" defaultText="Comunicarea cu tine — răspunsuri la solicitări, notificări tehnice, actualizări ale serviciului" /></li>
              <li><Editable id="legal.privacy.s3.l5" defaultText="Trimiterea de materiale de marketing și promoționale, exclusiv cu consimțământul tău" /></li>
              <li><Editable id="legal.privacy.s3.l6" defaultText="Detectarea și prevenirea fraudelor sau utilizărilor neautorizate" /></li>
              <li><Editable id="legal.privacy.s3.l7" defaultText="Respectarea obligațiilor legale" /></li>
            </ul>
          </div>

          <div className="legal-section" id="partajare">
            <span className="legal-section-num">Secțiunea 4</span>
            <h2><Editable id="legal.privacy.s4.h" defaultText="Partajarea datelor" /></h2>
            <p><Editable id="legal.privacy.s4.p" defaultText="Nu vindem, nu închiriem și nu facem comerț cu datele tale personale. Putem partaja date cu terțe părți exclusiv în următoarele situații:" /></p>
            <ul>
              <li><strong>Furnizori de servicii:</strong> <Editable id="legal.privacy.s4.l1" defaultText="Companii care ne ajută să operăm Platforma (hosting, procesatori de plăți, servicii email), legate contractual de obligații de confidențialitate." /></li>
              <li><strong>Cerințe legale:</strong> <Editable id="legal.privacy.s4.l2" defaultText="Dacă suntem obligați prin lege, hotărâre judecătorească sau solicitare a unei autorități competente." /></li>
              <li><strong>Protecția drepturilor:</strong> <Editable id="legal.privacy.s4.l3" defaultText="Când este necesar pentru a proteja drepturile, proprietatea sau siguranța RSistems, a utilizatorilor noștri sau a publicului." /></li>
              <li><strong>Transfer de afaceri:</strong> <Editable id="legal.privacy.s4.l4" defaultText="În cazul unei fuziuni, achiziții sau vânzări a activelor companiei, cu notificarea prealabilă a utilizatorilor afectați." /></li>
            </ul>
          </div>

          <div className="legal-section" id="drepturi">
            <span className="legal-section-num">Secțiunea 5</span>
            <h2><Editable id="legal.privacy.s5.h" defaultText="Drepturile tale" /></h2>
            <p><Editable id="legal.privacy.s5.p" defaultText="În conformitate cu GDPR, ai următoarele drepturi în legătură cu datele tale personale:" /></p>
            <ul>
              <li><strong>Dreptul de acces</strong> — <Editable id="legal.privacy.s5.l1" defaultText="Poți solicita o copie a datelor personale pe care le deținem despre tine." /></li>
              <li><strong>Dreptul la rectificare</strong> — <Editable id="legal.privacy.s5.l2" defaultText="Poți solicita corectarea datelor inexacte sau incomplete." /></li>
              <li><strong>Dreptul la ștergere</strong> — <Editable id="legal.privacy.s5.l3" defaultText="Poți solicita ștergerea datelor tale, sub rezerva obligațiilor legale de retenție." /></li>
              <li><strong>Dreptul la restricționarea prelucrării</strong> — <Editable id="legal.privacy.s5.l4" defaultText="Poți solicita limitarea modului în care utilizăm datele tale." /></li>
              <li><strong>Dreptul la portabilitate</strong> — <Editable id="legal.privacy.s5.l5" defaultText="Poți solicita exportul datelor tale într-un format structurat, lizibil automat." /></li>
              <li><strong>Dreptul de opoziție</strong> — <Editable id="legal.privacy.s5.l6" defaultText="Te poți opune prelucrării datelor tale în scopuri de marketing direct." /></li>
              <li><strong>Dreptul de retragere a consimțământului</strong> — <Editable id="legal.privacy.s5.l7" defaultText="Acolo unde prelucrarea se bazează pe consimțământ, îl poți retrage oricând." /></li>
            </ul>
            <p><Editable id="legal.privacy.s5.p2" defaultText="Pentru a-ți exercita oricare dintre aceste drepturi, contactează-ne la welcome@rsistems.ro. Vom răspunde în termen de 30 de zile calendaristice." /></p>
          </div>

          <div className="legal-section" id="cookies">
            <span className="legal-section-num">Secțiunea 6</span>
            <h2><Editable id="legal.privacy.s6.h" defaultText="Cookies" /></h2>
            <p><Editable id="legal.privacy.s6.p" defaultText="Folosim cookie-uri și tehnologii similare pentru funcționarea site-ului, memorarea preferințelor, analiză ori marketing. Cookie-urile necesare sunt utilizate pentru funcțiile solicitate; celelalte categorii sunt activate numai după alegerea ta. Categoriile utilizate:" /></p>
            <ul>
              <li><strong>Necesare:</strong> <Editable id="legal.privacy.s6.l1" defaultText="securitate, autentificare, sesiune și funcții esențiale." /></li>
              <li><strong>Preferințe:</strong> <Editable id="legal.privacy.s6.l2" defaultText="funcții opționale și conținut extern." /></li>
              <li><strong>Analiză:</strong> <Editable id="legal.privacy.s6.l3" defaultText="statistici și măsurarea utilizării." /></li>
              <li><strong>Marketing:</strong> <Editable id="legal.privacy.s6.l4" defaultText="măsurarea campaniilor și publicitate." /></li>
            </ul>
            <p><Editable id="legal.privacy.s6.p2" defaultText="Lista completă a cookie-urilor și a tehnologiilor similare, împreună cu duratele de stocare și scopurile fiecăruia, este disponibilă în Politica de cookieuri. Poți gestiona preferințele din bannerul de cookie-uri sau din setările browser-ului." /></p>
          </div>

          <div className="legal-section" id="retentie">
            <span className="legal-section-num">Secțiunea 7</span>
            <h2><Editable id="legal.privacy.s7.h" defaultText="Retenția datelor" /></h2>
            <p><Editable id="legal.privacy.s7.p" defaultText="Păstrăm datele tale personale atât timp cât este necesar pentru scopurile descrise în această politică sau cât impun obligațiile legale. Mai specific:" /></p>
            <ul>
              <li><Editable id="legal.privacy.s7.l1" defaultText="Datele contului activ — pe durata relației contractuale și 3 ani după închiderea contului" /></li>
              <li><Editable id="legal.privacy.s7.l2" defaultText="Datele de facturare — 10 ani, conform legislației fiscale românești" /></li>
              <li><Editable id="legal.privacy.s7.l3" defaultText="Jurnalele de activitate — 12 luni" /></li>
              <li><Editable id="legal.privacy.s7.l4" defaultText="Corespondența de suport — 2 ani de la ultima interacțiune" /></li>
            </ul>
            <p><Editable id="legal.privacy.s7.p2" defaultText="La expirarea perioadei de retenție, datele sunt șterse securizat sau anonimizate." /></p>
          </div>

          <div className="legal-section" id="securitate">
            <span className="legal-section-num">Secțiunea 8</span>
            <h2><Editable id="legal.privacy.s8.h" defaultText="Securitate" /></h2>
            <p><Editable id="legal.privacy.s8.p" defaultText="Implementăm măsuri tehnice și organizatorice adecvate pentru a proteja datele tale împotriva accesului neautorizat, pierderii sau distrugerii, inclusiv:" /></p>
            <ul>
              <li><Editable id="legal.privacy.s8.l1" defaultText="Criptarea datelor în tranzit (HTTPS/TLS) și la repaus" /></li>
              <li><Editable id="legal.privacy.s8.l2" defaultText="Autentificare cu doi factori pentru accesul la date sensibile" /></li>
              <li><Editable id="legal.privacy.s8.l3" defaultText="Audituri de securitate periodice" /></li>
              <li><Editable id="legal.privacy.s8.l4" defaultText="Accesul la date limitat la personalul autorizat, pe baza principiului necesității" /></li>
              <li><Editable id="legal.privacy.s8.l5" defaultText="Backup-uri regulate și planuri de recuperare în caz de incident" /></li>
            </ul>
            <p><Editable id="legal.privacy.s8.p2" defaultText="În cazul unei breșe de securitate care afectează datele tale, te vom notifica în conformitate cu cerințele GDPR (în termen de 72 de ore față de autoritate, respectiv fără întârzieri nejustificate față de persoanele vizate)." /></p>
          </div>

          <div className="legal-section" id="copii">
            <span className="legal-section-num">Secțiunea 9</span>
            <h2><Editable id="legal.privacy.s9.h" defaultText="Minori" /></h2>
            <p><Editable id="legal.privacy.s9.p1" defaultText="Serviciile RSistems sunt destinate exclusiv persoanelor cu vârsta de cel puțin 18 ani sau reprezentanților legali ai companiilor. Nu colectăm intenționat date personale de la minori." /></p>
            <p><Editable id="legal.privacy.s9.p2" defaultText="Dacă ești părintele sau tutorele unui minor și crezi că acesta ne-a furnizat date personale, te rugăm să ne contactezi pentru a le șterge." /></p>
          </div>

          <div className="legal-section" id="contact-privacy">
            <span className="legal-section-num">Secțiunea 10</span>
            <h2><Editable id="legal.privacy.s10.h" defaultText="Contact DPO" /></h2>
            <p><Editable id="legal.privacy.s10.p" defaultText="Pentru orice întrebări, solicitări sau plângeri legate de prelucrarea datelor tale personale, poți contacta responsabilul nostru cu protecția datelor:" /></p>
            <ul>
              <li><strong>Email:</strong> <a href="mailto:welcome@rsistems.ro">welcome@rsistems.ro</a></li>
              <li><strong>Telefon:</strong> <a href="tel:+40751088772">+40 751 088 772</a></li>
            </ul>
            <p><Editable id="legal.privacy.s10.p2" defaultText="Ai, de asemenea, dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) — www.dataprotection.ro." /></p>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default PrivacyPage
