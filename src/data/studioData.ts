export type DisciplineCategory = 'all' | 'brand' | 'digital' | 'spatial' | 'publication';

export interface ProjectCommission {
  id: string;
  number: string;
  commissionCode: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<DisciplineCategory, 'all'>[];
  year: string;
  location: string;
  badgeLocation: string;
  client: string;
  deliverables: string;
  summary: string;
  image?: string;
  imageAlt: string;
  grayscaleContrast?: boolean;
  ctaLabel: string;
  monograph: {
    subtitle: string;
    narrative: string[];
    metrics: { label: string; value: string }[];
    specifications: { label: string; value: string }[];
    credits: string[];
  };
}

export interface PracticePillar {
  index: string;
  category: string;
  ratioKey: 'identity' | 'digital' | 'spatial' | 'acoustic';
  title: string;
  description: string;
  capabilities: string[];
  selectedOutcome: string;
}

export interface PatronEntry {
  id: string;
  wordmark: string;
  wordmarkStyle: 'serif' | 'serif-italic' | 'sans-wide' | 'sans-bold-lower' | 'sans-light-wide' | 'serif-lower' | 'serif-tight';
  subtitle: string;
  location: string;
  commissionTitle: string;
  year: string;
  discipline: string;
  briefNote: string;
}

export interface RecognitionHonor {
  award: string;
  body: string;
  year: string;
  work: string;
}

export const STUDIO_DIRECTOR = {
  name: 'Laurent Vermeer',
  role: 'Founding Partner & Principal Director',
  location: 'Paris / New York',
  portrait: '/src/assets/images/studio_director_portrait_1795847796420.jpg',
  portraitAlt: 'Editorial portrait of Laurent Vermeer, Founding Partner, in the sunlit Paris architectural studio',
  tenure: 'Est. 2017 — Eight Years Independent Practice',
  note: 'Leads all partner-level architectural, typographic, and spatial commissions across the Paris Marais and New York Tribeca bureaus.',
};

