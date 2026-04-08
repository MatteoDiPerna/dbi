# Piano Implementazione Sito Disinfestazione (React + Vite)

## Obiettivo del progetto
Realizzare un sito web semplice per impresa di disinfestazione, sviluppato interamente in React + Vite, mantenendo lo stile e la struttura del template presente in `template/PestKit-1.0.0/PestKit-1.0.0`.

## Scelte architetturali (prima del percorso completo)
- **Stack frontend**: `React` + `Vite` (JavaScript), con struttura modulare a componenti.
- **Routing**: `react-router-dom` per replicare le pagine del template (`home`, `about`, `service`, `project`, `price`, `blog`, `team`, `testimonial`, `contact`, `404`).
- **Styling**: riuso del CSS del template (`bootstrap.min.css`, `style.css`) con eventuali override locali minimali.
- **Librerie UI/template**: sostituzione delle logiche jQuery (`main.js`) con implementazioni React native o librerie React equivalenti (caroselli, animazioni, back-to-top, spinner).
- **Organizzazione codice**:
  - `src/layouts` per layout pagina (Topbar, Navbar, Footer, Copyright)
  - `src/components` per sezioni riusabili (Hero, Services, Projects, Testimonials, ecc.)
  - `src/pages` per pagine route-level
  - `src/data` per contenuti statici iniziali (testi, card, listati)
  - `src/assets` per immagini/font/local assets copiati dal template
- **Dati iniziali**: statici in file JS/JSON; struttura pronta per futura integrazione CMS/API.
- **Backend (solo se serve)**: micro-servizio Node.js/Express separato (es. per form contatti/newsletter), consumato dal frontend via API REST.
- **Qualita e mantenibilita**: componenti piccoli, naming coerente, prop chiare, minimizzazione codice duplicato.

## Scope iniziale
- Conversione fedele del template HTML/CSS in componenti React.
- Nessuna personalizzazione contenutistica avanzata in questa fase (testi placeholder ammessi).
- Predisposizione tecnica per evoluzioni successive (SEO base, API forms, ottimizzazioni).

## Inventario template da replicare
- Pagine HTML individuate:
  - `index.html`
  - `about.html`
  - `service.html`
  - `project.html`
  - `price.html`
  - `blog.html`
  - `team.html`
  - `testimonial.html`
  - `contact.html`
  - `404.html`
- Asset principali:
  - `css/bootstrap.min.css`
  - `css/style.css`
  - `js/main.js` (da migrare in logica React)
  - cartella `img`
  - cartelle `lib` (animate, owlcarousel, wow, easing, waypoints)

## Percorso completo A->Z (checklist dettagliata)

### 1) Avvio progetto e base tecnica
- [ ] Inizializzare progetto Vite React nella root (`npm create vite@latest .` con template React), preservando la cartella `template`.
- [ ] Installare dipendenze base (`react-router-dom` e librerie UI necessarie per sostituire jQuery plugin).
- [ ] Definire struttura cartelle (`src/components`, `src/pages`, `src/layouts`, `src/data`, `src/assets`, `src/styles`).
- [ ] Configurare entrypoint e routing principale (`App`, `BrowserRouter`, route fallback `*`).

### 2) Import e normalizzazione stile template
- [ ] Copiare in `src/assets` (o `public`) gli asset necessari: immagini, eventuali font/icones locali, CSS template.
- [ ] Collegare Bootstrap + stylesheet template in modo coerente con Vite (import globale in `main.jsx` o `App`).
- [ ] Verificare che palette, tipografia, spacing e classi utility corrispondano al template originale.
- [ ] Definire file di override (`src/styles/overrides.css`) per piccoli fix React-specific senza alterare il template base.

### 3) Layout globale e navigazione
- [ ] Creare componente `Topbar` con contatti, social e search bar (anche placeholder se non funzionale).
- [ ] Creare `Navbar` responsive con menu e dropdown "Pages".
- [ ] Creare `Footer` + sezione `Copyright`.
- [ ] Creare componente `BackToTop` con comportamento su scroll.
- [ ] Comporre layout condiviso (`MainLayout`) usato da tutte le pagine principali.

