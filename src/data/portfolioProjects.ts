import {tr} from '../locale';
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
    categoryLabel: tr("Site institutionnel","Corporate website"),
    year: '2025 - 2026',
    city: 'Casablanca & Dubaï',
    liveUrl: 'https://capgroupuae.com/',
    tags: ['Site Institutionnel', 'FinTech & Conseil', 'Design System', 'Performance'],
    excerpt: tr("Conception et développement sur mesure de la plateforme institutionnelle de CAP Investment Solutions.","A corporate website that explains CAP Investment Solutions’ financial advisory services."),
    aboutClient: 'CAP Investment Solutions est un cabinet de conseil financier et d’investissement stratégique basé aux Émirats Arabes Unis et au Maroc, accompagnant investisseurs institutionnels et entrepreneurs de premier plan.',
    study: {title: tr("Rendre le conseil financier lisible","Making financial advice clear"), body: tr("Sur la page d’accueil, la photographie situe le cabinet. Sur les pages métier, elle passe en arrière-plan pour laisser la place aux expertises. Le contraste entre le bleu nuit et le texte blanc relie les deux niveaux de lecture.","A photograph introduces the firm. Short headings then explain its expertise, keeping the first visit focused on the visitor’s needs.")},
    ourIntervention: tr("Nous avons regroupé les expertises du cabinet autour d’un parcours de lecture simple, avec une typographie claire sur des vues urbaines en bleu nuit.","We grouped the firm’s areas of expertise into a clear journey, giving visitors a direct route to the right adviser."),
    primaryImage: '/portfolio/websites/cap-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/cap-section-desktop.jpg',
    detailImage: '/portfolio/websites/cap-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/cap-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-cap-investment.jpg',
    whiteLogo: '/portfolio/logos/cap-white.png',
    gallery: [
      { src: '/portfolio/websites/cap-hero-desktop.jpg', caption: tr("Écran d’accueil immersif avec typographie statutaire","Homepage"), type: 'desktop' },
      { src: '/portfolio/websites/cap-section-desktop.jpg', caption: tr("Présentation du cabinet","The firm"), type: 'desktop' },
      { src: '/portfolio/websites/cap-detail-desktop.jpg', caption: tr("Expertises financières","Financial expertise"), type: 'desktop' },
      { src: '/portfolio/websites/cap-mobile.jpg', caption: tr("Adaptation mobile réactive sans compromis visuel","Mobile layout"), type: 'mobile' },
    ],
    deliverables: ['Direction Artistique', 'UI/UX Design', 'Développement Web Haute Performance', 'Responsive Mobile & Tablette']
  },
  {
    id: 'gueliz-properties',
    slug: 'gueliz-properties',
    title: 'Gueliz Properties',
    client: 'SD Gestion',
    category: 'web',
    categoryLabel: tr("Site web & identité visuelle","Website & brand identity"),
    year: '2025',
    city: 'Marrakech',
    liveUrl: 'https://guelizproperties.com/',
    tags: ['Conciergerie Haut Standing', 'Gestion Locative', 'Identité de Marque', 'UI/UX'],
    excerpt: tr("Création de l’identité de marque et de la plateforme web de conciergerie et gestion locative de prestige à Marrakech.","A visual identity and website for a Marrakech property management and concierge business."),
    aboutClient: 'Gueliz Properties (SD Gestion) propose des services sur mesure de conciergerie d’excellence, de design d’intérieur et de valorisation patrimoniale d’appartements et villas de luxe à Marrakech.',
    study: {title: tr("Du monogramme à la visite des biens","From the monogram to the property tour"), body: tr("Le tracé du monogramme GP se retrouve dans les titres du site. Pour le catalogue, nous avons donné la priorité aux photos et réservé une place fixe aux informations pratiques. Le visiteur peut ainsi comparer les logements sans perdre ses repères.","The site echoes the lines of the GP monogram. Generous margins give each photograph room, with essential details close at hand.")},
    ourIntervention: tr("Nous avons dessiné le monogramme GP et décliné la palette ivoire et noyer sur le site. Les propriétaires peuvent découvrir les services et parcourir les biens déjà confiés à la conciergerie.","The GP monogram, ivory background and walnut tones tie each property page to the brand. Visitors can browse properties and contact the team."),
    primaryImage: '/portfolio/websites/gueliz-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/gueliz-section-desktop.jpg',
    detailImage: '/portfolio/websites/gueliz-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/gueliz-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-gueliz-properties.jpg',
    whiteLogo: '/portfolio/logos/gueliz-white.png',
    gallery: [
      { src: '/portfolio/websites/gp-home.jpg', caption: tr("Accueil de la conciergerie","Concierge homepage"), type: 'desktop' },
      { src: '/portfolio/websites/gp-biens.jpg', caption: tr("Sélection de biens à Marrakech et Casablanca","Properties in Marrakech and Casablanca"), type: 'desktop' },
      { src: '/portfolio/branding/gueliz-charte-logos.jpg', caption: tr("Système identitaire officiel et déclinaisons typographiques","Logo and typography"), type: 'branding' },
      { src: '/portfolio/websites/gueliz-section-desktop.jpg', caption: tr("Présentation de la conciergerie","Concierge services"), type: 'desktop' },
      { src: '/portfolio/websites/gueliz-mobile.jpg', caption: tr("Navigation mobile optimisée pour les voyageurs et propriétaires","Mobile navigation"), type: 'mobile' },
    ],
    deliverables: ['Logotype & Charte Graphique Complète', 'Plateforme Web Responsive', 'Catalogue de biens']
  },
  {
    id: 'imtiaz-taamine',
    slug: 'imtiaz-taamine',
    title: 'Imtiaz Taamine',
    client: 'Cabinet Imtiaz Taamine',
    category: 'web',
    categoryLabel: tr("Site web & devis en ligne","Website & online quotes"),
    year: '2025',
    city: 'Marrakech',
    liveUrl: 'https://imtiaztaamine.ma',
    tags: ['Courtage d’Assurances', 'Génération de Leads', 'Optimisation SEO', 'UX Orientée Devis'],
    excerpt: tr("Digitalisation des offres de courtage en assurances et mise en place d’un tunnel d’acquisition de prospects qualifiés.","An insurance brokerage website that guides visitors from comparing cover to requesting quotes."),
    aboutClient: 'Imtiaz Taamine est un cabinet de courtage en assurances réputé au Maroc, apportant des solutions de couverture santé, automobile, habitation et professionnelle adaptées à chaque client.',
    study: {title: tr("Du premier écran à la demande de devis","From homepage to quote"), body: tr("Sur mobile, le bouton de devis apparaît dès l’accueil. Le formulaire reprend le même rose pour indiquer où agir. À chaque étape, le visiteur sait comment poursuivre la conversation avec le cabinet.","On mobile, the quote button appears on the first screen. Clear descriptions let visitors review their options before starting a conversation.")},
    ourIntervention: tr("Nous avons mis la demande de devis au premier plan. Les visiteurs peuvent comparer les garanties et contacter le cabinet sur WhatsApp depuis leur téléphone.","We put the quote request first. Visitors can compare cover and contact the broker directly via WhatsApp."),
    primaryImage: '/portfolio/websites/imtiaz-hero-desktop.jpg',
    secondaryImage: '/portfolio/websites/imtiaz-section-desktop.jpg',
    detailImage: '/portfolio/websites/imtiaz-detail-desktop.jpg',
    mobileImage: '/portfolio/websites/imtiaz-mobile.jpg',
    portraitBoard: '/portfolio/boards/board-imtiaz-taamine.jpg',
    whiteLogo: '/portfolio/logos/imtiaz-white.png',
    gallery: [
      { src:'/media/imtiaz-mobile.jpg', caption:tr('Assistant de devis WhatsApp','WhatsApp quote assistant'),type:'mobile' },
      { src: '/portfolio/websites/imtiaz-hero-desktop.jpg', caption: tr("Portail d’accueil centré sur la clarté des garanties d’assurance","Coverage overview"), type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-section-desktop.jpg', caption: tr("Demande de devis par WhatsApp","Quote via WhatsApp"), type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-detail-desktop.jpg', caption: tr("Présentation des services du cabinet","Brokerage services"), type: 'desktop' },
      { src: '/portfolio/websites/imtiaz-mobile.jpg', caption: tr("Interface mobile pensée pour le contact d’urgence et WhatsApp","Mobile contact options"), type: 'mobile' },
    ],
    deliverables: ['Architecture Web', 'Tunnel de Devis en Ligne', 'Référencement Naturel Google (SEO)', 'Suivi Analytique & Conversion']
  },
  {
    id: 'sali-commodities',
    slug: 'sali-commodities',
    title: 'SALI Commodities',
    client: 'SALI Commodities',
    category: 'web',
    categoryLabel: tr("Site institutionnel","Corporate website"),
    year: '',
    city: 'International',
    liveUrl: 'https://sali-commodities.com/',
    tags: ['Négoce international', 'Agroalimentaire'],
    excerpt: tr("Un catalogue illustré pour relier les producteurs agricoles aux acheteurs internationaux.","An illustrated catalogue connecting agricultural producers with international buyers."),
    aboutClient: 'SALI Commodities accompagne les échanges internationaux de produits agricoles.',
    study: {title: tr("Un catalogue qui parle aux acheteurs","A catalogue built for buyers"), body: tr("Les acheteurs peuvent commencer par une famille de produits ou par un besoin en approvisionnement. Le catalogue privilégie les photos des matières premières. La page des services détaille ensuite le rôle de SALI Commodities dans les échanges.","Buyers can start with a product family and explore the details. Consistent layouts make it easy to compare products and find the right contact.")},
    ourIntervention: tr("Nous avons organisé le site autour de trois questions que se pose un acheteur. Quels produits sont disponibles ? D’où viennent-ils ? Comment contacter l’équipe ?","We structured the site around the products, their origins and the trading services available to buyers."),
    primaryImage: '/portfolio/websites/sc-home.jpg',
    secondaryImage: '/portfolio/websites/sc-products.jpg',
    detailImage: '/portfolio/websites/sc-expertise.jpg',
    portraitBoard: '',
    whiteLogo: '',
    gallery: [
      {src: '/portfolio/websites/sc-home.jpg', caption: tr("Accueil de SALI Commodities","SALI Commodities homepage"), type: 'desktop'},
      {src: '/portfolio/websites/sc-products.jpg', caption: tr("Catalogue par famille de produits","Product families"), type: 'desktop'},
      {src: '/portfolio/websites/sc-expertise.jpg', caption: tr("Services de négoce international","International trading services"), type: 'desktop'}
    ],
    deliverables: ['Direction artistique', 'Développement web', 'Catalogue de produits']
  },
  {
    id: 'axeon-media',
    slug: 'axeon-media',
    title: 'Axeon Media',
    client: 'Axeon',
    category: 'community',
    categoryLabel: tr("Community management","Social media"),
    year: '2025 - 2026',
    city: 'Casablanca',
    tags: ['Social Media', 'Campagnes Sponsorisées', 'Direction Artistique', 'Reels & Carrousels'],
    excerpt: tr("Des affiches qui donnent à voir les futurs espaces de vie à partir de rendus architecturaux.","A campaign showing future living spaces through architectural renders."),
    aboutClient: 'Axeon Media crée des images de synthèse pour présenter des projets immobiliers avant leur construction.',
    study: {title: tr("Montrer un lieu avant sa construction","Showing a place before it is built"), body: tr("Nous avons alterné les vues d’ensemble et les détails d’intérieur pour faire comprendre les volumes. Le logo et les légendes gardent la même place, même lorsque la lumière et le point de vue changent.","The sequence moves from exterior views to intimate interiors, so viewers can imagine walking through the finished spaces.")},
    ourIntervention: tr("Nous avons construit une série d’affiches à partir des rendus 3D du studio. Chaque publication montre un aspect du futur bâtiment, de l’ambiance intérieure à son intégration dans le quartier.","We designed a poster series around the studio’s 3D renders, alternating wide views with close-ups of materials and light."),
    primaryImage: '/portfolio/axeon/axeon-campagne-01.jpg',
    secondaryImage: '/portfolio/axeon/axeon-post-01.jpg',
    detailImage: '/portfolio/axeon/axeon-post-02.jpg',
    portraitBoard: '/portfolio/boards/board-axeon-media.jpg',
    whiteLogo: '/portfolio/logos/axeon-white.png',
    gallery: [
      { src: '/portfolio/axeon/axeon-campagne-01.jpg', caption: tr("L’expérience du studio en chiffres","Studio figures"), type: 'poster' },
      { src: '/portfolio/axeon/axeon-post-01.jpg', caption: tr("Perspective extérieure en journée","Daytime exterior"), type: 'poster' },
      { src: '/portfolio/axeon/axeon-post-02.jpg', caption: tr("Résidence au coucher du soleil","Residence at sunset"), type: 'poster' },
      { src: '/portfolio/axeon/axeon-alma-resort.jpg', caption: tr("Direction visuelle Alma Resort — mise en valeur d’espaces exclusifs","Alma Resort art direction"), type: 'poster' },
      { src: '/portfolio/axeon/axeon-carousel-01.jpg', caption: tr("Lumière et volumes intérieurs","Light and interior spaces"), type: 'poster' },
    ],
    deliverables: ['Stratégie de Contenu Éditoriale', 'Création Visuelle (Photos, Carrousels, Stories)', 'Publicité Ciblée Meta Ads', 'Rapports Mensuels d’Engagement']
  },
  {
    id: 'cap-assur',
    slug: 'cap-assur',
    title: 'CAP’ASSUR',
    client: "CAP'ASSUR — Agent Général AXA Assurance Maroc",
    category: 'community',
    categoryLabel: tr("Identité & community management","Branding & social media"),
    year: '2025',
    city: 'Casablanca',
    tags: ['Logotype de Marque', 'Charte Graphique Officielle', 'Bannières Réseaux', 'Papeterie'],
    excerpt: tr("Une identité visuelle et des publications pour expliquer l’assurance au quotidien.","A brand identity and a series of posts explaining everyday insurance questions."),
    aboutClient: 'CAP’ASSUR représente l’excellence du conseil et de la proximité en assurance, sous mandat d’agent général AXA Assurance Maroc.',
    study: {title: tr("Expliquer la franchise par une situation concrète","Making deductibles tangible"), body: tr("La première illustration montre une automobiliste au moment de régler la facture. Les exemples du carrousel partent de cette situation pour expliquer ce qui reste à sa charge. La dernière diapositive lui propose d’en parler avec le cabinet.","We open with a car and a familiar question. A consistent colour scheme links the explanation to the final slide and its contact details.")},
    ourIntervention: tr("Nous avons décliné l’identité du cabinet dans un carrousel sur la franchise automobile. Une scène de la vie quotidienne introduit le sujet, puis trois exemples chiffrés expliquent le calcul.","We applied the brokerage’s visual identity to a carousel on car insurance deductibles. Each slide answers one question."),
    primaryImage: '/portfolio/branding/capassur-banner-showcase.jpg',
    secondaryImage: '/portfolio/branding/capassur-charte-cover.jpg',
    detailImage: '/portfolio/branding/capassur-charte-logos.jpg',
    portraitBoard: '/portfolio/boards/board-cap-assur.jpg',
    whiteLogo: '/portfolio/logos/capassur-white.png',
    gallery: [
      {src:'/portfolio/franchise/1.png',caption:tr("La franchise, c’est quoi ?","What is a deductible?"),type:'poster'},
      {src:'/portfolio/franchise/6.png',caption:tr("Dernière diapositive du carrousel","Final carousel slide"),type:'poster'},
      { src: '/portfolio/branding/capassur-banner-showcase.jpg', caption: tr("Bannières corporate LinkedIn et Facebook déployées pour la marque","Social media banners"), type: 'branding' },
      { src: '/portfolio/branding/capassur-charte-logos.jpg', caption: tr("Système des déclinaisons du logo, zone de sécurité et règles de contraste","Logo variations"), type: 'branding' },
      { src: '/portfolio/branding/capassur-charte-palette.jpg', caption: tr("Nuancier officiel Pantone, CMJN, RVB et hiérarchie typographique","Brand colours"), type: 'branding' },
    ],
    deliverables: ['Logotype & Emblème Vectoriel', 'Brand Book & Guide des Normes', 'Bannières Réseaux Sociaux', 'Carrousel pédagogique']
  },
  {
    id: 'popcard', slug: 'popcard', title: 'Pop Card', client: 'CAP’ASSUR et SALI',
    category: 'popcard', categoryLabel: tr("Carte de visite digitale","Digital business card"), city: 'Maroc', year: '',
    tags: ['Identité visuelle', 'Interface mobile', 'Fiche contact'],
    excerpt: tr("Trois cartes de visite digitales adaptées aux couleurs de chaque entreprise.","Three digital business cards, each tailored to the company’s identity."),
    aboutClient: 'CAP’ASSUR, SALI DigiCom et SALI Commodities partagent leurs coordonnées en rendez-vous.',
    study: {title: tr("Une même carte, trois usages","One card, three uses"), body: tr("Pour CAP’ASSUR, les boutons d’appel et de messagerie arrivent en premier. Les cartes SALI mettent en avant l’enregistrement du contact. La version anglaise de SALI Commodities conserve les mêmes repères pour les rendez-vous internationaux.","The insurance profile prioritises calls and messaging. The two SALI profiles keep the same layout while directing visitors to each company’s channels.")},
    ourIntervention: tr("Après un rendez-vous, le contact doit pouvoir retrouver le bon interlocuteur. Nous avons décliné un même format de carte pour trois marques, en français et en anglais.","After a meeting, each contact needs a direct way to reach the right person. We created individual profiles for CAP’ASSUR, SALI DigiCom and SALI Commodities."),
    primaryImage: '/portfolio/popcard/capassur.png', secondaryImage: '/portfolio/popcard/digicom.png',
    detailImage: '/portfolio/popcard/commodities.png', portraitBoard: '', whiteLogo: '',
    gallery: [
      {src:'/portfolio/popcard/capassur.png',caption:tr("CAP’ASSUR · Nora Belkhayat","CAP’ASSUR · Nora Belkhayat"),type:'poster'},
      {src:'/portfolio/popcard/digicom.png',caption:tr("SALI DigiCom · Christian Kouassi","SALI DigiCom · Christian Kouassi"),type:'poster'},
      {src:'/portfolio/popcard/commodities.png',caption:tr("SALI Commodities · Hicham Dassouli","SALI Commodities · Hicham Dassouli"),type:'poster'}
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
