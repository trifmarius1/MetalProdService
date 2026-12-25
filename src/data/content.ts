export type Locale = "ro" | "en";

export const COMPANY = {
  legalName: "Metal Prod Service S.R.L.",
  shortName: "Metal Prod Service",
  founded: 2005,
  cui: "RO18205726",
  address: "Parc Industrial Sud nr. 2/B, 440186 Satu Mare, România",
  addressEn: "Parc Industrial Sud nr. 2/B, 440186 Satu Mare, Romania",
  rfqEmail: "rfq@metalprodservice.com",
  contactEmail: "contact@metalprodservice.com",
  ownerDeliveryEmail: "trif_marius1@yahoo.com",
  geo: { lat: 47.725987, lon: 22.868861 },
  mapUrl: "https://www.openstreetmap.org/?mlat=47.725987&mlon=22.868861#map=17/47.72599/22.86886",
} as const;

export const assetUrl = (relativePath: string): string => {
  const clean = relativePath.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
};

export interface ProductItem {
  id: string;
  category: "gears" | "shafts" | "milling" | "plastics";
  image: string;
  name: Record<Locale, string>;
  material: Record<Locale, string>;
  application: Record<Locale, string>;
  spec: Record<Locale, string>;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "shaft",
    category: "shafts",
    image: "images/products/shaft.jpg",
    name: {
      ro: "Arbore de transmisie canelat",
      en: "Splined transmission shaft",
    },
    material: {
      ro: "Oțel 16MnCr5 • cementat 60±2 HRC",
      en: "16MnCr5 steel • case-hardened 60±2 HRC",
    },
    application: {
      ro: "Cutii de viteze agricole și industriale",
      en: "Agricultural and industrial gearboxes",
    },
    spec: {
      ro: "Bătaie totală < 0,008 mm",
      en: "Total runout < 0.008 mm",
    },
  },
  {
    id: "pom-gears",
    category: "gears",
    image: "images/products/pom-gears.jpg",
    name: {
      ro: "Pinion silențios de transport, turație înaltă",
      en: "High-speed silent transport pinion",
    },
    material: {
      ro: "POM virgin (poliacetal / Delrin)",
      en: "Virgin POM (polyacetal / Delrin)",
    },
    application: {
      ro: "Automatizare și linii de procesare",
      en: "Automation and processing lines",
    },
    spec: {
      ro: "Toleranțe ISO js6",
      en: "ISO js6 tolerances",
    },
  },
  {
    id: "screws",
    category: "shafts",
    image: "images/products/screws.jpg",
    name: {
      ro: "Șuruburi conducătoare rectificate",
      en: "Ground high-strength lead screws",
    },
    material: {
      ro: "Oțel 42CrMo4 • călit și revenit (32–36 HRC)",
      en: "42CrMo4 steel • quenched & tempered (32–36 HRC)",
    },
    application: {
      ro: "Ansambluri de acționare CNC grele",
      en: "Heavy-duty CNC axis drive assemblies",
    },
    spec: {
      ro: "Lot 2.500 buc",
      en: "Batch 2,500 pcs",
    },
  },
  {
    id: "manifold",
    category: "milling",
    image: "images/products/manifold.jpg",
    name: {
      ro: "Bloc distribuitor hidraulic înaltă presiune",
      en: "High-pressure hydraulic manifold block",
    },
    material: {
      ro: "Inox AISI 316L (rezistent la acizi)",
      en: "AISI 316L stainless steel (acid-resistant)",
    },
    application: {
      ro: "Sisteme hidraulice marine și offshore",
      en: "Marine and offshore hydraulic systems",
    },
    spec: {
      ro: "Testat la 350 bar",
      en: "Tested at 350 bar",
    },
  },
  {
    id: "al-bracket",
    category: "milling",
    image: "images/products/al-bracket.jpg",
    name: {
      ro: "Consolă gimbal ultra-ușoară frezată 5 axe",
      en: "Ultra-light 5-axis milled gimbal bracket",
    },
    material: {
      ro: "Aluminiu 7075-T6 (Ergal) • anodizat negru",
      en: "7075-T6 aluminium (Ergal) • black anodized",
    },
    application: {
      ro: "Robotică aeriană și sisteme de inspecție",
      en: "Aerial robotics and inspection systems",
    },
    spec: {
      ro: "Masă 42 g • ±0,005 mm",
      en: "Weight 42 g • ±0.005 mm",
    },
  },
  {
    id: "ptfe-flange",
    category: "plastics",
    image: "images/products/ptfe-flange.jpg",
    name: {
      ro: "Flanșă de etanșare criogenică / temperatură înaltă",
      en: "Cryogenic & high-temperature sealing flange",
    },
    material: {
      ro: "PTFE pur (Teflon)",
      en: "Pure PTFE (Teflon)",
    },
    application: {
      ro: "Ansamblu corp de valvă chimică",
      en: "Chemical valve body assembly",
    },
    spec: {
      ro: "−180 °C … +240 °C",
      en: "−180 °C … +240 °C",
    },
  },
];