export const FEATURED_PROJECTS: ProjectCommission[] = [
  {
    id: 'case-study-aura',
    number: '01',
    commissionCode: 'Commission 084',
    title: 'AURA SPATIAL ACOUSTICS',
    categoryLabel: 'Brand & Spatial Architecture',
    categories: ['brand', 'spatial'],
    year: '2024',
    location: 'Berlin, Germany',
    badgeLocation: 'Berlin Sound Pavilion',
    client: 'Aura Acoustic Systems GmbH',
    deliverables: 'Identity, Sound Pavilions, Type System',
    summary:
      'Complete sensory identity, architectural listening sanctuaries, and algorithmic sound-absorbent geometries engineered for the leading European spatial computing laboratory.',
    image: '/src/assets/images/aura_spatial_acoustics_1795847794906.jpg',
    imageAlt:
      'Monochrome architectural brutalist concrete chamber with sculpted sound-dampening geometric acoustic reliefs and diagonal light shafts',
    grayscaleContrast: true,
    ctaLabel: 'Inspect Monograph',
    monograph: {
      subtitle: 'Acoustic brutalism calibrated to sub-millisecond reverberation thresholds.',
      narrative: [
        'Commissioned ahead of Aura Acoustic Systems’ permanent Berlin laboratory opening, Vertebrae Studio established an integrated spatial and typographic grammar rooted in wave-interference mathematics.',
        'Working directly alongside structural acousticians, we translated absorption coefficients into cast board-formed concrete reliefs. Every corridor, listening chamber, and digital telemetry surface shares the same custom geometric grotesk typeface and strict 12-column spatial proportion.',
      ],
      metrics: [
        { label: 'Listening Pavilion Area', value: '1,840 m²' },
        { label: 'Chamber Reverberation RT60', value: '0.18 sec' },
        { label: 'Custom Glyph Set', value: '420 glyphs' },
      ],
      specifications: [
        { label: 'Primary Material', value: 'Cast Mineral Concrete & Anodized Aluminum' },
        { label: 'Typographic System', value: 'Aura Grotesk Custom (4 Weights)' },
        { label: 'Exhibition Cycle', value: 'Permanent Installation · Opening Autumn 2024' },
        { label: 'Recognition', value: 'D&AD Black Pencil — Spatial Design' },
      ],
      credits: [
        'Creative Direction: Laurent Vermeer',
        'Spatial Architecture: Vertebrae Paris Bureau',
        'Acoustic Engineering Partner: Klangbau Berlin',
      ],
    },
  },
  {
    id: 'case-study-chrono',
    number: '02',
    commissionCode: '082',
    title: 'CHRONO OBSCURA',
    categoryLabel: 'Digital Experience & Art Direction',
    categories: ['digital'],
    year: '2024',
    location: 'Geneva — NYC',
    badgeLocation: 'WebGL 3.0 · Physical Monograph',
    client: 'Manufacture Horlogère du Jura',
    deliverables: 'Interactive 3D Monograph, Micro-Typography, Motion System',
    summary:
      'An interactive micro-horological monograph mapping physical tension, perpetual spring physics, and time relativity in web 3D.',
    image: '/src/assets/images/chrono_obscura_1795847794589.jpg',
    imageAlt:
      'Ultra macro detail of a matte carbon-fiber mechanical chronometer movement with polished titanium gear train',
    ctaLabel: 'Explore Case Study',
    monograph: {
      subtitle: 'A computational study of escapement mechanics and horological stillness.',
      narrative: [
        'Chrono Obscura documents an experimental tourbillon caliber engineered from forged carbon and grade-5 titanium. Rather than presenting a conventional e-commerce configurator, we designed a contemplative digital monograph driven by real-time spring-tension physics.',
        'Visitors inspect each gear train at 14× magnification with calibrated micro-typography borrowed from 1960s Swiss observatory chronometer certificates.',
      ],
      metrics: [
        { label: 'Caliber Components Modeled', value: '318 parts' },
        { label: 'Frame Stability', value: '60 fps WebGL' },
        { label: 'Collector Print Edition', value: '500 copies' },
      ],
      specifications: [
        { label: 'Digital Stack', value: 'Custom GLSL Shaders & Physically Based Lighting' },
        { label: 'Dial Typography', value: 'Tabular Micro-Serif & Observatory Numerals' },
        { label: 'Publication Format', value: 'Swiss-bound Japanese Cotton Paper' },
      ],
      credits: [
        'Digital Direction: Vertebrae NYC',
        '3D Engineering: Studio Creative Technologists',
        'Macro Photography: Zurich Atelier',
      ],
    },
  },
  {
    id: 'case-study-terra',
    number: '03',
    commissionCode: '079',
    title: 'KINETIC TERRA',
    categoryLabel: 'Packaging & Tactile Publication',
    categories: ['brand', 'publication'],
    year: '2023',
    location: 'Provence / Paris',
    badgeLocation: 'Climate Heritage Folio',
    client: 'Fondation Régénérative du Luberon',
    deliverables: 'Brand Identity, Linen Archival Boxes, Botanical Monograph',
    summary:
      'Complete brand identity and tactile print collateral for an ancient soil regeneration trust in Provence. Hand-bound volumes, cold-pressed vegetable ink treatments, and organic seed-paper certifications.',
    image: '/src/assets/images/kinetic_terra_1795847795398.jpg',
    imageAlt:
      'Editorial still life of unbleached handmade linen paper archival boxes, terracotta vessels, and botanical specimen cards',
    ctaLabel: 'Explore Case Study',
    monograph: {
      subtitle: 'Zero-bleach archival packaging and botanical taxonomy for living Mediterranean soils.',
      narrative: [
        'Kinetic Terra preserves heirloom dry-farming knowledge across 14 agricultural estates in southern France. Vertebrae developed an identity system devoid of synthetic coatings or bleached substrates.',
        'Each annual soil report is housed in an unbleached flax-linen clam-shell box blind-debossed with cadastral grid coordinates, accompanied by terracotta specimen vessels and letterpress herbarium cards.',
      ],
      metrics: [
        { label: 'Estates Catalogued', value: '14 domains' },
        { label: 'Substrate Composition', value: '100% Flax & Hemp' },
        { label: 'Monograph Pages', value: '288 pp.' },
      ],
      specifications: [
        { label: 'Printing Method', value: 'Cold-Pressed Soy & Earth Pigment Offset' },
        { label: 'Binding', value: 'Exposed Smyth-Sewn Linen Spine' },
        { label: 'Recognition', value: 'Tokyo TDC Annual Grand Prize' },
      ],
      credits: [
        'Editorial & Packaging Direction: Vertebrae Paris',
        'Paper Mill: Moulin du Verger, Angoulême',
        'Botanical Indexing: Dr. Claire Deneuve-Roux',
      ],
    },
  },
  {
    id: 'case-study-neue-material',
    number: '04',
    commissionCode: '075',
    title: 'NEUE MATERIAL ARCHIVE',
    categoryLabel: 'Exhibition Design & Digital Archive',
    categories: ['spatial', 'publication', 'digital'],
    year: '2023',
    location: 'Basel — Tokyo',
    badgeLocation: 'Kunsthalle Basel · Archive',
    client: 'Kunsthalle Basel & Mori Curatorial Trust',
    deliverables: 'Exhibition Scenography, Archival Database, Printed Catalog',
    summary:
      'Curatorial scenography and archival registry database documenting 1,200 post-industrial building materials. Realized for Kunsthalle Basel with parallel web monograph and printed catalog.',
    image: '/src/assets/images/neue_material_archive_1795847795731.jpg',
    imageAlt:
      'Minimalist museum exhibition gallery with brushed aluminum vitrines, resin material samples, and tubular steel bench',
    ctaLabel: 'Explore Case Study',
    monograph: {
      subtitle: 'Cataloguing a century of structural matter across physical vitrines and open digital registry.',
      narrative: [
        'Spanning four gallery halls in Basel before touring to Tokyo, Neue Material Archive examines how post-industrial alloys, cast resins, and mineral composites shaped modernist architecture.',
        'We engineered modular brushed-aluminum vitrines paired with an instant-search web registry allowing architects and students to inspect thermal, acoustic, and structural provenance data for every exhibited specimen.',
      ],
      metrics: [
        { label: 'Catalogued Specimens', value: '1,200 materials' },
        { label: 'Touring Attendance', value: '84,000 visitors' },
        { label: 'Exhibition Footprint', value: '920 m²' },
      ],
      specifications: [
        { label: 'Vitrines & Hardware', value: 'Raw Mill-Finish 6061 Aluminum & Low-Iron Glass' },
        { label: 'Digital Registry', value: 'Faceted Material Provenance Index' },
        { label: 'Print Companion', value: '480-Page Softcover Technical Compendium' },
      ],
      credits: [
        'Exhibition Scenography: Vertebrae Studio',
        'Curatorial Lead: Kunsthalle Basel',
        'Archive Engineering: Vertebrae Digital Lab',
      ],
    },
  },
  {
    id: 'case-study-solstice',
    number: '05',
    commissionCode: '071',
    title: 'SOLSTICE AUDIO',
    categoryLabel: 'Product Identity & Motion',
    categories: ['brand', 'digital'],
    year: '2023',
    location: 'Copenhagen',
    badgeLocation: 'Hardware ID · Sonic Launch',
    client: 'Solstice Acoustics ApS',
    deliverables: 'Industrial Symbology, Packaging, Generative Launch Identity',
    summary:
      'Acoustic hardware packaging, tactile interface symbology, and generative soundscape launch identity for Scandinavian audiophile masterworks.',
    image: '/src/assets/images/solstice_audio_1795847796522.jpg',
    imageAlt:
      'Machined solid anodized aluminum headphone amplifier with micro-knurled rotary knob and vermilion LED indicator on basalt stone',
    ctaLabel: 'Explore Case Study',
    monograph: {
      subtitle: 'Tactile restraint and precision symbology for Class-A reference amplification.',
      narrative: [
        'Solstice Audio produces reference-grade headphone amplifiers milled from solid blocks of bead-blasted aluminum in Denmark. Vertebrae defined the physical chassis typography, micro-engraved dial markings, and a single vermilion optical status point.',
        'Accompanying the hardware release, we directed a quiet digital launch platform where visitors audition frequency-response curves through real-time harmonic synthesis.',
      ],
      metrics: [
        { label: 'Chassis Tolerance', value: '±0.02 mm CNC' },
        { label: 'Initial Batch Sell-Through', value: '72 hours' },
        { label: 'Design Honors', value: 'Cannes Lions Design' },
      ],
      specifications: [
        { label: 'Chassis Finish', value: 'Bead-Blasted Dark Anodized Aluminum' },
        { label: 'Panel Symbology', value: 'Laser-Etched Geometric Micro-Icons' },
        { label: 'Unboxing Architecture', value: 'Molded Recycled Basalt Pulp Insert' },
      ],
      credits: [
        'Brand & Hardware Graphics: Vertebrae Studio',
        'Industrial Design Collaboration: Copenhagen Acoustic Lab',
        'Soundscape Composition: Nord Sound Atelier',
      ],
    },
  },
];