### 4) Migrazione componenti home (`index`)
- [ ] Migrare `Spinner` iniziale (mostra/nascondi su mount).
- [ ] Migrare `Hero/Carousel` principale con controlli prev/next.
- [ ] Migrare sezione "Get In Touch" (form UI lato frontend).
- [ ] Migrare sezione "About" con card/icones.
- [ ] Migrare sezione "Services" con griglia servizi.
- [ ] Migrare sezione "Project" con card immagini.
- [ ] Migrare sezione "Blog" con carousel.
- [ ] Migrare `Call To Action` newsletter.
- [ ] Migrare sezione `Pricing`.
- [ ] Migrare sezione `Team`.
- [ ] Migrare sezione `Testimonial` carousel.

### 5) Migrazione pagine interne template
- [ ] Creare `HomePage` rifinita e collegata al layout.
- [ ] Creare `AboutPage`.
- [ ] Creare `ServicePage`.
- [ ] Creare `ProjectPage`.
- [ ] Creare `PricePage`.
- [ ] Creare `BlogPage`.
- [ ] Creare `TeamPage`.
- [ ] Creare `TestimonialPage`.
- [ ] Creare `ContactPage`.
- [ ] Creare `NotFoundPage` (404).
- [ ] Verificare route attive e link menu coerenti.

### 6) Sostituzione logiche jQuery (`js/main.js`) con React
- [ ] Rimuovere dipendenza da jQuery nel frontend React.
- [ ] Reimplementare gestione spinner con stato React + `useEffect`.
- [ ] Reimplementare animazione `back-to-top` con listener scroll pulito.
- [ ] Sostituire carousel blog/testimonial con libreria React (es. Swiper/Embla/React Slick) o implementazione custom leggera.
- [ ] Gestire inizializzazione animazioni on-scroll con soluzione React-friendly (es. AOS/WOW equivalente, solo se necessario).

### 7) Gestione contenuti e dati
- [ ] Estrarre testi, card, voci menu, pricing, testimonial in `src/data/*` per evitare hardcode ripetuto.
- [ ] Collegare pagine e componenti ai dataset statici.
- [ ] Preparare interfaccia dati pronta a sostituzione futura con API.

### 8) Form e integrazione backend opzionale (Node.js)
- [ ] Definire comportamento dei form (contatto, newsletter, get started) in modalità placeholder (`console`/toast) per prima release.
- [ ] Se richiesto: creare micro-backend Node.js/Express in cartella separata (es. `server/`).
- [ ] Se richiesto: esporre endpoint minimi (`POST /contact`, `POST /newsletter`).
- [ ] Collegare frontend ai nuovi endpoint con gestione loading/success/error.

### 9) SEO base, accessibilita, performance
- [ ] Aggiornare `title`, `meta description`, favicon e open graph basilari.
- [ ] Verificare heading hierarchy (`h1-h2-h3`) e alt text immagini.
- [ ] Migliorare accessibilita base (label form, focus states, contrasto).
- [ ] Ottimizzare immagini (dimensioni/formati) senza rompere il design.

### 10) QA finale e readiness sviluppo
- [ ] Test responsive: mobile, tablet, desktop.
- [ ] Test navigazione completa e route non trovate (404).
- [ ] Test componenti dinamici (caroselli, spinner, back-to-top).
- [ ] Test build produzione (`npm run build`) e preview (`npm run preview`).
- [ ] Rifinitura pulizia codice e rimozione dead code/template non usato.

### 11) Criteri di accettazione (go/no-go)
- [ ] Tutte le pagine del template sono presenti in React e navigabili.
- [ ] Aspetto visivo allineato al template originale.
- [ ] Nessuna dipendenza runtime da jQuery.
- [ ] Struttura progetto pronta a personalizzazione contenuti reali.
- [ ] Eventuali endpoint backend solo se strettamente necessari e separati dal frontend.