export interface MachineItem {
  id: string;
  tag: string;
  category: Record<Locale, string>;
  model: Record<Locale, string>;
  params: Record<Locale, string>;
  capability: Record<Locale, string>;
}

export const MACHINES: MachineItem[] = [
  {
    id: "turning",
    tag: "CNC LATHE",
    category: { ro: "Centre de strunjire CNC", en: "CNC Turning Centers" },
    model: {
      ro: "Strunguri slant-bed de precizie cu scule motorizate și alimentator de bară",
      en: "Precision slant-bed CNC lathes with live tooling and bar feeders",
    },
    params: {
      ro: "Ø max. 380 mm • lungime 650 mm • pasaj bară Ø 65 mm",
      en: "Max Ø 380 mm • length 650 mm • bar capacity Ø 65 mm",
    },
    capability: {
      ro: "Arbori, bucșe, pini, șuruburi, fitinguri hidraulice — serie continuă și unicat",
      en: "Shafts, bushings, pins, lead screws, hydraulic fittings — series & single parts",
    },
  },
  {
    id: "milling",
    tag: "CNC MILL",
    category: { ro: "Frezare CNC verticală 3–5 axe", en: "Vertical CNC Milling 3–5 Axis" },
    model: {
      ro: "Centre grele 3 și 4/5 axe (clasă Cormak Mill 530 & axe de cuplu ridicat)",
      en: "Heavy-duty 3 & 4/5-axis centers (Cormak Mill 530 class & high-torque spindles)",
    },
    params: {
      ro: "X: 800 × Y: 500 × Z: 550 mm • 12.000 RPM • avans 30 m/min",
      en: "X: 800 × Y: 500 × Z: 550 mm • 12,000 RPM • 30 m/min rapid",
    },
    capability: {
      ro: "Piese prismatice, carcase, blocuri hidraulice, plăci de matriță, Ra 0,4 µm",
      en: "Prismatic housings, hydraulic manifolds, mould plates, Ra 0.4 µm",
    },
  },
  {
    id: "heat",
    tag: "HEAT TREAT",
    category: { ro: "Cuptoare tratament termic proprii", en: "In-House Heat Treatment Furnaces" },
    model: {
      ro: "Cuptoare cu cameră înaltă temperatură, profilare PID cu microprocesor",
      en: "High-temperature chamber furnaces with digital PID ramp control",
    },
    params: {
      ro: "Până la 1.200 °C • cameră 200 L • monitorizare multi-termocuplu",
      en: "Up to 1,200 °C • 200 L chamber • multi-thermocouple logging",
    },
    capability: {
      ro: "Călire, revenire, cementare (58–62 HRC) și detensionare în casă",
      en: "Quenching, tempering, case-hardening (58–62 HRC) & stress relief in-house",
    },
  },
  {
    id: "metrology",
    tag: "QA / ISO",
    category: { ro: "Metrologie & Control Calitate", en: "Metrology & Quality Assurance" },
    model: {
      ro: "Micrometre Mitutoyo Digimatic, alezometre, mese de granit, durimetre optice",
      en: "Mitutoyo Digimatic micrometers, bore gauges, granite tables & hardness testers",
    },
    params: {
      ro: "Rezoluție 0,001 mm • Rockwell / Brinell etalonat ISO 6508",
      en: "0.001 mm resolution • ISO 6508 calibrated Rockwell / Brinell",
    },
    capability: {
      ro: "Control piesă cu piesă, protocol first-article, certificate dimensionale & HRC",
      en: "First-article & SPC inspection, dimensional and hardness certificates",
    },
  },
];