export const ARCHIVE_COMMISSIONS: ProjectCommission[] = [
  ...FEATURED_PROJECTS,
  {
    id: 'archive-palais-lumiere',
    number: '06',
    commissionCode: '068',
    title: 'PALAIS DE LA LUMIÈRE',
    categoryLabel: 'Wayfinding & Exhibition Identity',
    categories: ['spatial', 'brand'],
    year: '2022',
    location: 'Lyon, France',
    badgeLocation: 'Civic Cultural Institution',
    client: 'Ville de Lyon — Culture',
    deliverables: 'Architectural Wayfinding, Poster Series, Digital Ticketing',
    summary:
      'Permanent stone-engraved and brass architectural wayfinding system spanning three neoclassical wings of Lyon’s civic light museum.',
    imageAlt: 'Architectural stone wayfinding typography',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Civic clarity across 19th-century limestone galleries.',
      narrative: [
        'Commissioned to unify three historic buildings under one intuitive visitor flow without intruding upon listed limestone walls.',
        'We introduced freestanding patinated brass totems and custom directional numerals legible from 18 meters under dim gallery illumination.',
      ],
      metrics: [
        { label: 'Gallery Wings Unified', value: '3 buildings' },
        { label: 'Signage Fixtures', value: '142 units' },
        { label: 'Year Completed', value: '2022' },
      ],
      specifications: [
        { label: 'Materiality', value: 'Oil-Rubbed Brass & Honed Limestone' },
        { label: 'Typeface', value: 'Lumière Serif & Grotesk' },
      ],
      credits: ['Spatial Wayfinding: Vertebrae Paris', 'Fabrication: Ateliers Saint-Jacques'],
    },
  },
  {
    id: 'archive-nordic-monolith',
    number: '07',
    commissionCode: '064',
    title: 'NORDIC MONOLITH PRESS',
    categoryLabel: 'Editorial Monograph Series',
    categories: ['publication'],
    year: '2022',
    location: 'Oslo, Norway',
    badgeLocation: '12-Volume Architectural Series',
    client: 'Nordic Monolith Editions',
    deliverables: 'Grid Architecture, Binding System, Slipcase Typography',
    summary:
      'Twelve-volume architectural monograph series documenting post-war concrete civic chapels and coastal lighthouses across Scandinavia.',
    imageAlt: 'Linen-bound architectural book series',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Twelve volumes unified by a strict proportional spine system.',
      narrative: [
        'Each volume focuses on a single Nordic concrete structure, pairing measured architectural elevations with silver-gelatin archival plates.',
        'The cloth-bound spines form a continuous horizontal datum line across a bookshelf.',
      ],
      metrics: [
        { label: 'Series Volumes', value: '12 books' },
        { label: 'Archival Plates', value: '640 duotones' },
        { label: 'Print Run', value: '2,500 sets' },
      ],
      specifications: [
        { label: 'Paper Stock', value: 'Munken Polar Rough 120gsm' },
        { label: 'Print Process', value: 'Stochastic Duotone Offset' },
      ],
      credits: ['Editorial Design: Vertebrae Studio', 'Printing: Narayana Press, Denmark'],
    },
  },
  {
    id: 'archive-atelier-basalt',
    number: '08',
    commissionCode: '059',
    title: 'ATELIER BASALT',
    categoryLabel: 'Digital Flagship & Brand System',
    categories: ['brand', 'digital'],
    year: '2021',
    location: 'Reykjavík — Paris',
    badgeLocation: 'Geological Material Lab',
    client: 'Basalt Minerals HF',
    deliverables: 'Identity, Specimen Catalogue, Interactive Web Platform',
    summary:
      'Visual identity and geological sample library for an Icelandic studio casting volcanic basalt fibers into structural furniture.',
    imageAlt: 'Volcanic basalt structural furniture and catalog',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Volcanic mineral fiber transformed into quiet domestic architecture.',
      narrative: [
        'We translated the fractured geometry of columnar basalt into an austere typographic grid and a high-speed digital material specification tool for architects.',
      ],
      metrics: [
        { label: 'Architect Specifiers', value: '3,400+' },
        { label: 'Material Finish Variants', value: '18 grades' },
        { label: 'Completion', value: '2021' },
      ],
      specifications: [
        { label: 'Digital Experience', value: 'Realtime Specifier & Sample Dispatch' },
        { label: 'Packaging', value: 'Charcoal Fluted Mineral Board' },
      ],
      credits: ['Identity & Web: Vertebrae Studio'],
    },
  },
  {
    id: 'archive-fondazione-vetro',
    number: '09',
    commissionCode: '052',
    title: 'FONDAZIONE VETRO',
    categoryLabel: 'Exhibition & Publication',
    categories: ['spatial', 'publication'],
    year: '2020',
    location: 'Venice, Italy',
    badgeLocation: 'Biennale Collateral Showcase',
    client: 'Fondazione Vetro Murano',
    deliverables: 'Pavilion Scenography, Catalogue Raisonné, Lighting Direction',
    summary:
      'Refractive glass pavilion scenography and bilingual catalogue raisonné presented during the Venice Architecture Biennale.',
    imageAlt: 'Venice architectural glass exhibition',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Light refraction and structural transparency inside an ancient Venetian warehouse.',
      narrative: [
        'Designed to house 40 hand-blown architectural glass columns inside a darkened Magazzini del Sale space, illuminated exclusively by narrow-beam floor optics.',
      ],
      metrics: [
        { label: 'Exhibited Columns', value: '40 works' },
        { label: 'Catalogue Pages', value: '360 pp.' },
        { label: 'Biennale Season', value: '2020' },
      ],
      specifications: [
        { label: 'Lighting', value: '2700K Narrow-Beam Optical Spotlights' },
        { label: 'Catalogue Binding', value: 'Translucent Vellum Dust Jacket' },
      ],
      credits: ['Scenography & Print: Vertebrae Paris'],
    },
  },
  {
    id: 'archive-kinema-archive',
    number: '10',
    commissionCode: '046',
    title: 'KINÉMA FILM ARCHIVE',
    categoryLabel: 'Digital Archive & Screening Identity',
    categories: ['digital', 'brand'],
    year: '2019',
    location: 'Paris, France',
    badgeLocation: '35mm Restoration Registry',
    client: 'Cinémathèque Indépendante',
    deliverables: 'Streaming Index, Screening Posters, Title Card System',
    summary:
      'Digital restoration registry and seasonal silkscreen poster system for an independent 35mm European cinema archive in Paris.',
    imageAlt: '35mm film archive poster system',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Preserving experimental post-war cinema through Swiss typographic rigor.',
      narrative: [
        'Created a frame-accurate digital catalogue for film scholars paired with monthly two-color silkscreen street posters across Paris.',
      ],
      metrics: [
        { label: 'Restored Reels Indexed', value: '1,950 films' },
        { label: 'Seasonal Silkscreens', value: '36 editions' },
        { label: 'Year', value: '2019' },
      ],
      specifications: [
        { label: 'Archive Interface', value: 'Keyboard-Driven Frame Scrubbing' },
        { label: 'Print Spec', value: '70×100 cm Two-Color Serigraph' },
      ],
      credits: ['Direction: Vertebrae Paris'],
    },
  },
  {
    id: 'archive-silence-house',
    number: '11',
    commissionCode: '034',
    title: 'KYOTO SILENCE HOUSE',
    categoryLabel: 'Spatial Monograph & Identity',
    categories: ['spatial', 'publication'],
    year: '2018',
    location: 'Kyoto, Japan',
    badgeLocation: 'Architectural Retreat',
    client: 'Kuroda Architectural Trust',
    deliverables: 'Guest Monograph, Cedar Signage, Digital Reservation Dossier',
    summary:
      'Tactile guest welcome monograph, charred cedar room markers, and quiet web dossier for a six-suite architectural sanctuary in Kyoto.',
    imageAlt: 'Kyoto cedar and plaster architectural retreat',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'Quiet paper craft meeting charred sugi timber and earthen plaster.',
      narrative: [
        'Every element in the sanctuary avoids visual clamor—using blind-stamped washi paper and subtle room numbers incised into aged cedar.',
      ],
      metrics: [
        { label: 'Sanctuary Suites', value: '6 residences' },
        { label: 'Paper Craft', value: 'Hand-dyed Kurotani Washi' },
        { label: 'Year', value: '2018' },
      ],
      specifications: [
        { label: 'Signage', value: 'Yakisugi Charred Cedar & Ink' },
        { label: 'Digital', value: 'Private Invitation Portal' },
      ],
      credits: ['Design Direction: Vertebrae Studio'],
    },
  },
  {
    id: 'archive-monolith-type',
    number: '12',
    commissionCode: '012',
    title: 'VERTEBRAE GROTESK SPECIMEN',
    categoryLabel: 'Foundational Typeface & Monograph',
    categories: ['brand', 'publication'],
    year: '2017',
    location: 'Paris / Zurich',
    badgeLocation: 'Inaugural Studio Release',
    client: 'Vertebrae Internal Research',
    deliverables: 'Typeface Engineering, Printed Specimen Broadsheet',
    summary:
      'Inaugural neo-grotesque typeface study and 32-page newsprint specimen broadsheet marking the founding of Vertebrae Studio.',
    imageAlt: 'Typographic specimen broadsheet',
    ctaLabel: 'Inspect Index Sheet',
    monograph: {
      subtitle: 'The inaugural geometric bone-structure beneath our studio’s visual language.',
      narrative: [
        'Developed during the studio’s founding winter in 2017 to bridge Swiss architectural signage with high-DPI screen legibility.',
      ],
      metrics: [
        { label: 'Weights Engineered', value: '6 weights' },
        { label: 'Broadsheet Edition', value: '1,000 copies' },
        { label: 'Founding Year', value: '2017' },
      ],
      specifications: [
        { label: 'Format', value: 'OpenType Variable & Static' },
        { label: 'Specimen Print', value: 'Coldset Newsprint 55gsm' },
      ],
      credits: ['Type Design: Laurent Vermeer & Zurich Collaborators'],
    },
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    index: '01',
    category: 'Brand Architecture & Type Systems',
    ratioKey: 'identity',
    title: 'Identity, Naming & Linguistic Geometry',
    description:
      'Constructing uncompromising foundational brand languages. Custom typeface commissioning, semantic nomenclature, brand guidelines engineered as physical bound volumes, and cultural positioning frameworks.',
    capabilities: ['Type Design', 'Positioning', 'Design Systems', 'Voice & Tone'],
    selectedOutcome: 'Commissioned across 34 cultural institutions & luxury ateliers since 2017.',
  },
  {
    index: '02',
    category: 'Digital Direction & Systems',
    ratioKey: 'digital',
    title: 'Digital Architecture, WebGL & Motion',
    description:
      'Developing bespoke computational flagships, fluid 3D interactions, editorial publication archives, and high-performance digital infrastructure for desktop and spatial hardware.',
    capabilities: ['Interactive 3D', 'Creative Engineering', 'Motion Choreography', 'Digital Archives'],
    selectedOutcome: 'Sub-16ms frame budgets paired with Swiss editorial typographic precision.',
  },
  {
    index: '03',
    category: 'Spatial Scenography',
    ratioKey: 'spatial',
    title: 'Physical Space, Exhibitions & Tactile Print',
    description:
      'Translating conceptual brand tenets into permanent retail architecture, museum pavilions, tactile object packaging, unblemished cotton rag monographs, and physical wayfinding systems.',
    capabilities: ['Exhibition Design', 'Packaging Innovation', 'Monographs', 'Spatial Wayfinding'],
    selectedOutcome: 'Over 6,200 m² of permanent exhibition and retail architecture realized globally.',
  },
  {
    index: '04',
    category: 'Acoustic & Art Direction',
    ratioKey: 'acoustic',
    title: 'Creative Direction, Sonic Brands & Cinematics',
    description:
      'Commissioning sound signatures, casting atmospheric photographic campaigns, directing architectural documentaries, and curating multi-sensory brand installations.',
    capabilities: ['Sonic Branding', 'Campaign Direction', 'Film & Audio', 'Curation'],
    selectedOutcome: 'Original harmonic signatures and 35mm architectural films for flagship launches.',
  },
];

