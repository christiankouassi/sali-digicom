export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: 'web' | 'brand' | 'community' | 'popcard';
  categoryLabel: string;
  year: string;
  city: string;
  liveUrl?: string;
  tags: string[];
  excerpt: string;
  aboutClient: string;
  study: { title: string; body: string };
  ourIntervention: string;
  primaryImage: string;
  secondaryImage: string;
  detailImage: string;
  mobileImage?: string;
  portraitBoard: string;
  whiteLogo: string;
  gallery: Array<{ src: string; caption: string; type?: 'desktop' | 'mobile' | 'branding' | 'poster' }>;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'cap-investment',
    slug: 'cap-investment-solutions',
    title: 'CAP Investment Solutions',
    client: 'CAP Group UAE',
    category: 'web',
    categoryLabel: 'Site institutionnel',
    year: '2025 - 2026',
    city: 'Casablanca & Dubaï',
    liveUrl: 'https://capgroupuae.com/',
    tags: ['Site Institutionnel', 'FinTech & Conseil', 'Design System', 'Performance'],
    excerpt: 'Conception et développement sur mesure de la plateforme institutionnelle de CAP Investment Solutions.',
    aboutClient: 'CAP Investment Solutions est un cabinet de conseil financier et d’investissement stratégique basé aux Émirats Arabes Unis et au Maroc, accompagnant investisseurs institutionnels et entrepreneurs de premier plan.',
    study: {title: 'Rendre le conseil financier lisible', body: 'Sur la page d’accueil, la photographie situe le cabinet. Sur les pages métier, elle passe en arrière-plan pour laisser la place aux expertises. Le contraste entre le bleu nuit et le texte blanc relie les deux niveaux de lecture.'},
    ourIntervention: 'Nous avons regroupé les expertises du cabinet autour d’un parcours de lecture simple, avec une typographie claire sur des vues urbaines en bleu nuit.',
    primaryImage: '/portfolio/websites/cap-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/cap-section-desktop.jpg',
    detailImage: '/portfolio/websites/cap-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/cap-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-cap-investment.jpg',
    whiteLogo: '/portfolio/logos/cap-white.png',
    gallery: [
      { src: '/portfolio/websites/cap-hero-desktop.jpg', caption: 'Écran d’accueil immersif avec typographie statutaire', type: 'desktop' },
      { src: '/portfolio/websites/cap-section-desktop.jpg', caption: 'Présentation du cabinet', type: 'desktop' },
      { src: '/portfolio/websites/cap-detail-desktop.jpg', caption: 'Expertises financières', type: 'desktop' },
      { src: '/portfolio/websites/cap-mobile.jpg', caption: 'Adaptation mobile réactive sans compromis visuel', type: 'mobile' },
    ],
    deliverables: ['Direction Artistique', 'UI/UX Design', 'Développement Web Haute Performance', 'Responsive Mobile & Tablette']
  },
  {
    id: 'gueliz-properties',
    slug: 'gueliz-properties',
    title: 'Gueliz Properties',
    client: 'SD Gestion',
    category: 'web',
    categoryLabel: 'Site web & identité visuelle',
    year: '2025',
    city: 'Marrakech',
    liveUrl: 'https://guelizproperties.com/',
    tags: ['Conciergerie Haut Standing', 'Gestion Locative', 'Identité de Marque', 'UI/UX'],
    excerpt: 'Création de l’identité de marque et de la plateforme web de conciergerie et gestion locative de prestige à Marrakech.',
    aboutClient: 'Gueliz Properties (SD Gestion) propose des services sur mesure de conciergerie d’excellence, de design d’intérieur et de valorisation patrimoniale d’appartements et villas de luxe à Marrakech.',
    study: {title: 'Du monogramme à la visite des biens', body: 'Le tracé du monogramme GP se retrouve dans les titres du site. Pour le catalogue, nous avons donné la priorité aux photos et réservé une place fixe aux informations pratiques. Le visiteur peut ainsi comparer les logements sans perdre ses repères.'},
    ourIntervention: 'Nous avons dessiné le monogramme GP et décliné la palette ivoire et noyer sur le site. Les propriétaires peuvent découvrir les services et parcourir les biens déjà confiés à la conciergerie.',
    primaryImage: '/portfolio/websites/gueliz-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/gueliz-section-desktop.jpg',
    detailImage: '/portfolio/websites/gueliz-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/gueliz-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-gueliz-properties.jpg',
    whiteLogo: '/portfolio/logos/gueliz-white.png',
    gallery: [
      { src: '/portfolio/websites/gp-home.jpg', caption: 'Accueil de la conciergerie', type: 'desktop' },
      { src: '/portfolio/websites/gp-biens.jpg', caption: 'Sélection de biens à Marrakech et Casablanca', type: 'desktop' },
      { src: '/portfolio/branding/gueliz-charte-logos.jpg', caption: 'Système identitaire officiel et déclinaisons typographiques', type: 'branding' },
      { src: '/portfolio/websites/gueliz-section-desktop.jpg', caption: 'Présentation de la conciergerie', type: 'desktop' },
      { src: '/portfolio/websites/gueliz-mobile.jpg', caption: 'Navigation mobile optimisée pour les voyageurs et propriétaires', type: 'mobile' },
    ],
    deliverables: ['Logotype & Charte Graphique Complète', 'Plateforme Web Responsive', 'Catalogue de biens']
  },
  {
    id: 'imtiaz-taamine',
    slug: 'imtiaz-taamine',
    title: 'Imtiaz Taamine',
    client: 'Cabinet Imtiaz Taamine',
    category: 'web',
    categoryLabel: 'Site web & devis en ligne',
    year: '2025',
    city: 'Marrakech',
    liveUrl: 'https://imtiaztaamine.ma',
    tags: ['Courtage d’Assurances', 'Génération de Leads', 'Optimisation SEO', 'UX Orientée Devis'],
    excerpt: 'Digitalisation des offres de courtage en assurances et mise en place d’un tunnel d’acquisition de prospects qualifiés.',
    aboutClient: 'Imtiaz Taamine est un cabinet de courtage en assurances réputé au Maroc, apportant des solutions de couverture santé, automobile, habitation et professionnelle adaptées à chaque client.',
    study: {title: 'Du premier écran à la demande de devis', body: 'Sur mobile, le bouton de devis apparaît dès l’accueil. Le formulaire reprend le même rose pour indiquer où agir. À chaque étape, le visiteur sait comment poursuivre la conversation avec le cabinet.'},
    ourIntervention: 'Nous avons mis la demande de devis au premier plan. Les visiteurs peuvent comparer les garanties et contacter le cabinet sur WhatsApp depuis leur téléphone.',
    primaryImage: '/portfolio/websites/imtiaz-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/imtiaz-section-desktop.jpg',
    detailImage: '/portfolio/websites/imtiaz-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/imtiaz-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-imtiaz-taamine.jpg',
    whiteLogo: '/portfolio/logos/imtiaz-white.png',
    gallery: [
      { src: '/portfolio/websites/imtiaz-hero-desktop.jpg', caption: 'Portail d’accueil centré sur la clarté des garanties d’assurance', type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-section-desktop.jpg', caption: 'Demande de devis par WhatsApp', type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-detail-desktop.jpg', caption: 'Présentation des services du cabinet', type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-mobile.jpg', caption: 'Interface mobile pensée pour le contact d’urgence et WhatsApp', type: 'mobile' },
    ],
    deliverables: ['Architecture Web', 'Tunnel de Devis en Ligne', 'Référencement Naturel Google (SEO)', 'Suivi Analytique & Conversion']
  },
  {
    id: 'sali-commodities',
    slug: 'sali-commodities',
    title: 'SALI Commodities',
    client: 'SALI Commodities',
    category: 'web',
    categoryLabel: 'Site institutionnel',
    year: '',
    city: 'International',
    liveUrl: 'https://sali-commodities.com/',
    tags: ['Négoce international', 'Agroalimentaire'],
    excerpt: 'Un catalogue illustré pour relier les producteurs agricoles aux acheteurs internationaux.',
    aboutClient: 'SALI Commodities accompagne les échanges internationaux de produits agricoles.',
    study: {title: 'Un catalogue qui parle aux acheteurs', body: 'Les acheteurs peuvent commencer par une famille de produits ou par un besoin en approvisionnement. Le catalogue privilégie les photos des matières premières. La page des services détaille ensuite le rôle de SALI Commodities dans les échanges.'},
    ourIntervention: 'Nous avons organisé le site autour de trois questions que se pose un acheteur. Quels produits sont disponibles ? D’où viennent-ils ? Comment contacter l’équipe ?',
    primaryImage: '/portfolio/websites/sc-home.jpg',
    secondaryImage: '/portfolio/websites/sc-products.jpg',
    detailImage: '/portfolio/websites/sc-expertise.jpg',
    portraitBoard: '',
    whiteLogo: '',
    gallery: [
      {src: '/portfolio/websites/sc-home.jpg', caption: 'Accueil de SALI Commodities', type: 'desktop'},
      {src: '/portfolio/websites/sc-products.jpg', caption: 'Catalogue par famille de produits', type: 'desktop'},
      {src: '/portfolio/websites/sc-expertise.jpg', caption: 'Services de négoce international', type: 'desktop'}
    ],
    deliverables: ['Direction artistique', 'Développement web', 'Catalogue de produits']
  },
  {
    id: 'axeon-media',
    slug: 'axeon-media',
    title: 'Axeon Media',
    client: 'Axeon',
    category: 'community',
    categoryLabel: 'Community management',
    year: '2025 - 2026',
    city: 'Casablanca',
    tags: ['Social Media', 'Campagnes Sponsorisées', 'Direction Artistique', 'Reels & Carrousels'],
    excerpt: 'Des affiches qui donnent à voir les futurs espaces de vie à partir de rendus architecturaux.',
    aboutClient: 'Axeon Media crée des images de synthèse pour présenter des projets immobiliers avant leur construction.',
    study: {title: 'Montrer un lieu avant sa construction', body: 'Nous avons alterné les vues d’ensemble et les détails d’intérieur pour faire comprendre les volumes. Le logo et les légendes gardent la même place, même lorsque la lumière et le point de vue changent.'},
    ourIntervention: 'Nous avons construit une série d’affiches à partir des rendus 3D du studio. Chaque publication montre un aspect du futur bâtiment, de l’ambiance intérieure à son intégration dans le quartier.',
    primaryImage: '/portfolio/axeon/axeon-campagne-01.jpg',
    secondaryImage: '/portfolio/axeon/axeon-post-01.jpg',
    detailImage: '/portfolio/axeon/axeon-post-02.jpg',
    portraitBoard: '/portfolio/boards/board-axeon-media.jpg',
    whiteLogo: '/portfolio/logos/axeon-white.png',
    gallery: [
      { src: '/portfolio/axeon/axeon-campagne-01.jpg', caption: 'L’expérience du studio en chiffres', type: 'poster' },
      { src: '/portfolio/axeon/axeon-post-01.jpg', caption: 'Perspective extérieure en journée', type: 'poster' },
      { src: '/portfolio/axeon/axeon-post-02.jpg', caption: 'Résidence au coucher du soleil', type: 'poster' },
      { src: '/portfolio/axeon/axeon-alma-resort.jpg', caption: 'Direction visuelle Alma Resort — mise en valeur d’espaces exclusifs', type: 'poster' },
      { src: '/portfolio/axeon/axeon-carousel-01.jpg', caption: 'Lumière et volumes intérieurs', type: 'poster' },
    ],
    deliverables: ['Stratégie de Contenu Éditoriale', 'Création Visuelle (Photos, Carrousels, Stories)', 'Publicité Ciblée Meta Ads', 'Rapports Mensuels d’Engagement']
  },
  {
    id: 'cap-assur',
    slug: 'cap-assur',
    title: 'CAP’ASSUR',
    client: "CAP'ASSUR — Agent Général AXA Assurance Maroc",
    category: 'community',
    categoryLabel: 'Identité & community management',
    year: '2025',
    city: 'Casablanca',
    tags: ['Logotype de Marque', 'Charte Graphique Officielle', 'Bannières Réseaux', 'Papeterie'],
    excerpt: 'Une identité visuelle et des publications pour expliquer l’assurance au quotidien.',
    aboutClient: 'CAP’ASSUR représente l’excellence du conseil et de la proximité en assurance, sous mandat d’agent général AXA Assurance Maroc.',
    study: {title: 'Expliquer la franchise par une situation concrète', body: 'La première illustration montre une automobiliste au moment de régler la facture. Les exemples du carrousel partent de cette situation pour expliquer ce qui reste à sa charge. La dernière diapositive lui propose d’en parler avec le cabinet.'},
    ourIntervention: 'Nous avons décliné l’identité du cabinet dans un carrousel sur la franchise automobile. Une scène de la vie quotidienne introduit le sujet, puis trois exemples chiffrés expliquent le calcul.',
    primaryImage: '/portfolio/branding/capassur-banner-showcase.jpg',
    secondaryImage: '/portfolio/branding/capassur-charte-cover.jpg',
    detailImage: '/portfolio/branding/capassur-charte-logos.jpg',
    portraitBoard: '/portfolio/boards/board-cap-assur.jpg',
    whiteLogo: '/portfolio/logos/capassur-white.png',
    gallery: [
      {src:'/portfolio/franchise/1.png',caption:'La franchise, c’est quoi ?',type:'poster'},
      {src:'/portfolio/franchise/6.png',caption:'Dernière diapositive du carrousel',type:'poster'},
      { src: '/portfolio/branding/capassur-banner-showcase.jpg', caption: 'Bannières corporate LinkedIn et Facebook déployées pour la marque', type: 'branding' },
      { src: '/portfolio/branding/capassur-charte-logos.jpg', caption: 'Système des déclinaisons du logo, zone de sécurité et règles de contraste', type: 'branding' },
      { src: '/portfolio/branding/capassur-charte-palette.jpg', caption: 'Nuancier officiel Pantone, CMJN, RVB et hiérarchie typographique', type: 'branding' },
    ],
    deliverables: ['Logotype & Emblème Vectoriel', 'Brand Book & Guide des Normes', 'Bannières Réseaux Sociaux', 'Carrousel pédagogique']
  },
  {
    id: 'popcard', slug: 'popcard', title: 'Pop Card', client: 'CAP’ASSUR et SALI',
    category: 'popcard', categoryLabel: 'Carte de visite digitale', city: 'Maroc', year: '',
    tags: ['Identité visuelle', 'Interface mobile', 'Fiche contact'],
    excerpt: 'Trois cartes de visite digitales adaptées aux couleurs de chaque entreprise.',
    aboutClient: 'CAP’ASSUR, SALI DigiCom et SALI Commodities partagent leurs coordonnées en rendez-vous.',
    study: {title: 'Une même carte, trois usages', body: 'Pour CAP’ASSUR, les boutons d’appel et de messagerie arrivent en premier. Les cartes SALI mettent en avant l’enregistrement du contact. La version anglaise de SALI Commodities conserve les mêmes repères pour les rendez-vous internationaux.'},
    ourIntervention: 'Après un rendez-vous, le contact doit pouvoir retrouver le bon interlocuteur. Nous avons décliné un même format de carte pour trois marques, en français et en anglais.',
    primaryImage: '/portfolio/popcard/capassur.png', secondaryImage: '/portfolio/popcard/digicom.png',
    detailImage: '/portfolio/popcard/commodities.png', portraitBoard: '', whiteLogo: '',
    gallery: [
      {src:'/portfolio/popcard/capassur.png',caption:'CAP’ASSUR · Nora Belkhayat',type:'poster'},
      {src:'/portfolio/popcard/digicom.png',caption:'SALI DigiCom · Christian Kouassi',type:'poster'},
      {src:'/portfolio/popcard/commodities.png',caption:'SALI Commodities · Hicham Dassouli',type:'poster'}
    ],
    deliverables: ['Carte mobile', 'Fiche contact', 'Liens directs']
  }
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find(p => p.slug === slug || p.id === slug);
}

export function getNextProject(currentSlug: string): PortfolioProject {
  const index = PORTFOLIO_PROJECTS.findIndex(p => p.slug === currentSlug || p.id === currentSlug);
  if (index === -1) return PORTFOLIO_PROJECTS[0];
  return PORTFOLIO_PROJECTS[(index + 1) % PORTFOLIO_PROJECTS.length];
}