export const UI = {
  ro: {
    nav: {
      studio: "Studio 3D",
      family: "Povestea noastră",
      services: "Servicii",
      catalogue: "Piese & Utilaje",
      process: "Cum lucrăm",
      contact: "Contact",
      cta: "Solicită ofertă",
    },
    hero: {
      badge: "Companie de familie • Din 2005 în Satu Mare",
      iso: "ISO 9001:2015",
      titleLine1: "Prelucrări CNC și strunjire",
      titleAccent: "la precizie de micron.",
      subtitle:
        "Atelier de familie orientat pe calitate, unde fiecare roată dințată, arbore strunjit sau piesă frezată trece prin mâinile și controlul direct al echipei noastre — de la prototip unicat la serii de 100.000+ bucăți.",
      ctaPrimary: "Solicită ofertă / Trimite desen",
      ctaSecondary: "Explorează capabilitățile",
      ctaNote: "Răspuns tehnic și ofertă clară în 24 de ore lucrătoare.",
      metrics: [
        { value: "±0,005 mm", label: "Toleranță prelucrare" },
        { value: "2005", label: "Afacere de familie" },
        { value: "1.200 °C", label: "Călire în casă" },
        { value: "48–72 h", label: "Prototip rapid" },
      ],
    },
    studio: {
      label: "Atelier 3D Interactiv",
      dragHint: "Trage pentru rotire 360°",
      parts: {
        gear: {
          name: "Roată Dințată & Pinion",
          short: "Angrenaj 3D",
          hud: "MODUL m=2.5  •  Z₁=24 / Z₂=12  •  RAPORT 2:1  •  DIN 6885",
          desc: "Profil evolventic matematic cu șanfrenare, canal de pană, găuri de ușurare și pinion angrenat sincronizat.",
        },
        shaft: {
          name: "Arbore Strunjit CNC",
          short: "Strung CNC",
          hud: "Ø 48 / Ø 32 h6  •  FILET M24×1.5  •  BĂTAIE <0,008 mm",
          desc: "Strunjire CNC multi-treaptă cu canale de degajare, filet exterior de precizie, canal de pană și bucșă din bronz.",
        },
        flange: {
          name: "Carcasă Frezată 5-Axe",
          short: "Frezare CNC",
          hud: "AL 7075 / INOX 316L  •  8×M8 PCD 96  •  Ra 0,4 µm",
          desc: "Frezare CNC cu buzunar interior adânc, alezaj central H7, flanșă octogonală și porturi hidraulice radiale.",
        },
      },
      materials: {
        steel: "Oțel Inox 316L",
        bronze: "Alamă / Bronz",
        titanium: "Aluminiu Eloxat",
        cad: "Vedere CAD",
      },
      pause: "Pauză",
      play: "Rotește",
      reset: "Resetează",
    },
    family: {
      kicker: "Povestea noastră & Standardul de calitate",
      title: "Precizia nu stă doar în mașina CNC, ci în oamenii care își pun numele pe fiecare piesă.",
      quote:
        "„Fiind o companie de familie independentă, nu tratăm clienții ca pe numere de comandă. Fiecare piesă — de la un arbore unicat pentru o linie oprită până la un lot de 50.000 de bucăți — este verificată personal.”",
      p1: "Fondată în 2005 în Satu Mare, Metal Prod Service a crescut organic dintr-un atelier mecanic tradițional într-o unitate modernă de prelucrări CNC, strunjire automată și tratament termic intern.",
      p2: "Lucrați direct cu inginerii și operatorii care programează și măsoară piesele dumneavoastră — fără birocrație, cu termene oneste și control dimensional Mitutoyo la prima, mijlocul și ultima piesă din lot.",
      exteriorCaption: "Exteriorul fabricii — Parc Industrial Sud, Satu Mare",
      interiorCaption: "Hala de producție — centre de frezare CNC, strunguri automate și metrologie",
      pillars: [
        {
          title: "Responsabilitate de familie",
          body: "Termenul promis și cota H7 sau 60 HRC din desen sunt angajamente personale, nu estimări.",
        },
        {
          title: "Dialog direct cu inginerul",
          body: "Analizăm desenul CAD (DFM) înainte de așchiere pentru a optimiza razele, costul și durabilitatea.",
        },
        {
          title: "De la 1 piesă la 100.000+",
          body: "Flexibilitate reală pentru prototipuri urgente (48–72 h) și producție de serie cu SPC.",
        },
        {
          title: "Totul sub același acoperiș",
          body: "Strunjire, frezare, tratament termic intern și metrologie — zero întârzieri cu terții.",
        },
      ],
    },
    services: {
      kicker: "Servicii & Capabilități",
      title: "Strunjire CNC, Frezare CNC și Tratament Termic — într-un singur atelier.",
      lead: "Prelucrăm metale masive și materiale plastice tehnice cu precizie repetabilă și control dimensional complet.",
      cards: [
        {
          tag: "01 / STRUNG CNC",
          title: "Strunjire CNC & Așchiere Automată",
          body: "Strunguri slant-bed cu alimentator de bară și scule motorizate pentru arbori, bucșe, pini, șuruburi conducătoare și fitinguri hidraulice — fără repriză secundară.",
          specs: ["Ø 3 mm – Ø 450 mm", "Pasaj bară Ø 65 mm", "Filetare, canelare & alezare"],
        },
        {
          tag: "02 / FREZARE CNC",
          title: "Frezare CNC de Precizie (3 & 5 Axe)",
          body: "Centre verticale ultra-rigide pentru carcase complexe, blocuri hidraulice, plăci de matriță, buzunare adânci și conturări fine direct de pe ax.",
          specs: ["Toleranțe până la ±0,005 mm", "Rugozitate Ra 0,4 – 0,8 µm", "Cursă 800 × 500 × 550 mm"],
        },
        {
          tag: "03 / ANGRENAJE & SERIE",
          title: "Piese de Precizie, Prototipuri & Serie",
          body: "De la piese unicat de urgență și prototipare R&D (48–72 h) până la loturi de 500 – 100.000+ bucăți cu dispozitive dedicate și control statistic.",
          specs: ["Prototipuri 48–72 h", "Serii 500 – 100.000+ buc", "Analiză DFM gratuită"],
        },
        {
          tag: "04 / TRATAMENT TERMIC",
          title: "Călire, Revenire & Cementare în Casă",
          body: "Cuptoare industriale proprii până la 1.200 °C cu control digital PID — eliminăm timpii morți și deformările cauzate de externalizarea tratamentului termic.",
          specs: ["Călire & revenire precisă", "Cementare 58–62 HRC", "Detensionare arbori & plăci"],
        },
      ],
      materialsTitle: "Materiale prelucrate frecvent",
      materialsLead: "Selectăm regimurile de așchiere și sculele potrivite fiecărui aliaj sau polimer tehnic:",
      materials: [
        { group: "Oțeluri carbon & aliate", items: "OL37, OL52, C45, 42CrMo4, 16MnCr5, 1.2379" },
        { group: "Oțeluri inoxidabile", items: "AISI 304, AISI 316L, AISI 303, AISI 420" },
        { group: "Aluminiu industrial & aero", items: "6060, 6082-T6, 7075-T6 (Ergal)" },
        { group: "Neferoase", items: "Alamă CW614N (Ms58), Bronz, Cupru Cu-ETP" },
        { group: "Plastice tehnice", items: "POM (Delrin), PTFE (Teflon), PA6 (Nylon), PVC" },
      ],
    },
    catalogue: {
      kicker: "Piese reale & Parc de mașini",
      title: "Componente demonstrate pe ax în atelierul nostru",
      lead: "Exemple reale executate pentru clienți din industria auto, hidraulică, utilaje agricole, robotică și procesare.",
      filters: {
        all: "Toate",
        shafts: "Strunjire & Arbori",
        gears: "Angrenaje",
        milling: "Frezare CNC",
        plastics: "Plastice tehnice",
      },
      quoteSimilar: "Cere ofertă similară",
      machinesTitle: "Parc de utilaje, cuptoare și metrologie",
      machinesLead: "Frezare, strunjire, tratament termic și control Mitutoyo în aceeași hală din Satu Mare.",
    },
    process: {
      kicker: "Cum lucrăm",
      title: "Patru pași clari, de la schiță la piesa verificată",
      steps: [
        {
          num: "01",
          title: "Trimiteți desenul sau modelul",
          body: "Ne trimiteți fișierul tehnic (STEP, DXF, DWG, PDF) sau o piesă model împreună cu cantitatea și materialul dorit.",
        },
        {
          num: "02",
          title: "Evaluare tehnică & ofertă în 24h",
          body: "Un inginer analizează toleranțele, semifabricatul și tratamentul termic și vă transmite un preț corect și termen realist.",
        },
        {
          num: "03",
          title: "Prelucrare CNC, călire & control",
          body: "Executăm strunjirea/frezarea, tratamentul termic intern și măsurăm fiecare cotă critică cu instrumentar Mitutoyo.",
        },
        {
          num: "04",
          title: "Ambalare sigură & livrare la timp",
          body: "Piesele sunt protejate, etichetate pe lot și expediate la data confirmată — inclusiv expedieri programate sâmbăta.",
        },
      ],
    },
    rfq: {
      kicker: "Cerere de ofertă (RFQ)",
      title: "Trimiteți specificațiile piesei — răspundem în 24 de ore",
      lead: "Completați detaliile esențiale mai jos. Puteți trimite cererea direct prin email (cu atașarea desenului STEP/DXF/PDF) sau copia rezumatul formatat.",
      operationLabel: "Tip prelucrare",
      operations: [
        { id: "strunjire", label: "Strunjire CNC / Strung" },
        { id: "frezare", label: "Frezare CNC (3–5 axe)" },
        { id: "angrenaje", label: "Roți dințate / Angrenaje" },
        { id: "mixt", label: "Combinat + Tratament termic" },
      ],
      materialLabel: "Material",
      materials: ["Oțel (C45 / 42CrMo4 / 16MnCr5)", "Inox (304 / 316L)", "Aluminiu (6082 / 7075)", "Alamă / Bronz / Cupru", "Plastic tehnic (POM / PTFE / PA6)", "Alt material / nespecificat"],
      heatLabel: "Tratament termic",
      heats: ["Fără tratament", "Călire și revenire", "Cementare (58–62 HRC)", "Detensionare"],
      qtyLabel: "Cantitate estimată",
      qtyPlaceholder: "ex. 1 prototip / 50 buc / 5.000 buc",
      companyLabel: "Companie / CUI (opțional)",
      companyPlaceholder: "ex. S.C. Industrial S.R.L.",
      nameLabel: "Persoană de contact *",
      namePlaceholder: "Nume și prenume",
      emailLabel: "Email *",
      emailPlaceholder: "nume@companie.ro",
      phoneLabel: "Telefon",
      phonePlaceholder: "+40 7xx xxx xxx",
      notesLabel: "Toleranțe, dimensiuni și observații",
      notesPlaceholder: "Menționați dimensiunile aproximative, toleranțele critice (ex. H7, ±0,01 mm), termenul dorit și dacă aveți desen STEP/DXF/PDF...",
      sendEmail: "Deschide email cu cererea completată",
      copyBtn: "Copiază rezumatul cererii",
      copied: "Rezumat copiat în clipboard!",
      hint: "Desenul tehnic (STEP, DXF, PDF) îl puteți atașa direct în mesajul de email care se deschide.",
      validationErr: "Vă rugăm completați numele și o adresă de email validă.",
      openedMsg: "Aplicația de email s-a deschis cu toate detaliile completate. Atașați desenul tehnic dacă aveți unul.",
    },
    contact: {
      kicker: "Date de contact & Locație",
      title: "Vorbiți direct cu atelierul din Satu Mare",
      addressLabel: "Adresa fabricii",
      cuiLabel: "Date fiscale",
      emailLabel: "Email tehnic & RFQ",
      hoursLabel: "Program producție",
      hoursWeek: "Luni – Vineri: 07:00 – 19:00 (2 schimburi)",
      hoursSat: "Sâmbătă: 08:00 – 14:00 (mentenanță & expedieri)",
      mapCta: "Deschide harta (OpenStreetMap)",
      logistics: "Acces facil pentru transport industrial și TIR-uri de 40 t în Parcul Industrial Sud.",
    },
    faq: {
      kicker: "Întrebări frecvente",
      title: "Răspunsuri clare pentru ingineri și achiziții",
      items: [
        {
          q: "Ce toleranțe și rugozități puteți garanta?",
          a: "Prelucrare standard ±0,01 mm și ultra-precizie până la ±0,005 mm pe cotele critice, cu rugozitate Ra 0,4 – 0,8 µm, verificate cu instrumentar Mitutoyo etalonat.",
        },
        {
          q: "Executați și piese unicat sau doar serii mari?",
          a: "Executăm atât prototipuri și piese unicat de reparație (cu livrare rapidă în 48–72 h), cât și serii mici, medii sau mari de până la 100.000+ bucăți.",
        },
        {
          q: "Tratamentul termic se face intern sau la subcontractori?",
          a: "Intern, în propriile cuptoare controlate PID până la 1.200 °C — călire, revenire, cementare și detensionare cu verificarea durității Rockwell/Brinell.",
        },
        {
          q: "Ce formate de desen tehnic acceptați?",
          a: "Acceptăm STEP / STP, IGES, DXF, DWG, PDF sau chiar o piesă fizică model pe care o putem măsura și reproduce în atelier.",
        },
      ],
    },
    footer: {
      tagline: "Prelucrări CNC de precizie • Strung automat • Tratament termic intern • Satu Mare",
      rights: "© 2026 Metal Prod Service S.R.L. Toate drepturile rezervate.",
      iso: "Calitate ISO 9001:2015 • CUI RO18205726",
    },
  },
  en: {
    nav: {
      studio: "3D Studio",
      family: "Our Story",
      services: "Services",
      catalogue: "Parts & Machines",
      process: "Process",
      contact: "Contact",
      cta: "Request Quote",
    },
    hero: {
      badge: "Family-Owned Workshop • Since 2005 in Satu Mare, EU",
      iso: "ISO 9001:2015",
      titleLine1: "CNC milling & lathe turning",
      titleAccent: "with micron accuracy.",
      subtitle:
        "A quality-driven family machine shop where every involute gear, turned shaft, and milled housing is personally inspected by our engineers — from urgent single prototypes to 100,000+ series runs.",
      ctaPrimary: "Request Quote / Send Drawing",
      ctaSecondary: "Explore Capabilities",
      ctaNote: "Engineering review and transparent quote within 24 business hours.",
      metrics: [
        { value: "±0.005 mm", label: "Machining tolerance" },
        { value: "2005", label: "Family-owned since" },
        { value: "1,200 °C", label: "In-house hardening" },
        { value: "48–72 h", label: "Rapid prototype" },
      ],
    },
    studio: {
      label: "Interactive 3D Studio",
      dragHint: "Drag to orbit 360°",
      parts: {
        gear: {
          name: "Involute Gear & Pinion",
          short: "3D Gear",
          hud: "MODULE m=2.5  •  Z₁=24 / Z₂=12  •  RATIO 2:1  •  DIN 6885",
          desc: "Mathematically generated involute tooth profile with chamfered flanks, keyway bore, weight-relief pockets, and meshing pinion.",
        },
        shaft: {
          name: "CNC Turned Drive Shaft",
          short: "CNC Lathe",
          hud: "Ø 48 / Ø 32 h6  •  M24×1.5 THREAD  •  RUNOUT <0.008 mm",
          desc: "Multi-step CNC lathe shaft with stress-relief grooves, precision external thread, keyway, and machined bronze collar.",
        },
        flange: {
          name: "5-Axis Milled Housing",
          short: "CNC Milling",
          hud: "AL 7075 / 316L SS  •  8×M8 PCD 96  •  Ra 0.4 µm",
          desc: "Multi-axis milled hydraulic flange with deep internal pocket, H7 central bore, octagonal profile, and radial ports.",
        },
      },
      materials: {
        steel: "316L Stainless",
        bronze: "Brass / Bronze",
        titanium: "Anodized Alloy",
        cad: "CAD Wireframe",
      },
      pause: "Pause",
      play: "Rotate",
      reset: "Reset",
    },
    family: {
      kicker: "Family Heritage & Quality Standard",
      title: "True precision lives not only in CNC spindles, but in the people who stand behind every part.",
      quote:
        "“As an independent family business, we never treat clients as order numbers. Every component — from one emergency shaft for a stopped line to 50,000 serialized parts — gets personal engineering oversight.”",
      p1: "Founded in 2005 in Satu Mare, Romania, Metal Prod Service evolved from a dedicated mechanical workshop into a high-precision CNC milling, automatic lathe turning, and in-house heat treatment facility.",
      p2: "You speak directly with the engineers and machinists running your parts — zero corporate bureaucracy, honest lead times, and Mitutoyo metrology verification on first, mid-batch, and final pieces.",
      exteriorCaption: "Factory exterior — Parc Industrial Sud, Satu Mare",
      interiorCaption: "Production floor — CNC milling lines, automatic lathes & metrology",
      pillars: [
        {
          title: "Family accountability",
          body: "Promised delivery dates, H7 fits, and 60 HRC hardness specs are personal commitments.",
        },
        {
          title: "Engineer-to-engineer dialogue",
          body: "Free DFM review before cutting metal to optimize radii, stock, and cost.",
        },
        {
          title: "From 1 piece to 100,000+",
          body: "Fast-track 48–72 h prototypes alongside SPC-monitored serial manufacturing.",
        },
        {
          title: "All under one roof",
          body: "Turning, milling, in-house heat treatment, and inspection with zero third-party delays.",
        },
      ],
    },
    services: {
      kicker: "Services & Capabilities",
      title: "CNC Turning, CNC Milling & In-House Heat Treatment under one roof.",
      lead: "We machine solid metals and engineering plastics with repeatable accuracy and complete dimensional control.",
      cards: [
        {
          tag: "01 / CNC LATHE",
          title: "CNC Turning & Automatic Bar Machining",
          body: "Slant-bed CNC lathes with bar feeders and live tooling for shafts, bushings, pins, lead screws, and hydraulic connectors — complete in one setup.",
          specs: ["Ø 3 mm – Ø 450 mm", "Ø 65 mm bar capacity", "Threading, grooving & boring"],
        },
        {
          tag: "02 / CNC MILLING",
          title: "Precision CNC Milling (3 & 5 Axis)",
          body: "High-rigidity vertical machining centers for complex housings, hydraulic manifolds, mould plates, deep pockets, and fine surface finishes.",
          specs: ["Tolerances down to ±0.005 mm", "Surface Ra 0.4 – 0.8 µm", "800 × 500 × 550 mm travel"],
        },
        {
          tag: "03 / GEARS & SERIES",
          title: "Precision Components, Prototypes & Series",
          body: "From emergency single parts and R&D prototyping (48–72 h) to 500 – 100,000+ series batches with dedicated fixtures and SPC.",
          specs: ["48–72 h prototypes", "500 – 100,000+ series", "Free DFM analysis"],
        },
        {
          tag: "04 / HEAT TREATMENT",
          title: "In-House Quenching, Tempering & Hardening",
          body: "Dedicated chamber furnaces up to 1,200 °C with digital PID profiling — eliminating subcontracting delays and distortion risks.",
          specs: ["Quenching & tempering", "Case-hardening 58–62 HRC", "Stress relief stabilization"],
        },
      ],
      materialsTitle: "Materials we machine daily",
      materialsLead: "Tailored cutting geometries and tooling for structural metals, stainless alloys, and technical polymers:",
      materials: [
        { group: "Carbon & Alloy Steels", items: "OL37, OL52, C45, 42CrMo4, 16MnCr5, 1.2379" },
        { group: "Stainless Steels", items: "AISI 304, AISI 316L, AISI 303, AISI 420" },
        { group: "Industrial & Aero Aluminium", items: "6060, 6082-T6, 7075-T6 (Ergal)" },
        { group: "Non-Ferrous Metals", items: "Brass CW614N (Ms58), Bronze, Copper Cu-ETP" },
        { group: "Engineering Plastics", items: "POM (Delrin), PTFE (Teflon), PA6 (Nylon), PVC" },
      ],
    },
    catalogue: {
      kicker: "Proven Parts & Machine Park",
      title: "Real components machined on our spindles",
      lead: "A selection of precision parts produced for automotive, hydraulics, agricultural gearboxes, robotics, and processing lines.",
      filters: {
        all: "All",
        shafts: "Turning & Shafts",
        gears: "Gears",
        milling: "CNC Milling",
        plastics: "Technical Plastics",
      },
      quoteSimilar: "Quote similar part",
      machinesTitle: "Machine park, furnaces & metrology",
      machinesLead: "Milling, turning, heat treatment, and Mitutoyo quality control on one campus in Satu Mare.",
    },
    process: {
      kicker: "How we work",
      title: "Four clear steps from drawing to inspected part",
      steps: [
        {
          num: "01",
          title: "Send drawing or sample",
          body: "Share your technical file (STEP, DXF, DWG, PDF) or sample component along with material and quantity.",
        },
        {
          num: "02",
          title: "Engineering quote in 24h",
          body: "An engineer reviews tolerances, stock, and heat treatment and sends a transparent price and honest lead time.",
        },
        {
          num: "03",
          title: "CNC machining, hardening & QA",
          body: "We execute turning/milling, in-house heat treatment, and verify critical dimensions with Mitutoyo metrology.",
        },
        {
          num: "04",
          title: "Protected packing & on-time dispatch",
          body: "Parts are protected, batch-labeled, and dispatched on schedule — including planned Saturday shipments.",
        },
      ],
    },
    rfq: {
      kicker: "Request for Quotation",
      title: "Send your part specs — engineering replies within 24 hours",
      lead: "Fill in the key specs below to open a pre-filled email (where you can attach your STEP/DXF/PDF drawing) or copy the formatted summary.",
      operationLabel: "Machining process",
      operations: [
        { id: "strunjire", label: "CNC Turning / Lathe" },
        { id: "frezare", label: "CNC Milling (3–5 axis)" },
        { id: "angrenaje", label: "Gears / Pinions" },
        { id: "mixt", label: "Combined + Heat Treatment" },
      ],
      materialLabel: "Material",
      materials: ["Steel (C45 / 42CrMo4 / 16MnCr5)", "Stainless (304 / 316L)", "Aluminium (6082 / 7075)", "Brass / Bronze / Copper", "Technical Plastic (POM / PTFE / PA6)", "Other / TBD"],
      heatLabel: "Heat treatment",
      heats: ["None", "Quenching & tempering", "Case-hardening (58–62 HRC)", "Stress relief"],
      qtyLabel: "Estimated quantity",
      qtyPlaceholder: "e.g. 1 prototype / 50 pcs / 5,000 pcs",
      companyLabel: "Company / VAT ID (optional)",
      companyPlaceholder: "e.g. Industrial GmbH",
      nameLabel: "Contact person *",
      namePlaceholder: "Full name",
      emailLabel: "Email *",
      emailPlaceholder: "name@company.com",
      phoneLabel: "Phone",
      phonePlaceholder: "+40 / +49 ...",
      notesLabel: "Tolerances, dimensions & notes",
      notesPlaceholder: "Include approximate dimensions, critical tolerances (e.g. H7, ±0.01 mm), target date, and whether you have STEP/DXF/PDF drawings...",
      sendEmail: "Open pre-filled email",
      copyBtn: "Copy quote summary",
      copied: "Summary copied to clipboard!",
      hint: "Attach your CAD drawing (STEP, DXF, PDF) directly in the email draft that opens.",
      validationErr: "Please enter your name and a valid email address.",
      openedMsg: "Your email client opened with all details pre-filled. Attach your CAD drawing if available.",
    },
    contact: {
      kicker: "Contact & Plant Location",
      title: "Talk directly to our workshop in Satu Mare",
      addressLabel: "Factory address",
      cuiLabel: "Tax / VAT ID",
      emailLabel: "Engineering & RFQ email",
      hoursLabel: "Production hours",
      hoursWeek: "Monday – Friday: 07:00 – 19:00 (2 shifts)",
      hoursSat: "Saturday: 08:00 – 14:00 (maintenance & scheduled dispatch)",
      mapCta: "Open map (OpenStreetMap)",
      logistics: "Full 40-ton truck logistics access in Parc Industrial Sud, Satu Mare.",
    },
    faq: {
      kicker: "Frequently Asked Questions",
      title: "Straightforward answers for engineers & buyers",
      items: [
        {
          q: "What tolerances and surface finishes can you hold?",
          a: "Standard machining ±0.01 mm and ultra-precision down to ±0.005 mm on specified features, with Ra 0.4 – 0.8 µm finish verified on calibrated Mitutoyo instruments.",
        },
        {
          q: "Do you machine single prototypes or only large batches?",
          a: "Both — urgent single prototypes and repair parts (48–72 h turnaround) as well as small, medium, and high-volume series up to 100,000+ units.",
        },
        {
          q: "Is heat treatment done in-house or outsourced?",
          a: "100% in-house in our PID-controlled chamber furnaces up to 1,200 °C — quenching, tempering, case-hardening, and stress relief with Rockwell/Brinell testing.",
        },
        {
          q: "Which CAD formats do you accept?",
          a: "STEP / STP, IGES, DXF, DWG, PDF, or even a physical sample part that we can measure and reproduce.",
        },
      ],
    },
    footer: {
      tagline: "Precision CNC Machining • Automatic Lathes • In-House Heat Treatment • Satu Mare, EU",
      rights: "© 2026 Metal Prod Service S.R.L. All rights reserved.",
      iso: "ISO 9001:2015 Quality System • VAT RO18205726",
    },
  },
} as const;