export const PATRONS: PatronEntry[] = [
  {
    id: 'moma',
    wordmark: 'MoMA',
    wordmarkStyle: 'serif',
    subtitle: 'Design Store',
    location: 'New York',
    commissionTitle: 'Architectural Object Packaging & Seasonal Monograph',
    year: '2024',
    discipline: 'Packaging & Editorial Systems',
    briefNote: 'Designed modular rigid-board archival packaging and seasonal exhibition catalog typography for the Midtown flagship.',
  },
  {
    id: 'bo',
    wordmark: 'BANG & OLUFSEN',
    wordmarkStyle: 'sans-wide',
    subtitle: 'Struer, Denmark',
    location: 'Struer / Paris',
    commissionTitle: 'Bespoke Acoustic Edition Launch & Spatial Listening Room',
    year: '2023',
    discipline: 'Spatial Scenography & Digital Direction',
    briefNote: 'Directed the Paris listening room installation and an interactive WebGL acoustic dispersion showcase.',
  },
  {
    id: 'vitra',
    wordmark: 'vitra.',
    wordmarkStyle: 'sans-bold-lower',
    subtitle: 'Weil am Rhein',
    location: 'Basel / Weil am Rhein',
    commissionTitle: 'Campus Archival Index & Material Ledger',
    year: '2023',
    discipline: 'Digital Archive & Print Compendium',
    briefNote: 'Catalogued post-industrial furniture prototypes into a dual print-and-digital curatorial registry.',
  },
  {
    id: 'polestar',
    wordmark: 'POLESTAR',
    wordmarkStyle: 'sans-light-wide',
    subtitle: 'Electric Performance',
    location: 'Gothenburg',
    commissionTitle: 'Architectural Space Materiality & Typographic Wayfinding',
    year: '2022',
    discipline: 'Retail Scenography & Motion',
    briefNote: 'Developed minimalist limestone-and-LED gallery wayfinding and cockpit micro-typographic guidelines.',
  },
  {
    id: 'phaidon',
    wordmark: 'Phaidon Press',
    wordmarkStyle: 'serif-italic',
    subtitle: 'Monograph Division',
    location: 'London / New York',
    commissionTitle: '20th-Century Concrete Civic Architecture Anthology',
    year: '2022',
    discipline: 'Editorial Architecture & Binding',
    briefNote: 'Engineered the grid system, cloth binding, and duotone plate reproduction for a 512-page hardcover survey.',
  },
  {
    id: 'rimowa',
    wordmark: 'RIMOWA',
    wordmarkStyle: 'sans-wide',
    subtitle: 'Cologne',
    location: 'Cologne / Paris',
    commissionTitle: 'Anodized Aluminum Heritage Exhibition',
    year: '2021',
    discipline: 'Exhibition Design & Documentary Film',
    briefNote: 'Curated a touring vitrine retrospective highlighting grooved aluminum craft across seven international capitals.',
  },
  {
    id: 'aesop',
    wordmark: 'Aēsop.',
    wordmarkStyle: 'serif-lower',
    subtitle: 'Retail Scenography',
    location: 'Paris Marais',
    commissionTitle: 'Rue Vieille-du-Temple Tactile Print & Store Monograph',
    year: '2021',
    discipline: 'Tactile Print & Store Narrative',
    briefNote: 'Produced limited cotton-rag architectural booklets documenting salvaged limestone and brass store joinery.',
  },
  {
    id: 'ad',
    wordmark: 'AD',
    wordmarkStyle: 'serif-tight',
    subtitle: 'Architectural Digest',
    location: 'Paris / Milan',
    commissionTitle: 'Collector’s Print Supplement & Digital Exhibition Index',
    year: '2020',
    discipline: 'Art Direction & Typography',
    briefNote: 'Art-directed the annual European Design Collector’s supplement with custom headline serif cuts.',
  },
];

