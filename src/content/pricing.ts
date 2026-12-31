import type { TileColor } from "@/components/ui/icon";
import type { Locale } from "@/lib/i18n";

/**
 * Prețurile de pornire afișate pe pagina /preturi.
 * Româna în lei, engleza în euro. Schimbă sumele aici și se actualizează pagina.
 */

export type PriceItem = {
  name: string;
  /** Tipul de proiect preselectat în formular (vezi PROJECT_TYPES). */
  type: string;
  price: string;
  unit?: string;
  text: string;
  items: string[];
  popular?: boolean;
  /** Prețul se stabilește la cerere: se afișează fără „de la”. */
  onRequest?: boolean;
  /** Textul butonului, dacă diferă de „Cere ofertă”. */
  cta?: string;
};

export type PriceGroup = {
  icon: string;
  color: TileColor;
  title: string;
  sub: string;
  /** Pagina serviciului (slug românesc) pentru „Detalii”. */
  service?: string;
  items: PriceItem[];
  /** Condiții afișate sub cardurile grupei. */
  conditions?: { title: string; items: string[] };
};

const RO = {
  metaTitle: "Prețuri",
  metaDescription: "Prețuri de pornire pentru site-uri, magazine online, administrare social media, producție video cu AI, poze de produs, editare video, agenți AI și CRM.",
  eyebrow: ["Prețuri clare", "Fără costuri ascunse"],
  title: ["Cât", "costă?"],
  lead: "Aici găsești prețurile de pornire pentru fiecare serviciu. După o discuție scurtă și gratuită primești o ofertă exactă, cu preț, termen și tot ce include.",
  from: "de la",
  popular: "Cel mai ales",
  choose: "Cere ofertă",
  details: "Detalii despre serviciu",
  more: "Vezi tot ce include",
  note: "Prețurile sunt finale: firma nu este plătitoare de TVA, deci nu se adaugă TVA. Sunt prețuri de pornire, orientative. Prețul final depinde de ce ai nevoie și îl primești în scris, în ofertă, înainte de orice plată. Bugetul pentru reclame plătite (Facebook, Google, TikTok) nu e inclus și se plătește separat, direct platformei.",
  groups: [
    {
      icon: "monitor",
      color: "blue",
      title: "Site-uri și magazine online",
      sub: "Plată o singură dată. Domeniul și găzduirea se plătesc separat.",
      service: "dezvoltare-website-uri",
      items: [
        { name: "Landing page", type: "website", price: "1.000 lei", text: "O singură pagină pentru o campanie, un produs sau un eveniment.", items: ["Design personalizat", "Formular de contact", "Adaptat pentru telefon", "Livrare în 3 zile lucrătoare"] },
        { name: "Site de prezentare", type: "website", price: "3.000 lei", popular: true, text: "Site complet pentru firmă: cine ești, ce oferi și cum te contactează clienții.", items: ["Până la 6 pagini", "Design personalizat", "Optimizare de bază pentru Google", "Formulare, hartă, rețele sociale", "Suport 30 de zile după lansare", "Livrare în 7–15 zile lucrătoare"] },
        { name: "Magazin online", type: "ecommerce", price: "6.000 lei", text: "Magazin gata de vânzare, ușor de administrat de tine.", items: ["Produse, categorii și filtre", "Plată cu cardul și ramburs", "Integrare curierat și facturare", "Instruire pentru administrare", "Suport 60 de zile după lansare", "Livrare în 15–30 de zile lucrătoare"] },
      ],
    },
    {
      icon: "megaphone",
      color: "purple",
      title: "Administrare social media",
      sub: "Abonament lunar, cu o perioadă minimă de 3 luni. După aceea continui de la lună la lună.",
      service: "administrare-social-media",
      items: [
        { name: "Start", type: "social", price: "1.500 lei", unit: "/ lună", text: "Prezență constantă pentru afaceri la început.", items: ["2 rețele sociale", "8 postări pe lună", "Calendar aprobat de tine", "Raport lunar"] },
        { name: "Creștere", type: "social", price: "2.500 lei", unit: "/ lună", popular: true, text: "Pentru afaceri care vor mai multă vizibilitate.", items: ["3 rețele sociale", "12 postări + 4 clipuri scurte pe lună", "Răspunsuri la comentarii", "Raport lunar cu recomandări"] },
        { name: "Complet", type: "social", price: "4.000 lei", unit: "/ lună", text: "Ne ocupăm de tot, inclusiv de reclame.", items: ["Până la 4 rețele sociale", "20 de postări + 8 clipuri scurte pe lună", "Administrare reclame plătite", "Raport lunar și discuție de strategie"] },
      ],
    },
    {
      icon: "play",
      color: "pink",
      title: "Filmare și editare video",
      sub: "Edităm materialele tale sau venim noi să filmăm, la tine sau în studioul nostru.",
      service: "editare-video",
      items: [
        { name: "Editare video", type: "video", price: "25 lei", unit: "/ minut", text: "Din materialele tale facem clipuri pentru Reels, TikTok, Shorts și YouTube.", items: ["Preț pe minut de video final", "Subtitrări și text pe ecran", "Muzică, tranziții și corecție de culoare"] },
        { name: "Filmare și editare video", type: "video", price: "Preț la cerere", onRequest: true, text: "Venim la locația afacerii tale și filmăm sau vii tu în studioul nostru pentru videoclipuri tip podcast. Apoi edităm totul.", items: ["Filmare la locația afacerii tale", "Videoclipuri tip podcast în studioul nostru", "Reels, TikTok, YouTube Shorts și videoclipuri lungi", "Editare, subtitrări și text pe ecran", "Muzică, tranziții și corecție de culoare", "Prețul depinde de distanță și de ce îți dorești"] },
      ],
    },
    {
      icon: "film",
      color: "pink",
      title: "Producție video cu AI",
      sub: "Preț pe secundă de video final livrat. Prețul final depinde de complexitatea proiectului.",
      service: "foto-video-produs-ai",
      items: [
        { name: "Video de produs", type: "ai", price: "2 lei", unit: "/ secundă", text: "Videoclipuri profesionale dedicate prezentării produselor, ideale pentru magazine online, social media și campanii de promovare.", items: ["Generarea imaginilor de referință cu AI", "Animarea și prezentarea produsului", "Crearea decorurilor și fundalurilor personalizate", "Mișcări profesionale de cameră", "Efecte vizuale și tranziții", "Muzică de fundal cu drepturi de utilizare comercială", "Integrarea logo-ului companiei", "Montaj video", "Export în format vertical, orizontal sau pătrat"] },
        { name: "Video publicitar", type: "ai", price: "3 lei", unit: "/ secundă", popular: true, text: "Videoclipuri publicitare concepute pentru promovarea produselor, serviciilor și ofertelor comerciale, adaptate publicului țintă.", items: ["Dezvoltarea conceptului creativ", "Realizarea scenariului publicitar", "Crearea unui hook pentru captarea atenției", "Generarea personajelor și decorurilor cu AI", "Prezentarea produselor sau serviciilor", "Dialoguri, voce narativă sau avataruri AI", "Evidențierea avantajelor comerciale", "Efecte vizuale și sonore", "Muzică de fundal cu drepturi de utilizare comercială", "Subtitrări și elemente grafice", "Integrarea identității vizuale a companiei", "Call-to-action (CTA)", "Montaj video profesional", "Export optimizat pentru Facebook, Instagram, TikTok, YouTube sau website"] },
        { name: "Video de prezentare a companiei", type: "ai", price: "3 lei", unit: "/ secundă", text: "Videoclipuri corporate destinate prezentării companiilor, activităților, serviciilor și valorilor acestora.", items: ["Dezvoltarea conceptului de prezentare", "Realizarea scenariului", "Generarea imaginilor și secvențelor video cu AI", "Prezentarea activității companiei", "Prezentarea produselor și serviciilor", "Integrarea materialelor furnizate de client", "Voce narativă profesională", "Animații și elemente grafice", "Integrarea logo-ului și identității vizuale", "Muzică de fundal cu drepturi de utilizare comercială", "Subtitrări", "Montaj și postproducție", "Export video în formatul solicitat"] },
        { name: "Videoclip muzical", type: "ai", price: "4 lei", unit: "/ secundă", text: "Videoclipuri muzicale originale realizate cu ajutorul inteligenței artificiale, adaptate mesajului, ritmului și atmosferei piesei muzicale furnizate de client.", items: ["Dezvoltarea conceptului artistic", "Realizarea scenariului vizual", "Crearea personajelor", "Generarea locațiilor și decorurilor", "Generarea imaginilor de referință", "Realizarea secvențelor video cu AI", "Menținerea continuității vizuale a personajelor", "Sincronizarea secvențelor cu piesa muzicală", "Sincronizarea buzelor cu vocea, unde este necesar și fezabil", "Efecte vizuale și tranziții cinematografice", "Corecții de culoare", "Montaj și postproducție", "Integrarea numelui artistului și a titlului piesei", "Export optimizat pentru YouTube și platformele de social media"] },
        { name: "Producție video cinematică, filme și microdrame", type: "ai", price: "5 lei", unit: "/ secundă", text: "Producții video complexe, realizate cu ajutorul inteligenței artificiale, dedicate scurtmetrajelor, filmelor, serialelor, microdramelor și reclamelor cinematografice.", items: ["Dezvoltarea conceptului cinematografic", "Realizarea scenariului și a structurii narative", "Construirea poveștii și a personajelor", "Realizarea storyboardului", "Generarea personajelor și a locațiilor", "Crearea imaginilor de referință pentru fiecare scenă", "Realizarea secvențelor video cu AI", "Dialoguri între personaje", "Sincronizarea buzelor cu dialogul, unde este necesar și fezabil", "Menținerea continuității personajelor, decorurilor și acțiunii", "Cadre și mișcări cinematografice de cameră", "Efecte vizuale speciale", "Design sonor și efecte audio", "Muzică cu drepturi de utilizare comercială", "Corecții de culoare și stilizare cinematografică", "Montaj video complex", "Subtitrări, titluri și elemente grafice", "Postproducție și export final"] },
      ],
      conditions: {
        title: "Condiții generale pentru producția video cu AI",
        items: [
          "Tarifele sunt calculate în funcție de durata videoclipului final livrat.",
          "Prețurile afișate sunt tarife de pornire.",
          "Prețul final se stabilește în funcție de complexitatea proiectului, numărul de personaje, locații, efecte speciale și cerințele clientului.",
          "Numărul de revizii incluse se stabilește în oferta comercială.",
          "Modificările suplimentare față de scenariul aprobat se tarifează separat.",
          "Pentru contractele recurente și proiectele de volum se oferă tarife personalizate.",
          "Materialele furnizate de client trebuie să dețină drepturile necesare de utilizare.",
          "Termenul de livrare se stabilește individual pentru fiecare proiect.",
        ],
      },
    },
    {
      icon: "camera",
      color: "purple",
      title: "Poze de produs cu AI",
      sub: "Preț pe imagine livrată. Pentru volume mari se oferă tarife personalizate.",
      service: "foto-video-produs-ai",
      items: [
        { name: "Poze de produs cu AI", type: "ai", price: "2,5 lei", unit: "/ imagine", text: "Imagini de prezentare și lifestyle pentru produsele tale, fără ședință foto.", items: ["Preț pe imagine livrată", "Imagini de prezentare și lifestyle", "Pentru site, magazin online și reclame", "2 runde de modificări", "Livrare în 7 zile lucrătoare"] },
      ],
    },
    {
      icon: "bot",
      color: "purple",
      title: "Dezvoltare și implementare agenți AI personalizați",
      sub: "Prețul se stabilește în funcție de funcționalități și complexitate.",
      service: "agenti-ai",
      items: [
        { name: "Agenți AI personalizați", type: "agenti", price: "990 lei", unit: "/ implementare", cta: "Solicită o ofertă personalizată", text: "Agenți AI construiți pe afacerea ta, care răspund clienților, vând, preiau comenzi și programări și automatizează munca repetitivă.", items: ["Agenți AI pentru vânzări", "Agenți AI pentru relații cu clienții", "Agenți AI pentru WhatsApp", "Agenți AI pentru email", "Agenți AI pentru preluarea comenzilor", "Agenți AI pentru ofertare și contracte", "Agenți AI pentru programări", "Agenți AI vocali", "Automatizarea proceselor de business"] },
      ],
    },
    {
      icon: "settings",
      color: "green",
      title: "Programe pentru afacerea ta",
      sub: "Construite pe măsură. Prețul depinde de ce trebuie să facă programul.",
      items: [
        { name: "CRM și automatizări", type: "crm", price: "10.000 lei", text: "Clienți, oferte, contracte, proiecte și facturare într-un singur loc.", items: ["Construit pe procesele tale", "Facturare SmartBill, Oblio sau FGO", "Sarcini repetitive făcute automat", "Livrare în 30–60 de zile"] },
        { name: "Platformă sau aplicație web", type: "saas", price: "25.000 lei", text: "Platforme cu conturi de utilizator, abonamente și plăți online.", items: ["Analiză și prototip înainte de dezvoltare", "Plăți și abonamente online", "Dezvoltare pe etape", "Livrare în 30–60 de zile"] },
        { name: "Mentenanță site", type: "website", price: "500 lei", unit: "/ lună", text: "Site-ul tău rămâne rapid, sigur și actualizat.", items: ["Actualizări și copii de siguranță", "Monitorizare și securitate", "Mici modificări de conținut"] },
      ],
    },
  ] as PriceGroup[],
  faqTitle: ["Întrebări despre prețuri", "Ce trebuie să știi înainte să ceri o ofertă."],
  faq: [
    ["De ce scrie „de la”?", "Fiecare afacere are nevoi diferite. Prețul de pornire e pentru varianta de bază, iar în ofertă vezi exact cât costă ce îți trebuie ție."],
    ["Cum se face plata?", "La proiecte plătești un avans de 50% la semnarea contractului și restul de 50% la livrare. Abonamentele se plătesc lunar, pe factură."],
    ["Sunt costuri ascunse?", "Nu. Tot ce e inclus și ce nu e inclus e scris în ofertă. Costurile separate (domeniu, găzduire, buget de reclame) sunt anunțate de la început."],
    ["Pot combina mai multe servicii?", "Da, și de obicei iese mai avantajos. De exemplu, un site plus administrare social media sau un magazin online plus poze de produs."],
  ] as [string, string][],
  cta: ["Nu știi ce ți se potrivește?", "Spune-ne pe scurt ce ai nevoie și îți recomandăm varianta potrivită pentru bugetul tău."],
};