export const HONORS_LIST: RecognitionHonor[] = [
  {
    award: 'D&AD Black Pencil × 2',
    body: 'London Design & Art Direction',
    year: '2024 / 2022',
    work: 'Aura Spatial Acoustics · Neue Material Archive',
  },
  {
    award: 'Tokyo TDC Annual Grand Prize',
    body: 'Tokyo Type Directors Club',
    year: '2023',
    work: 'Kinetic Terra Botanical Monograph',
  },
  {
    award: 'Cannes Lions Design Grand Prix',
    body: 'Cannes International Festival',
    year: '2023',
    work: 'Solstice Audio Hardware & Sonic Launch',
  },
  {
    award: 'Webby Award: Best Visual Design',
    body: 'International Academy of Digital Arts',
    year: '2024',
    work: 'Chrono Obscura Interactive Monograph',
  },
  {
    award: 'Swiss Design Award Nominee',
    body: 'Federal Office of Culture, Bern',
    year: '2023',
    work: 'Neue Material Archive Registry',
  },
];

export const LEGAL_DOCUMENTS: Record<'colophon' | 'privacy-policy' | 'terms', { title: string; subtitle: string; sections: { heading: string; body: string }[] }> = {
  colophon: {
    title: 'Colophon',
    subtitle: 'Typographic, Architectural & Production Notes — Folio Edition 2025',
    sections: [
      {
        heading: 'Typography & Grid',
        body: 'Headlines and editorial prose are set in Playfair Display alongside DM Sans and JetBrains Mono for tabular archival index figures. The layout adheres to a 12-column asymmetrical Swiss grid calibrated for desktop and tablet viewports.',
      },
      {
        heading: 'Color Architecture',
        body: 'Surfaces derive from warm limestone paper (#FAF9F6 and #F4F3F0), structural charcoal (#1A1C1A), and a disciplined 10% vermilion focal accent (#B81307) reserved exclusively for critical directives and active indicators.',
      },
      {
        heading: 'Practice Stewardship',
        body: 'Vertebrae Studio Ltd. operates independently out of Paris (14 Rue Charlot, 3e) and New York (174 Franklin St, Tribeca). All monographs and spatial case studies reflect partner-led commissions completed between 2017 and 2025.',
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'Data Minimalism & Bureau Correspondence Standards',
    sections: [
      {
        heading: 'Inquiry Dossier Confidentiality',
        body: 'Information submitted through the Commission Inquiry form or Field Dispatches subscription is used solely by Vertebrae Studio partners to evaluate potential collaborations and issue seasonal studio monographs.',
      },
      {
        heading: 'Zero Third-Party Tracking',
        body: 'This portfolio operates without behavioral advertising trackers, third-party remarketing pixels, or cross-site profiling cookies.',
      },
      {
        heading: 'Data Inquiries',
        body: 'To request modification or erasure of archived correspondence, write directly to inquiries@vertebrae-studio.com.',
      },
    ],
  },
  terms: {
    title: 'Terms of Archival Use',
    subtitle: 'Intellectual Property & Visual Specimen Rights',
    sections: [
      {
        heading: 'Copyright & Attribution',
        body: 'All photographic plates, bespoke type specimens, spatial drawings, and digital prototypes displayed herein remain the intellectual property of Vertebrae Studio Ltd. and respective commissioning patrons.',
      },
      {
        heading: 'Press & Academic Citation',
        body: 'Curatorial institutions, academic journals, and architecture press may reproduce low-resolution reference plates with explicit attribution to Vertebrae Studio and the commissioning patron.',
      },
    ],
  },
};