const EN: typeof RO = {
  metaTitle: "Pricing",
  metaDescription: "Starting prices for websites, online stores, social media management, AI video production, product photos, video editing, AI agents and CRM.",
  eyebrow: ["Clear pricing", "No hidden costs"],
  title: ["How much does it", "cost?"],
  lead: "Here are the starting prices for every service. After a short, free call you get an exact proposal with price, timeline and everything that's included.",
  from: "from",
  popular: "Most chosen",
  choose: "Get a quote",
  details: "Service details",
  more: "See everything included",
  note: "Prices are final: the company is not VAT-registered, so no VAT is added. They are indicative starting prices. The final price depends on what you need, and you get it in writing, in the proposal, before any payment. Paid ad budgets (Facebook, Google, TikTok) are not included and are paid separately, directly to the platform.",
  groups: [
    {
      icon: "monitor",
      color: "blue",
      title: "Websites and online stores",
      sub: "One-time payment. Domain and hosting are paid separately.",
      service: "dezvoltare-website-uri",
      items: [
        { name: "Landing page", type: "website", price: "€200", text: "A single page for a campaign, product or event.", items: ["Custom design", "Contact form", "Mobile-friendly", "Delivered in 3 working days"] },
        { name: "Business website", type: "website", price: "€600", popular: true, text: "A complete company website: who you are, what you offer and how customers reach you.", items: ["Up to 6 pages", "Custom design", "Basic Google optimisation", "Forms, map, social links", "30 days of support after launch", "Delivered in 7–15 working days"] },
        { name: "Online store", type: "ecommerce", price: "€1,200", text: "A store ready to sell, easy for you to manage.", items: ["Products, categories and filters", "Card and cash-on-delivery payments", "Courier and invoicing integration", "Training to manage it", "60 days of support after launch", "Delivered in 15–30 working days"] },
      ],
    },
    {
      icon: "megaphone",
      color: "purple",
      title: "Social media management",
      sub: "Monthly plan with a 3-month minimum. After that, you continue month to month.",
      service: "administrare-social-media",
      items: [
        { name: "Start", type: "social", price: "€300", unit: "/ month", text: "Consistent presence for businesses getting started.", items: ["2 social networks", "8 posts per month", "Calendar approved by you", "Monthly report"] },
        { name: "Growth", type: "social", price: "€500", unit: "/ month", popular: true, text: "For businesses that want more visibility.", items: ["3 social networks", "12 posts + 4 short videos per month", "Replies to comments", "Monthly report with recommendations"] },
        { name: "Complete", type: "social", price: "€800", unit: "/ month", text: "We take care of everything, including ads.", items: ["Up to 4 social networks", "20 posts + 8 short videos per month", "Paid ads management", "Monthly report and strategy call"] },
      ],
    },
    {
      icon: "play",
      color: "pink",
      title: "Filming and video editing",
      sub: "We edit your footage, or we film it for you, at your place or in our studio.",
      service: "editare-video",
      items: [
        { name: "Video editing", type: "video", price: "€5", unit: "/ minute", text: "We turn your footage into videos for Reels, TikTok, Shorts and YouTube.", items: ["Price per minute of final video", "Subtitles and on-screen text", "Music, transitions and colour correction"] },
        { name: "Filming and video editing", type: "video", price: "Price on request", onRequest: true, text: "We come to your business location to film, or you come to our studio for podcast-style videos. Then we edit everything.", items: ["Filming at your business location", "Podcast-style videos in our studio", "Reels, TikTok, YouTube Shorts and long-form videos", "Editing, subtitles and on-screen text", "Music, transitions and colour correction", "The price depends on the distance and what you need"] },
      ],
    },
    {
      icon: "film",
      color: "pink",
      title: "AI video production",
      sub: "Priced per second of final delivered video. The final price depends on the project's complexity.",
      service: "foto-video-produs-ai",
      items: [
        { name: "Product video", type: "ai", price: "€0.40", unit: "/ second", text: "Professional videos that showcase your products, ideal for online stores, social media and promotional campaigns.", items: ["AI-generated reference images", "Product animation and presentation", "Custom sets and backgrounds", "Professional camera movements", "Visual effects and transitions", "Background music licensed for commercial use", "Company logo integration", "Video editing", "Export in vertical, horizontal or square format"] },
        { name: "Advertising video", type: "ai", price: "€0.60", unit: "/ second", popular: true, text: "Ad videos designed to promote products, services and commercial offers, tailored to your target audience.", items: ["Creative concept development", "Ad script writing", "An attention-grabbing hook", "AI-generated characters and sets", "Product or service presentation", "Dialogue, voice-over or AI avatars", "Highlighting the commercial benefits", "Visual and sound effects", "Background music licensed for commercial use", "Subtitles and graphic elements", "Company visual identity integration", "Call-to-action (CTA)", "Professional video editing", "Export optimised for Facebook, Instagram, TikTok, YouTube or website"] },
        { name: "Company presentation video", type: "ai", price: "€0.60", unit: "/ second", text: "Corporate videos that present companies, their activities, services and values.", items: ["Presentation concept development", "Script writing", "AI-generated images and video sequences", "Presentation of the company's activity", "Presentation of products and services", "Integration of client-supplied materials", "Professional voice-over", "Animations and graphic elements", "Logo and visual identity integration", "Background music licensed for commercial use", "Subtitles", "Editing and post-production", "Video export in the requested format"] },
        { name: "Music video", type: "ai", price: "€0.80", unit: "/ second", text: "Original music videos made with artificial intelligence, matched to the message, rhythm and mood of the track supplied by the client.", items: ["Artistic concept development", "Visual script", "Character creation", "AI-generated locations and sets", "AI-generated reference images", "AI video sequences", "Visual continuity of the characters", "Sequences synced to the music track", "Lip sync to the vocals, where needed and feasible", "Visual effects and cinematic transitions", "Colour correction", "Editing and post-production", "Artist name and track title integration", "Export optimised for YouTube and social media platforms"] },
        { name: "Cinematic video production, films and micro-dramas", type: "ai", price: "€1", unit: "/ second", text: "Complex video productions made with artificial intelligence, for short films, films, series, micro-dramas and cinematic commercials.", items: ["Cinematic concept development", "Script and narrative structure", "Story and character building", "Storyboard", "AI-generated characters and locations", "Reference images for every scene", "AI video sequences", "Dialogue between characters", "Lip sync to the dialogue, where needed and feasible", "Continuity of characters, sets and action", "Cinematic shots and camera movements", "Special visual effects", "Sound design and audio effects", "Music licensed for commercial use", "Colour grading and cinematic styling", "Complex video editing", "Subtitles, titles and graphic elements", "Post-production and final export"] },
      ],
      conditions: {
        title: "General terms for AI video production",
        items: [
          "Rates are calculated based on the length of the final delivered video.",
          "The prices shown are starting rates.",
          "The final price depends on the project's complexity, the number of characters, locations, special effects and the client's requirements.",
          "The number of included revisions is set in the commercial proposal.",
          "Additional changes to the approved script are charged separately.",
          "Custom rates are available for recurring contracts and volume projects.",
          "Materials supplied by the client must carry the necessary usage rights.",
          "The delivery time is set individually for each project.",
        ],
      },
    },
    {
      icon: "camera",
      color: "purple",
      title: "AI product photos",
      sub: "Priced per delivered image. Custom rates for large volumes.",
      service: "foto-video-produs-ai",
      items: [
        { name: "AI product photos", type: "ai", price: "€0.50", unit: "/ image", text: "Product and lifestyle images for your products, without a photo shoot.", items: ["Price per delivered image", "Product and lifestyle images", "For website, online store and ads", "2 rounds of changes", "Delivered in 7 working days"] },
      ],
    },
    {
      icon: "bot",
      color: "purple",
      title: "Development and deployment of custom AI agents",
      sub: "The price depends on the features and complexity.",
      service: "agenti-ai",
      items: [
        { name: "Custom AI agents", type: "agenti", price: "€200", unit: "/ deployment", cta: "Request a custom quote", text: "AI agents built around your business that answer customers, sell, take orders and bookings and automate repetitive work.", items: ["Sales AI agents", "Customer service AI agents", "WhatsApp AI agents", "Email AI agents", "Order-taking AI agents", "Quote and contract AI agents", "Booking AI agents", "Voice AI agents", "Business process automation"] },
      ],
    },
    {
      icon: "settings",
      color: "green",
      title: "Software for your business",
      sub: "Built to measure. The price depends on what the software needs to do.",
      items: [
        { name: "CRM and automation", type: "crm", price: "€2,000", text: "Clients, proposals, contracts, projects and invoicing in one place.", items: ["Built around your processes", "Invoicing integrations", "Repetitive tasks done automatically", "Delivered in 30–60 days"] },
        { name: "Web platform or app", type: "saas", price: "€5,000", text: "Platforms with user accounts, subscriptions and online payments.", items: ["Analysis and prototype before development", "Online payments and subscriptions", "Built in stages", "Delivered in 30–60 days"] },
        { name: "Website maintenance", type: "website", price: "€100", unit: "/ month", text: "Your website stays fast, secure and up to date.", items: ["Updates and backups", "Monitoring and security", "Small content changes"] },
      ],
    },
  ],
  faqTitle: ["Pricing questions", "What to know before asking for a quote."],
  faq: [
    ["Why does it say “from”?", "Every business needs something different. The starting price is for the basic version, and the proposal shows exactly what you need costs."],
    ["How does payment work?", "For projects, you pay a 50% deposit when signing the contract and the remaining 50% on delivery. Monthly plans are invoiced monthly."],
    ["Are there hidden costs?", "No. Everything included and not included is written in the proposal. Separate costs (domain, hosting, ad budget) are stated upfront."],
    ["Can I combine several services?", "Yes, and it's usually better value. For example, a website plus social media management, or an online store plus product photos."],
  ],
  cta: ["Not sure what fits you?", "Tell us briefly what you need and we'll recommend the right option for your budget."],
};

export const pricing = (l: Locale) => (l === "en" ? EN : RO);
