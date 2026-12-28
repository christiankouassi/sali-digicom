import {tr,staticPreview} from '../locale';
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Send, 
  CheckCircle, 
  Globe, 
  Share2, 
  Sparkles,
  Building2,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export type QuestionnaireType = 'website' | 'community' | 'branding';

export interface QuestionnaireFlowProps {
  type: QuestionnaireType;
  initialContactInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
  } | null;
  onClose: () => void;
  onSuccess?: () => void;
  isStandalonePage?: boolean;
  onTypeNavigate?: (type: QuestionnaireType) => void;
}

interface QuestionDef {
  id: string;
  label: string;
  description?: string;
  type: 'text' | 'select' | 'radio' | 'multiselect' | 'textarea';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

interface StepDef {
  stepIndex: number;
  title: string;
  subtitle: string;
  questions: QuestionDef[];
}

const WEBSITE_STEPS: StepDef[] = [
  {
    stepIndex: 1,
    title: tr("Identité de votre Entreprise","Your organisation"),
    subtitle: tr("Posez les bases de votre structure pour calibrer votre projet.","Tell us about your business."),
    questions: [
      {
        id: "companyName",
        label: tr("Nom de votre entreprise ou organisation","Company or organisation name"),
        type: "text",
        placeholder: tr("Ex: Atlas Immobilier, Sali Partners...","e.g. Atlas Immobilier, Sali Partners"),
        required: true
      },
      {
        id: "companySector",
        label: tr("Secteur d'activité principal","Industry"),
        type: "select",
        options: [
          tr("Immobilier, BTP & Architecture","Property, construction and architecture"),
          tr("Finance, Gestion de Patrimoine & Assurances","Finance, wealth management and insurance"),
          tr("Santé, Cliniques & Médical","Healthcare and clinics"),
          tr("Luxe, Hôtellerie & Restauration","Luxury, hotels and dining"),
          tr("Technologie, Logiciels & SaaS","Technology, software and SaaS"),
          tr("Services B2B & Conseil Juridique","Business services and legal advice"),
          tr("Commerce, Retail & E-commerce","Retail and e-commerce"),
          tr("Autre industrie","Other industry")
        ]
      },
      {
        id: "clientPosition",
        label: tr("Votre rôle au sein de la structure","Your role"),
        type: "select",
        options: [
          tr("Fondateur / Dirigeant Principal","Founder or owner"),
          tr("Directeur Général / Gérant","CEO or managing director"),
          tr("Directeur Marketing & Communication","Marketing and communications director"),
          tr("Directeur Commercial","Sales director"),
          tr("Chef de Projet Digital","Digital project manager"),
          tr("Autre fonction","Other role")
        ]
      }
    ]
  },
  {
    stepIndex: 2,
    title: tr("Votre Présence Web Actuelle","Your existing website"),
    subtitle: tr("Analysez l'existant pour définir le périmètre d'intervention.","Tell us what you would like to change."),
    questions: [
      {
        id: "hasWebsite",
        label: tr("Avez-vous actuellement un site web actif ?","Do you currently have a website?"),
        type: "radio",
        options: [
          tr("Oui, refonte totale indispensable","Yes, it needs a complete redesign"),
          tr("Oui, modernisation / évolution ciblée","Yes, it needs specific updates"),
          tr("Non, création ex-nihilo de zéro","No, we are starting from scratch")
        ]
      },
      {
        id: "websiteUrl",
        label: tr("URL de votre site actuel (le cas échéant)","Current website URL, if applicable"),
        type: "text",
        placeholder: tr("https://www.monsite.com","https://www.example.com")
      },
      {
        id: "currentPainPoints",
        label: tr("Quels sont les points faibles de votre site actuel ?","What could work better?"),
        type: "multiselect",
        options: [
          tr("Design daté ou non adapté aux mobiles","Outdated or hard to use on mobile"),
          tr("Manque de conversion & peu de prospects","Too few enquiries or conversions"),
          tr("Lenteur de chargement & mauvais SEO","Slow loading or poor search rankings"),
          tr("Difficile à administrer et modifier","Difficult to manage or update"),
          tr("Non aligné avec notre montée en gamme","No longer reflects our positioning")
        ]
      }
    ]
  },
  {
    stepIndex: 3,
    title: tr("Objectifs Stratégiques & Cible","Goals and audience"),
    subtitle: tr("Clarifiez la finalité business de votre future plateforme.","What should the website achieve?"),
    questions: [
      {
        id: "mainObjective",
        label: tr("Objectif prioritaire de la future plateforme","Main goal"),
        type: "radio",
        options: [
          tr("Génération de prospects B2B hautement qualifiés","Qualified B2B leads"),
          tr("Image de marque prestigieuse & réputation","Brand reputation"),
          tr("Vente en ligne directe et acquisition transactionnelle","Online sales"),
          tr("Portail institutionnel & espace investisseurs","Investor relations and corporate information")
        ]
      },
      {
        id: "targetAudience",
        label: tr("Typologie de votre audience cible","Target audience"),
        type: "multiselect",
        options: [
          tr("Entreprises & Décideurs Grands Comptes (B2B)","Businesses and key decision makers"),
          tr("Particuliers & Clients CSP+ (B2C)","Affluent consumers"),
          tr("Investisseurs institutionnels & Partenaires","Institutional investors and partners"),
          tr("Institutionnels, Ministères & Fédérations","Public bodies, ministries and associations")
        ]
      },
      {
        id: "geoScope",
        label: tr("Rayonnement géographique ciblé","Target regions"),
        type: "radio",
        options: [
          tr("Maroc (Marché national prioritaire)","Morocco"),
          tr("Maroc & France / Europe","Morocco and Europe"),
          tr("Afrique de l'Ouest & Centrale","West and Central Africa"),
          tr("International multi-continents","Worldwide")
        ]
      }
    ]
  },
  {
    stepIndex: 4,
    title: tr("Format & Envergure du Site","Website scope"),
    subtitle: tr("Déterminez l'architecture technique et l'échelle globale.","Choose a format and approximate size."),
    questions: [
      {
        id: "siteType",
        label: tr("Format de solution souhaité","Type of website"),
        type: "radio",
        options: [
          tr("Site Vitrine Corporate Élite & Expérience Immersive","Immersive company website"),
          tr("Plateforme E-Commerce sur-mesure","Custom online store"),
          tr("Application Web Métier / Espace Client SaaS","Business application or SaaS portal"),
          tr("Portail d'annonces / Place de Marché","Listings or marketplace")
        ]
      },
      {
        id: "pageVolume",
        label: tr("Volume de pages estimé","Estimated number of pages"),
        type: "radio",
        options: [
          tr("One-Page architectural immersif (1 page clé)","One page"),
          tr("Site concis de 2 à 5 pages stratégiques","2 to 5 pages"),
          tr("Site complet de 6 à 15 pages","6 to 15 pages"),
          tr("Grande plateforme de plus de 15 pages","More than 15 pages")
        ]
      },
      {
        id: "languages",
        label: tr("Langues à déployer sur le site","Website languages"),
        type: "multiselect",
        options: [
          tr("Français","French"),
          tr("Arabe (RTL optimisé)","Arabic (right to left)"),
          tr("Anglais","English"),
          tr("Espagnol","Spanish")
        ]
      }
    ]
  },
  {
    stepIndex: 5,
    title: tr("Fonctionnalités & Intégrations","Features and integrations"),
    subtitle: tr("Cochez les briques interactives à interconnecter.","Select the tools your site will need."),
    questions: [
      {
        id: "requiredFeatures",
        label: tr("Fonctionnalités avancées prioritaires","Priority features"),
        type: "multiselect",
        options: [
          tr("Espace Client sécurisé avec authentification","Secure client portal"),
          tr("Prise de rendez-vous en ligne synchronisée","Online booking and calendar sync"),
          tr("Blog & Centre de ressources optimisé SEO","Blog and resource centre"),
          tr("Moteur de recherche & filtres avancés","Advanced search and filters"),
          tr("Chatbot intelligent / Redirection WhatsApp Direct","Chatbot or WhatsApp link")
        ]
      },
      {
        id: "paymentGateway",
        label: tr("Passerelle de paiement en ligne sécurisé","Online payments"),
        type: "radio",
        options: [
          tr("CMI (Maroc - Cartes bancaires locales)","CMI for local Moroccan cards"),
          tr("Stripe (International - Cartes & Apple Pay)","Stripe for international cards and Apple Pay"),
          tr("Double passerelle CMI + Stripe","CMI and Stripe"),
          tr("Aucun paiement en ligne requis","No online payments")
        ]
      },
      {
        id: "crmSync",
        label: tr("Synchronisation CRM & Outils Métier","CRM and other tools"),
        type: "multiselect",
        options: [
          tr("HubSpot / Salesforce","HubSpot or Salesforce"),
          tr("Google Sheets / Webhooks Zapier","Google Sheets or Zapier webhooks"),
          tr("Mailchimp / Brevo (Emailing)","Mailchimp or Brevo"),
          tr("Aucune intégration pour l'instant","No integration yet")
        ]
      },
      {
        id: "cmsManagement",
        label: tr("Mode de gestion du contenu","Content management"),
        type: "radio",
        options: [
          tr("CMS autonome sur-mesure administrable en interne","We need an in-house CMS"),
          tr("Délégation de maintenance intégrale à SALI DigiCom","SALI DigiCom will manage updates")
        ]
      }
    ]
  },
  {
    stepIndex: 6,
    title: tr("Identité Visuelle & Contenus","Visual identity and content"),
    subtitle: tr("Évaluez la disponibilité de vos assets de communication.","What materials do you already have?"),
    questions: [
      {
        id: "brandState",
        label: tr("Statut de votre charte graphique et logo","Logo and brand guidelines"),
        type: "radio",
        options: [
          tr("Charte graphique complète & logo vectoriel existants","Complete guidelines and vector logo"),
          tr("Logo existant mais besoin de modernisation","Our logo needs an update"),
          tr("Aucune identité graphique (à concevoir de zéro)","We need a new visual identity")
        ]
      },
      {
        id: "contentReadiness",
        label: tr("Disponibilité des textes et photos/vidéos","Copy, photos and videos"),
        type: "radio",
        options: [
          tr("Tous les textes et visuels HD sont finalisés","All our content is ready"),
          tr("Partiellement prêts (besoin de réécriture)","Some content needs editing"),
          tr("À produire intégralement par le studio SALI DigiCom","SALI DigiCom will create the content")
        ]
      },
      {
        id: "visualStyle",
        label: tr("Univers visuel et esthétique recherché","Visual direction"),
        type: "radio",
        options: [
          tr("Minimaliste & Architectural haut de gamme","Minimal and architectural"),
          tr("Sombre, Élégant & Technologique (Dark Luxury)","Dark and sophisticated"),
          tr("Clair, Institutionnel & Corporate rassurant","Light and corporate"),
          tr("Artistique, Immersif & Primé Awwwards","Artistic and immersive")
        ]
      }
    ]
  },
  {
    stepIndex: 7,
    title: tr("Planning & Enveloppe Budgétaire","Timing and budget"),
    subtitle: tr("Cadrez le calendrier et l'investissement alloué.","Tell us about your deadline and investment."),
    questions: [
      {
        id: "targetDeadline",
        label: tr("Délai de mise en ligne souhaité","Target launch date"),
        type: "radio",
        options: [
          tr("Urgent : Moins de 30 jours","Under 30 days"),
          tr("Idéal : 1 à 2 mois","1 to 2 months"),
          tr("Moyen terme : 2 à 3 mois","2 to 3 months"),
          tr("Pas de date fixe / Selon recommandation","Flexible")
        ]
      },
      {
        id: "budgetRange",
        label: tr("Fourchette budgétaire estimative","Estimated budget"),
        type: "radio",
        options: [
          tr("20 000 à 45 000 MAD","MAD 20,000 to 45,000"),
          tr("45 000 à 80 000 MAD","MAD 45,000 to 80,000"),
          tr("80 000 à 150 000 MAD","MAD 80,000 to 150,000"),
          tr("Plus de 150 000 MAD / Grand Compte","Over MAD 150,000")
        ]
      },
      {
        id: "decisionProcess",
        label: tr("Processus de validation finale","Final approval"),
        type: "radio",
        options: [
          tr("Je suis l'unique décisionnaire du projet","I make the final decision"),
          tr("Comité de direction / Validation à plusieurs associés","A board or partners approve the project")
        ]
      }
    ]
  },
  {
    stepIndex: 8,
    title: tr("Coordonnées & Transmission du Dossier","Contact details"),
    subtitle: tr("Nos experts étudient votre demande et reviennent vers vous sous 24h.","How should we reach you about your request?"),
    questions: [
      {
        id: "clientName",
        label: tr("Votre Nom & Prénom","Full name"),
        type: "text",
        placeholder: tr("Ex: Karim Benjelloun","e.g. Karim Benjelloun"),
        required: true
      },
      {
        id: "clientEmail",
        label: tr("Votre Adresse E-mail Professionnelle","Business email"),
        type: "text",
        placeholder: tr("karim@entreprise.com","name@company.com"),
        required: true
      },
      {
        id: "clientPhone",
        label: tr("Votre Numéro de Téléphone / WhatsApp","Phone or WhatsApp"),
        type: "text",
        placeholder: tr("+212 6 XX XX XX XX","+212 6 XX XX XX XX"),
        required: true
      },
      {
        id: "comments",
        label: tr("Précisions, liens de référence ou message libre","Notes and reference links"),
        type: "textarea",
        placeholder: tr("Partagez tout détail pertinent pour notre analyse...","Add any useful details here…")
      }
    ]
  }
];

const COMMUNITY_STEPS: StepDef[] = [
  {
    stepIndex: 1,
    title: tr("Identité de votre Marque","Your brand"),
    subtitle: tr("Présentez votre entreprise pour façonner sa voix sociale.","Tell us about the business behind your social channels."),
    questions: [
      {
        id: "companyName",
        label: tr("Nom de votre marque ou enseigne","Brand name"),
        type: "text",
        placeholder: tr("Ex: Maison Gueliz, Axeon Media...","e.g. Maison Gueliz, Axeon Media"),
        required: true
      },
      {
        id: "companySector",
        label: tr("Secteur d'activité","Industry"),
        type: "select",
        options: [
          tr("Immobilier de prestige & Promotion","Property development"),
          tr("Finance, Assurances & Investissement","Finance, insurance and investment"),
          tr("Restauration, Bars & Gastronomie","Food and hospitality"),
          tr("Mode, Cosmétique & Retail","Fashion, cosmetics and retail"),
          tr("Santé, Esthétique & Bien-être","Health and wellness"),
          tr("Services & Événementiel B2B","Business services and events"),
          tr("Autre secteur","Other industry")
        ]
      },
      {
        id: "clientPosition",
        label: tr("Votre poste dans la structure","Your role"),
        type: "select",
        options: [
          tr("Directeur Général / Associé","CEO or partner"),
          tr("Directeur Communication & Marketing","Marketing and communications director"),
          tr("Brand Manager / Social Media Manager","Brand or social media manager"),
          tr("Autre fonction","Other role")
        ]
      }
    ]
  },
  {
    stepIndex: 2,
    title: tr("Réseaux Sociaux Ciblés","Social platforms"),
    subtitle: tr("Sélectionnez les canaux prioritaires à activer.","Which channels should we focus on?"),
    questions: [
      {
        id: "socialPlatforms",
        label: tr("Réseaux prioritaires à gérer","Priority channels"),
        type: "multiselect",
        options: [
          tr("Instagram (Visuel, Reels & Lifestyle)","Instagram for visual content and Reels"),
          tr("LinkedIn (Leadership B2B & Marque Employeur)","LinkedIn for B2B and employer branding"),
          tr("Facebook (Communauté locale & Campagnes)","Facebook for local communities and campaigns"),
          tr("TikTok (Créativité virale & Vidéos dynamiques)","TikTok for short videos"),
          tr("YouTube (Vidéos longues & Formats immersifs)","YouTube for longer videos")
        ]
      },
      {
        id: "accountStatus",
        label: tr("État de vos profils sociaux à ce jour","Current accounts"),
        type: "radio",
        options: [
          tr("Comptes existants et actifs avec audience établie","Active with an established audience"),
          tr("Comptes créés mais inactifs ou peu entretenus","Existing but inactive"),
          tr("Aucun compte (création & branding complet de zéro)","No accounts yet")
        ]
      },
      {
        id: "accountLinks",
        label: tr("Liens ou identifiants de vos comptes actuels","Links or usernames"),
        type: "text",
        placeholder: tr("@votremarque ou urls des profils","@yourbrand or profile URLs")
      }
    ]
  },
  {
    stepIndex: 3,
    title: tr("Objectifs & Ligne Éditoriale","Goals and editorial direction"),
    subtitle: tr("Définissez le cap et l'incarnation de votre communication.","How should your brand sound?"),
    questions: [
      {
        id: "mainObjective",
        label: tr("Objectif principal de la présence sociale","Main goal"),
        type: "radio",
        options: [
          tr("Notoriété de marque & Positionnement haut de gamme","Brand awareness and positioning"),
          tr("Génération directe de leads & Contacts commerciaux","Leads and sales enquiries"),
          tr("Engagement fort de la communauté & Fidélisation","Engagement and loyalty"),
          tr("Recrutement & Marque employeur d'excellence","Hiring and employer branding")
        ]
      },
      {
        id: "targetAudience",
        label: tr("Audience prioritaire visée","Core audience"),
        type: "multiselect",
        options: [
          tr("Professionnels & Décideurs économiques (B2B)","Business decision makers"),
          tr("Consommateurs CSP+ et acquéreurs premium","Affluent and premium buyers"),
          tr("Jeunes adultes actifs et communauté digitale","Young adults and online communities"),
          tr("Diaspora marocaine & Investisseurs internationaux","Moroccans abroad and international investors")
        ]
      },
      {
        id: "editorialTone",
        label: tr("Tonalité et personnalité de la marque","Tone of voice"),
        type: "radio",
        options: [
          tr("Institutionnel, Sobre & Expert de référence","Formal and expert"),
          tr("Élégant, Inspirant & Haut de gamme","Elegant and inspiring"),
          tr("Audacieux, Dynamique & Visuellement percutant","Bold and dynamic"),
          tr("Pédagogique, Proche & Transparent","Educational and approachable")
        ]
      }
    ]
  },
  {
    stepIndex: 4,
    title: tr("Volume & Cadence de Publication","Posting schedule"),
    subtitle: tr("Déterminez l'intensité éditoriale mensuelle nécessaire.","Plan a typical month."),
    questions: [
      {
        id: "monthlyPosts",
        label: tr("Nombre de posts statiques / carrousels par mois","Posts or carousels per month"),
        type: "radio",
        options: [
          tr("4 publications / mois (1 par semaine)","4 posts (once a week)"),
          tr("8 publications / mois (2 par semaine)","8 posts (twice a week)"),
          tr("12 publications / mois (3 par semaine)","12 posts (three a week)"),
          tr("16+ publications / mois (Présence soutenue)","16 or more posts")
        ]
      },
      {
        id: "monthlyReels",
        label: tr("Nombre de vidéos courtes (Reels / TikTok) par mois","Short videos per month"),
        type: "radio",
        options: [
          tr("Aucun format vidéo court","None"),
          tr("2 à 4 Reels stratégiques / mois","2 to 4 Reels"),
          tr("6 à 8 Reels immersifs / mois","6 to 8 Reels"),
          tr("10+ Reels dynamiques / mois","10 or more Reels")
        ]
      },
      {
        id: "storiesFrequency",
        label: tr("Fréquence d'animation en Stories","Stories"),
        type: "radio",
        options: [
          tr("Ponctuelle (1 à 2 fois par semaine)","Once or twice a week"),
          tr("Régulière (3 à 5 jours par semaine)","3 to 5 days a week"),
          tr("Quotidienne continue (7 jours sur 7)","Daily")
        ]
      }
    ]
  },
  {
    stepIndex: 5,
    title: tr("Production Visuelle & Médias","Photography and video"),
    subtitle: tr("Identifiez les besoins en création de contenus originaux.","What should we create?"),
    questions: [
      {
        id: "shootingsNeeded",
        label: tr("Tournages vidéo et shootings photos sur place","On-site photo or video shoots"),
        type: "radio",
        options: [
          tr("Oui, tournages réguliers nécessaires à Casablanca/Maroc","Regular shoots in Morocco"),
          tr("Non, nous vous fournissons toutes les photos/vidéos brutes","We provide the footage"),
          tr("Format hybride (shootings ponctuels clés + archives)","A mix of shoots and existing material")
        ]
      },
      {
        id: "graphicDesign",
        label: tr("Conception graphique studio 2D / 3D sur-mesure","Custom 2D or 3D design"),
        type: "radio",
        options: [
          tr("Oui, direction artistique complète & templates originaux","Art direction and original templates"),
          tr("Déclinaisons simples à partir de notre charte existante","Adapt our brand guidelines")
        ]
      },
      {
        id: "mediaStock",
        label: tr("Volume d'archives médias existant à ce jour","Existing media library"),
        type: "radio",
        options: [
          tr("Photothèque riche et récente disponible","We have plenty of recent material"),
          tr("Quelques photos/vidéos mais insuffisant","We have some material"),
          tr("Aucun contenu média utilisable (tout à produire)","Everything needs to be created")
        ]
      }
    ]
  },
  {
    stepIndex: 6,
    title: tr("Modération & Relation Abonnés","Community management"),
    subtitle: tr("Organisez le traitement des interactions avec votre communauté.","How should we handle comments and messages?"),
    questions: [
      {
        id: "moderationLevel",
        label: tr("Couverture de la modération des commentaires","Comment moderation"),
        type: "radio",
        options: [
          tr("Modération réactive 7j/7 avec réponses rapides","Every day"),
          tr("Modération 5j/7 aux horaires ouvrés","Weekdays during business hours"),
          tr("Modération assurée en direct par nos équipes internes","Our team handles it")
        ]
      },
      {
        id: "dmHandling",
        label: tr("Traitement des demandes commerciales en messages privés","Sales enquiries in private messages"),
        type: "radio",
        options: [
          tr("Qualification rapide et redirection vers WhatsApp commercial","Qualify and forward to WhatsApp"),
          tr("Réponses directes selon un guide de réponses validé","Reply with approved answers"),
          tr("Transmission simple par email d'alerte","Forward by email")
        ]
      },
      {
        id: "contestCampaigns",
        label: tr("Organisation de jeux-concours ou activations abonnés","Competitions and campaigns"),
        type: "radio",
        options: [
          tr("Oui, au moins une opération d'engagement par trimestre","At least quarterly"),
          tr("Ponctuellement lors des temps forts de la marque","For key events only"),
          tr("Non, aucune opération de jeu-concours","No competitions")
        ]
      }
    ]
  },
  {
    stepIndex: 7,
    title: tr("Sponsorisation & Social Ads","Paid social"),
    subtitle: tr("Boostez la visibilité de vos contenus clés via l'achat d'espace.","Should we promote specific posts?"),
    questions: [
      {
        id: "adsService",
        label: tr("Souhaitez-vous coupler la gestion avec des campagnes payantes ?","Do you need paid campaigns?"),
        type: "radio",
        options: [
          tr("Oui, pilotage complet des campagnes Meta & LinkedIn Ads","Yes, manage Meta and LinkedIn ads"),
          tr("Non, gestion strictement organique des publications","No, organic only")
        ]
      },
      {
        id: "adsBudget",
        label: tr("Budget publicitaire mensuel estimé alloué aux régies","Monthly media budget"),
        type: "radio",
        options: [
          tr("0 MAD (Focus organique pur)","No ad spend"),
          tr("3 000 à 7 000 MAD / mois","MAD 3,000 to 7,000"),
          tr("7 000 à 15 000 MAD / mois","MAD 7,000 to 15,000"),
          tr("Plus de 15 000 MAD / mois (Campagnes intensives)","Over MAD 15,000")
        ]
      },
      {
        id: "businessManagerStatus",
        label: tr("État de votre compte publicitaire Meta / LinkedIn","Meta or LinkedIn ad accounts"),
        type: "radio",
        options: [
          tr("Compte publicitaire actif et opérationnel","Active"),
          tr("Compte bloqué ou nécessitant une remise à plat","Blocked or in need of a reset"),
          tr("À créer et paramétrer intégralement par SALI DigiCom","SALI DigiCom should set them up")
        ]
      }
    ]
  },
  {
    stepIndex: 8,
    title: tr("Gouvernance & Durée de Mission","Reporting and contract length"),
    subtitle: tr("Fixez les jalons de suivi et le cadre contractuel.","Choose the way we work together."),
    questions: [
      {
        id: "reportingCadence",
        label: tr("Format des bilans de performance","Performance reports"),
        type: "radio",
        options: [
          tr("Dashboard interactif en direct + Réunion mensuelle","Live dashboard and monthly meeting"),
          tr("Rapport mensuel PDF détaillé","Detailed monthly PDF"),
          tr("Synthèse trimestrielle approfondie","Quarterly review")
        ]
      },
      {
        id: "engagementDuration",
        label: tr("Horizon de collaboration envisagé","Length of engagement"),
        type: "radio",
        options: [
          tr("Période d'essai initiale de 3 mois renouvelable","Renewable three-month trial"),
          tr("Contrat annuel pérenne avec vision long terme","Annual contract"),
          tr("Campagne événementielle ponctuelle (1 mois)","One-month campaign")
        ]
      },
      {
        id: "kickoffDate",
        label: tr("Date de démarrage souhaitée","Preferred start date"),
        type: "radio",
        options: [
          tr("Immédiat (sous 7 à 10 jours)","Within 7 to 10 days"),
          tr("Le mois prochain","Next month"),
          tr("Au cours du trimestre prochain","Next quarter")
        ]
      }
    ]
  },
  {
    stepIndex: 9,
    title: tr("Coordonnées & Envoi de la Demande","Contact details"),
    subtitle: tr("Transmettez votre brief pour recevoir notre proposition stratégique.","Share your brief for a proposal."),
    questions: [
      {
        id: "clientName",
        label: tr("Votre Nom complet","Full name"),
        type: "text",
        placeholder: tr("Ex: Sarah Kabbaj","e.g. Sarah Kabbaj"),
        required: true
      },
      {
        id: "clientEmail",
        label: tr("Votre Adresse E-mail Professionnelle","Business email"),
        type: "text",
        placeholder: tr("sarah@societe.ma","name@company.com"),
        required: true
      },
      {
        id: "clientPhone",
        label: tr("Votre Numéro de Téléphone / WhatsApp","Phone or WhatsApp"),
        type: "text",
        placeholder: tr("+212 6 XX XX XX XX","+212 6 XX XX XX XX"),
        required: true
      },
      {
        id: "comments",
        label: tr("Précisions sur vos attentes ou vos concurrents de référence","Expectations and competitors"),
        type: "textarea",
        placeholder: tr("Indiquez tout point que vous souhaitez nous voir analyser...","What else would you like us to consider?")
      }
    ]
  }
];

const BRANDING_STEPS: StepDef[] = [
  {
    stepIndex: 1,
    title: tr("Le Projet & L'Entreprise","Your project and business"),
    subtitle: tr("Fondations de l'identité et positionnement stratégique.","Tell us what makes your brand distinct."),
    questions: [
      {
        id: "companyName",
        label: tr("Nom de la marque ou du projet","Brand or project name"),
        type: "text",
        placeholder: tr("Ex: CAP Investment Solutions...","e.g. CAP Investment Solutions"),
        required: true
      },
      {
        id: "companySector",
        label: tr("Secteur d'activité et proposition de valeur","Industry and value proposition"),
        type: "select",
        options: [
          tr("Investissement, Finance & Private Equity","Investment, finance and private equity"),
          tr("Promotion Immobilière & Architecture","Property and architecture"),
          tr("Technologie, IA & Plateformes SaaS","Technology, AI and SaaS"),
          tr("Luxe, Mode & Horlogerie","Luxury, fashion and watches"),
          tr("Santé, Cosmétique & Bien-être","Health, cosmetics and wellness"),
          tr("Cabinet de Conseil & Juridique","Consulting and legal services"),
          tr("Autre secteur d'activité","Other industry")
        ]
      },
      {
        id: "brandingType",
        label: tr("Contexte de la création de marque","Project background"),
        type: "radio",
        options: [
          tr("Création ex-nihilo d'une nouvelle marque","A new brand"),
          tr("Refonte & Montée en gamme d'une marque existante","Repositioning an existing brand"),
          tr("Création d'une marque fille ou déclinaison d'un pôle","A sub-brand or division")
        ]
      }
    ]
  },
  {
    stepIndex: 2,
    title: tr("Livrables & Univers Visuel","Deliverables and visual style"),
    subtitle: tr("Définissez les supports attendus et la personnalité esthétique.","Select your preferred materials and style."),
    questions: [
      {
        id: "requiredDeliverables",
        label: tr("Livrables prioritaires recherchés","Priority deliverables"),
        type: "multiselect",
        options: [
          tr("Logo principal & Déclinaisons vectorielles HD","Logo and vector variations"),
          tr("Brand Book & Charte graphique complète","Brand book and guidelines"),
          tr("Papeterie, Cartes de visite & Signature email","Stationery, business cards and email signature"),
          tr("Templates Réseaux Sociaux & Présentations Pitch Deck","Social media and pitch deck templates"),
          tr("Packaging, Enseignes & Signalétique physique","Packaging and signage")
        ]
      },
      {
        id: "brandTone",
        label: tr("Personnalité et univers de la marque","Brand personality"),
        type: "multiselect",
        options: [
          tr("Prestigieux, Intemporel & Luxueux","Timeless and luxurious"),
          tr("Minimaliste, Architectural & Épuré","Clean and architectural"),
          tr("Technologique, Futuriste & Avant-gardiste","Futuristic and innovative"),
          tr("Corporate, Solide & Institutionnel","Corporate and established"),
          tr("Chaleureux, Humain & Éco-engagé","Warm and environmentally conscious")
        ]
      },
      {
        id: "brandInspirations",
        label: tr("Marques ou références dont vous appréciez l'esthétique","Brands whose style you admire"),
        type: "text",
        placeholder: tr("Ex: Apple, Polestar, Cartier, Aesop...","e.g. Apple, Polestar, Cartier, Aesop")
      }
    ]
  },
  {
    stepIndex: 3,
    title: tr("Planning, Budget & Contact","Timeline, budget and contact"),
    subtitle: tr("Finalisez votre demande pour recevoir l'offre de notre studio.","Complete your request for a proposal."),
    questions: [
      {
        id: "brandingDeadline",
        label: tr("Délai souhaité pour la livraison finale","Delivery deadline"),
        type: "radio",
        options: [
          tr("Urgent (moins de 3 semaines)","Under 3 weeks"),
          tr("Standard (3 à 6 semaines)","3 to 6 weeks"),
          tr("Sans contrainte de délai stricte","Flexible")
        ]
      },
      {
        id: "clientName",
        label: tr("Votre Nom & Prénom","Full name"),
        type: "text",
        placeholder: tr("Ex: Hicham Dassouli","e.g. Hicham Dassouli"),
        required: true
      },
      {
        id: "clientEmailPhone",
        label: tr("E-mail professionnel et Téléphone / WhatsApp","Business email and phone or WhatsApp"),
        type: "text",
        placeholder: tr("contact@entreprise.com / +212 7 13 37 09 46","name@company.com / +212 7 XX XX XX XX"),
        required: true
      },
      {
        id: "comments",
        label: tr("Vision globale, contraintes ou inspirations supplémentaires","Vision, constraints or inspiration"),
        type: "textarea",
        placeholder: tr("Partagez l'histoire ou l'ambition de votre projet...","Tell us the story behind your project…")
      }
    ]
  }
];

export default function QuestionnaireFlow({
  type,
  initialContactInfo,
  onClose,
  onSuccess,
  isStandalonePage = false,
  onTypeNavigate,
}: QuestionnaireFlowProps) {
  const [activeType, setActiveType] = useState<QuestionnaireType>(type);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>(() => ({
    companyName: initialContactInfo?.company || '',
    clientName: initialContactInfo?.name || '',
    clientEmail: initialContactInfo?.email || '',
    clientPhone: initialContactInfo?.phone || '',
    clientEmailPhone: initialContactInfo?.email && initialContactInfo?.phone 
      ? `${initialContactInfo.email} / ${initialContactInfo.phone}` 
      : (initialContactInfo?.email || initialContactInfo?.phone || '')
  }));

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to top of content when step changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStepIdx, activeType]);

  const stepsList = activeType === 'website' 
    ? WEBSITE_STEPS 
    : activeType === 'community' 
      ? COMMUNITY_STEPS 
      : BRANDING_STEPS;

  const totalSteps = stepsList.length;
  const currentStep = stepsList[currentStepIdx] || stepsList[0];

  const handleTypeChange = (newType: QuestionnaireType) => {
    setActiveType(newType);
    setCurrentStepIdx(0);
    setSubmitError(null);
    if (onTypeNavigate) {
      onTypeNavigate(newType);
    }
  };

  const handleTextChange = (fieldId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [fieldId]: val }));
  };

  const handleRadioSelect = (fieldId: string, opt: string) => {
    setAnswers(prev => ({ ...prev, [fieldId]: opt }));
  };

  const handleMultiToggle = (fieldId: string, opt: string) => {
    setAnswers(prev => {
      const currentList: string[] = Array.isArray(prev[fieldId]) ? prev[fieldId] : [];
      if (currentList.includes(opt)) {
        return { ...prev, [fieldId]: currentList.filter(item => item !== opt) };
      } else {
        return { ...prev, [fieldId]: [...currentList, opt] };
      }
    });
  };

  const validateCurrentStep = (): boolean => {
    const requiredQuestions = currentStep.questions.filter(q => q.required);
    for (const q of requiredQuestions) {
      const val = answers[q.id];
      if (!val || (Array.isArray(val) && !val.length) || (typeof val === 'string' && val.trim().length === 0)) {
        setSubmitError(tr(`Le champ "${q.label}" est obligatoire pour continuer.`,`Please complete “${q.label}”.`));
        return false;
      }
    }
    setSubmitError(null);
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    setSubmitError(null);
    if (currentStepIdx > 0) {
      setCurrentStepIdx(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    // Prepare payload
    let cName = answers.clientName || 'Prospect SALI DigiCom';
    let cEmail = answers.clientEmail || '';
    let cPhone = answers.clientPhone || '';
    let cCompany = answers.companyName || '';

    if (activeType === 'branding' && answers.clientEmailPhone) {
      const parts = answers.clientEmailPhone.split('/');
      if (parts[0]) cEmail = cEmail || parts[0].trim();
      if (parts[1]) cPhone = cPhone || parts[1].trim();
    }

    if (!cEmail && answers.clientEmailPhone) {
      cEmail = answers.clientEmailPhone;
    }

    const formattedResponses: Array<{ category: string; question: string; answer: any }> = [];
    stepsList.forEach(s => {
      s.questions.forEach(q => {
        formattedResponses.push({
          category: s.title,
          question: q.label,
          answer: answers[q.id] || 'Non renseigné'
        });
      });
    });

    const payload = {
      formType: activeType,
      clientInfo: {
        name: cName,
        email: cEmail,
        phone: cPhone,
        whatsapp: cPhone,
        company: cCompany
      },
      responses: formattedResponses
    };

    if(staticPreview){
      const body=formattedResponses.map(r=>r.question+' — '+r.answer).join('\n');
      const href='mailto:contact@sali-digicom.com?subject=SALI%20DigiCom%20'+activeType+'&body='+encodeURIComponent(body);
      if(href.length<1850) location.href=href;
      else {
        const link=document.createElement('a');
        link.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
        link.download='SALI-'+activeType+'.txt';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),10000);
      }
      setIsSubmitting(false);
      setSubmitError(href.length<1850 ? tr("Envoyez le brouillon depuis votre messagerie.","Send the draft from your email app.") : tr("Joignez le fichier téléchargé à un e-mail à contact@sali-digicom.com.","Email the downloaded file to contact@sali-digicom.com."));
      return;
    }
    try {
      const isLocal = typeof window !== 'undefined' && 
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const isNetlify = typeof window !== 'undefined' && window.location.hostname.includes('netlify.app');
      const endpoint = isLocal 
        ? '/api/send-email' 
        : isNetlify 
          ? '/.netlify/functions/send-email' 
          : '/api/send-email.php';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000)
      });

      if (!res.ok || res.headers.get('content-type')?.includes('text/html')) throw new Error('Dispatch failed');
      setSubmittedSuccess(true);
      if (onSuccess) onSuccess();
    } catch {
      setSubmitError(tr("Envoi impossible. Vos réponses sont conservées sur cette page. Réessayez ou écrivez à contact@sali-digicom.com.","Delivery failed. Your answers are still on this page. Retry or email contact@sali-digicom.com."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPct = Math.round(((currentStepIdx + 1) / totalSteps) * 100);

  // Dedicated unboxed minimal editorial layout for standalone routes (/creation-de-site-web, etc.)
  if (isStandalonePage) {
    return (
      <div 
        data-ui="questionnaire-modal"
        data-modal-type="questionnaire-page"
        className="w-full max-w-3xl mx-auto text-white font-['Montserrat',sans-serif]"
      >
        {/* Page Title & Intro */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[0.25em] text-[#1D9878] uppercase block mb-3">
            {tr("Cadrage Stratégique &amp; Devis","Project brief and quote")}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {activeType === 'website' && tr("Plateforme Web & E-Commerce","Website & e-commerce")}
            {activeType === 'community' && 'Community Management & Social Media'}
            {activeType === 'branding' && tr("Identité Visuelle & Branding","Visual identity & branding")}
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#B8C7DA] font-light max-w-xl mx-auto">
            {tr("Répondez à quelques questions ciblées pour calibrer votre projet et recevoir un devis personnalisé sous 24h.","Tell us about your project to request a tailored quote.")}
          </p>
        </div>

        {/* Questionnaire Type Switcher Tabs */}
        {!submittedSuccess && (
          <div className="flex items-center justify-center gap-2 p-1.5 bg-[#131F33] rounded-full border border-white/10 max-w-md mx-auto mb-10">
            <button
              type="button"
              onClick={() => handleTypeChange('website')}
              data-ui="tab-website"
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeType === 'website'
                  ? 'bg-[#1D9878] text-white shadow-lg shadow-[#1D9878]/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{tr("Site Web","Website")}</span>
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('community')}
              data-ui="tab-community"
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeType === 'community'
                  ? 'bg-[#1D9878] text-white shadow-lg shadow-[#1D9878]/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Social Media</span>
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('branding')}
              data-ui="tab-branding"
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeType === 'branding'
                  ? 'bg-[#1D9878] text-white shadow-lg shadow-[#1D9878]/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Branding</span>
            </button>
          </div>
        )}

        {/* Stepper Progress Bar */}
        {!submittedSuccess && (
          <div className="space-y-2 mb-12 max-w-3xl mx-auto">
            <div className="flex items-center justify-between text-xs text-[#B8C7DA]">
              <span className="font-semibold text-white">
                {tr("Étape","Step")} {currentStepIdx + 1 < 10 ? `0${currentStepIdx + 1}` : currentStepIdx + 1} / {totalSteps < 10 ? `0${totalSteps}` : totalSteps}
              </span>
              <span className="text-[#1D9878] font-bold">{progressPct}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#131F33] rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-[#1D9878] to-[#2FD1A6] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Questions Body */}
        <div ref={containerRef} data-ui="qf-scroll-body">
          {submittedSuccess ? (
            /* SUCCESS STATE */
            <div data-ui="qf-success-state" className="py-14 px-4 text-center space-y-6 animate-fade-in max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-[#1D9878]/20 border-2 border-[#1D9878] flex items-center justify-center mx-auto text-[#1D9878] shadow-lg shadow-[#1D9878]/20">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <span className="text-xs tracking-[0.2em] font-bold text-[#1D9878] uppercase">
                  {tr("Demande Transmise avec Succès","Request sent")}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {tr("Votre cahier des charges a bien été enregistré","We received your brief")}
                </h3>
                <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
                  {tr("Notre équipe stratégique SALI DigiCom analyse vos réponses. Un consultant senior vous contactera sous 24h ouvrées par téléphone ou WhatsApp pour cadrer la proposition technique et financière.","SALI DigiCom will review your answers and contact you by phone or WhatsApp to discuss your proposal.")}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#131F33] border border-[#243757] text-left text-xs sm:text-sm space-y-2 text-white/80">
                <div className="flex items-center gap-2 font-semibold text-[#1D9878]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{tr("Nos engagements de confidentialité","Confidentiality")}</span>
                </div>
                <p className="text-white/60 font-light">
                  {tr("Toutes les informations transmises dans ce questionnaire demeurent strictement confidentielles et font l’objet d’un engagement de non-divulgation.","We treat all information in your brief as confidential.")}
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  data-ui="qf-finish-btn"
                  className="px-8 py-4 bg-[#1D9878] hover:bg-[#167d63] text-white font-bold rounded-full shadow-xl shadow-[#1D9878]/30 transition-all text-xs uppercase tracking-wider cursor-pointer hover:scale-105"
                >
                  {tr("Retour au site SALI DigiCom","Back to SALI DigiCom")}
                </button>
              </div>
            </div>
          ) : (
            /* QUESTIONS STEP */
            <div data-ui="qf-step-container" className="space-y-8 max-w-3xl mx-auto">
              {/* Step Header */}
              <div className="space-y-2 pb-4 border-b border-white/10">
                <div className="text-xs font-bold tracking-[0.2em] text-[#1D9878] uppercase">
                  {tr("Partie","Part")} {currentStep.stepIndex} : {currentStep.title}
                </div>
                <p className="text-sm md:text-base text-[#B8C7DA] font-light">
                  {currentStep.subtitle}
                </p>
              </div>

              {/* Questions List (Strictly 3-4 questions, Minimalist Landing Page Form Style) */}
              <div data-ui="questions-group" className="space-y-8">
                {currentStep.questions.map((q, qIndex) => {
                  return (
                    <div 
                      key={q.id}
                      data-ui="question-item"
                      data-question-id={q.id}
                      className="space-y-2 group"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <label className="text-xs sm:text-sm font-semibold tracking-wide text-[#B8C7DA] group-focus-within:text-[#1D9878] transition-colors leading-snug flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#131F33] border border-[#1D9878]/40 text-[#1D9878] text-[10px] flex items-center justify-center font-bold shrink-0">
                            {qIndex + 1}
                          </span>
                          <span>
                            {q.label}
                            {q.required && <span className="text-[#1D9878] ml-1">*</span>}
                          </span>
                        </label>
                      </div>

                      {/* Input Types */}
                      {q.type === 'text' && (
                        <div className="dc-field-wrap">
                          <input
                            type="text"
                            name={q.id}
                            placeholder={q.placeholder || tr("Votre réponse...","Your answer…")}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-input text-white text-sm sm:text-base py-3.5"
                          />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'textarea' && (
                        <div className="dc-field-wrap">
                          <textarea
                            rows={3}
                            name={q.id}
                            placeholder={q.placeholder || tr("Précisez votre besoin...","Describe your needs…")}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-textarea text-white text-sm sm:text-base py-3.5 resize-none"
                          />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'select' && (
                        <div className="dc-field-wrap relative">
                          <select
                            name={q.id}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-input appearance-none text-white text-sm sm:text-base py-3.5 pr-8 cursor-pointer"
                          >
                            <option value="" className="bg-[#1C2C46] text-white/50">{tr("Sélectionnez une option...","Choose an option…")}</option>
                            {q.options?.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#1C2C46] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#1D9878] absolute right-2 bottom-4 pointer-events-none" />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'radio' && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {q.options?.map((opt) => {
                            const isSelected = answers[q.id] === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleRadioSelect(q.id, opt)}
                                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                                  isSelected
                                    ? 'border-[#1D9878] bg-[#1D9878]/15 text-white font-semibold shadow-[0_0_15px_rgba(29,152,120,0.25)]'
                                    : 'border-white/20 bg-transparent text-[#B8C7DA] hover:border-white/50 hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-2.5 h-2.5 border transition-all duration-300 shrink-0 transform ${
                                    isSelected
                                      ? 'rotate-[135deg] bg-[#1D9878] border-[#1D9878] scale-110'
                                      : 'rotate-45 bg-transparent border-white/40'
                                  }`}
                                />
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {q.type === 'multiselect' && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {q.options?.map((opt) => {
                            const isSelected = Array.isArray(answers[q.id]) && answers[q.id].includes(opt);
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleMultiToggle(q.id, opt)}
                                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                                  isSelected
                                    ? 'border-[#1D9878] bg-[#1D9878]/15 text-white font-semibold shadow-[0_0_15px_rgba(29,152,120,0.25)]'
                                    : 'border-white/20 bg-transparent text-[#B8C7DA] hover:border-white/50 hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-2.5 h-2.5 border transition-all duration-300 shrink-0 transform ${
                                    isSelected
                                      ? 'rotate-[135deg] bg-[#1D9878] border-[#1D9878] scale-110'
                                      : 'rotate-45 bg-transparent border-white/40'
                                  }`}
                                />
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Error Alert */}
              {submitError && (
                <div data-ui="qf-error-alert" className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Bottom Navigation Actions */}
              <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  {currentStepIdx > 0 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      data-ui="qf-prev-btn"
                      className="px-3 sm:px-6 py-3 rounded-full border border-white/20 hover:border-white/40 text-xs font-semibold text-[#B8C7DA] hover:text-white transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{tr("Précédent","Back")}</span>
                    </button>
                  )}
                </div>

                <div className="hidden sm:block text-xs text-[#B8C7DA] font-light">
                  {tr("Questionnaire officiel","Project brief")} <strong className="text-white font-semibold">SALI DigiCom</strong>
                </div>

                <button
                  type="button"
                  onClick={currentStepIdx < totalSteps - 1 ? handleNext : handleSubmit}
                  disabled={isSubmitting}
                  data-ui={currentStepIdx < totalSteps - 1 ? "qf-next-btn" : "qf-submit-btn"}
                  className="px-3 sm:px-8 py-3.5 rounded-full bg-[#1D9878] hover:bg-[#167d63] text-xs font-bold uppercase tracking-wider text-white shadow-xl shadow-[#1D9878]/30 transition-all flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  {currentStepIdx < totalSteps - 1 ? (
                    <>
                      <span>{tr("Étape suivante","Next step")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : isSubmitting ? (
                    <span>{tr("Transmission en cours...","Sending…")}</span>
                  ) : (
                    <>
                      <span>{staticPreview?tr('Préparer le brief','Prepare brief'):tr('Envoyer la demande','Send request')}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const modalContent = (
    <div 
      data-ui="questionnaire-modal"
      data-modal-type={isStandalonePage ? "questionnaire-page" : "questionnaire-portal"}
      className={
        isStandalonePage
          ? "w-full max-w-4xl mx-auto py-6 sm:py-10 px-4 text-white"
          : "fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-[#0b1320]/90 backdrop-blur-xl animate-fade-in"
      }
      style={isStandalonePage ? {} : { zIndex: 120 }}
    >
      <div 
        className={
          isStandalonePage
            ? "w-full bg-[#1C2C46] border border-[#2A4365]/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-white relative font-['Montserrat',sans-serif]"
            : "w-full max-w-4xl max-h-[94vh] bg-[#1C2C46] border border-[#2A4365]/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-white relative font-['Montserrat',sans-serif]"
        }
        style={{
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7), 0 0 40px rgba(29, 152, 120, 0.15)'
        }}
      >
        {/* =====================================================================
            TOP BAR: LOGO, TABS, PROGRESS & CLOSE
           ===================================================================== */}
        <header className="px-5 py-4 border-b border-[#2A4365] bg-[#162338]/95 flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between gap-4">
            {/* Title & Brand */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1D9878]/15 border border-[#1D9878]/40 flex items-center justify-center text-[#1D9878]">
                {activeType === 'website' && <Globe className="w-4 h-4" />}
                {activeType === 'community' && <Share2 className="w-4 h-4" />}
                {activeType === 'branding' && <Sparkles className="w-4 h-4" />}
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1D9878]">
                  Questionnaire Stratégique
                </span>
                <h2 className="text-sm sm:text-base font-bold tracking-tight text-white leading-tight">
                  {activeType === 'website' && tr("Plateforme Web & E-Commerce","Website & e-commerce")}
                  {activeType === 'community' && 'Community Management & Social Ads'}
                  {activeType === 'branding' && 'Identité Visuelle & Charte Graphique'}
                </h2>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              data-ui="qf-close-btn"
              aria-label="Fermer le questionnaire"
              className="w-9 h-9 rounded-full bg-[#131F33] hover:bg-[#243757] border border-[#2A4365] flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Questionnaire Type Switcher Tabs */}
          {!submittedSuccess && (
            <div className="flex items-center gap-1.5 p-1 bg-[#111A2B] rounded-xl border border-[#243757] overflow-x-auto">
              <button
                type="button"
                onClick={() => handleTypeChange('website')}
                data-ui="tab-website"
                className={`flex-1 min-w-[120px] py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  activeType === 'website'
                    ? 'bg-[#1D9878] text-white shadow-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{tr("Site Web","Website")}</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('community')}
                data-ui="tab-community"
                className={`flex-1 min-w-[140px] py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  activeType === 'community'
                    ? 'bg-[#1D9878] text-white shadow-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Social Media</span>
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('branding')}
                data-ui="tab-branding"
                className={`flex-1 min-w-[120px] py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  activeType === 'branding'
                    ? 'bg-[#1D9878] text-white shadow-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Branding</span>
              </button>
            </div>
          )}

          {/* Stepper Progress Bar */}
          {!submittedSuccess && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-white/60">
                <span className="font-semibold text-white/90">
                  {tr("Étape","Step")} {currentStepIdx + 1 < 10 ? `0${currentStepIdx + 1}` : currentStepIdx + 1} / {totalSteps < 10 ? `0${totalSteps}` : totalSteps}
                </span>
                <span className="text-[#1D9878] font-bold">{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#111A2B] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#1D9878] to-[#2FD1A6] rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </header>

        {/* =====================================================================
            BODY: SCROLLABLE QUESTIONS CONTENT (MAX 3-4 QUESTIONS PER STEP)
           ===================================================================== */}
        <div 
          ref={containerRef}
          data-ui="qf-scroll-body"
          className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6"
        >
          {submittedSuccess ? (
            /* SUCCESS STATE */
            <div data-ui="qf-success-state" className="py-10 px-4 text-center space-y-5 animate-fade-in max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-[#1D9878]/20 border-2 border-[#1D9878] flex items-center justify-center mx-auto text-[#1D9878] shadow-lg shadow-[#1D9878]/20">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <span className="text-xs tracking-[0.2em] font-bold text-[#1D9878] uppercase">
                  {tr("Demande Transmise avec Succès","Request sent")}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {tr("Votre cahier des charges a bien été enregistré","We received your brief")}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {tr("Notre équipe stratégique SALI DigiCom analyse vos réponses. Un consultant senior vous contactera sous 24h ouvrées par téléphone ou WhatsApp pour cadrer la proposition technique et financière.","SALI DigiCom will review your answers and contact you by phone or WhatsApp to discuss your proposal.")}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#131F33] border border-[#243757] text-left text-xs space-y-2 text-white/80">
                <div className="flex items-center gap-2 font-semibold text-[#1D9878]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{tr("Nos engagements de confidentialité","Confidentiality")}</span>
                </div>
                <p className="text-white/60">
                  {tr("Toutes les informations transmises dans ce questionnaire demeurent strictement confidentielles et font l’objet d’un engagement de non-divulgation.","We treat all information in your brief as confidential.")}
                </p>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  data-ui="qf-finish-btn"
                  className="px-8 py-3 bg-[#1D9878] hover:bg-[#167d63] text-white font-bold rounded-xl shadow-lg shadow-[#1D9878]/30 transition-all text-sm"
                >
                  {tr("Retour au site SALI DigiCom","Back to SALI DigiCom")}
                </button>
              </div>
            </div>
          ) : (
            /* QUESTIONS STEP */
            <div data-ui="qf-step-container" className="space-y-6 max-w-3xl mx-auto">
              {/* Step Header */}
              <div className="space-y-1 pb-2 border-b border-[#243757]/60">
                <div className="text-[11px] font-bold tracking-widest text-[#1D9878] uppercase">
                  {tr("Partie","Part")} {currentStep.stepIndex} : {currentStep.title}
                </div>
                <p className="text-xs sm:text-sm text-white/60">
                  {currentStep.subtitle}
                </p>
              </div>

              {/* Questions List (Strictly 3-4 questions, Minimalist Landing Page Form Style) */}
              <div data-ui="questions-group" className="space-y-8">
                {currentStep.questions.map((q, qIndex) => {
                  return (
                    <div 
                      key={q.id}
                      data-ui="question-item"
                      data-question-id={q.id}
                      className="space-y-2 group"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <label className="text-xs sm:text-sm font-semibold tracking-wide text-[#B8C7DA] group-focus-within:text-[#1D9878] transition-colors leading-snug flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#131F33] border border-[#1D9878]/40 text-[#1D9878] text-[10px] flex items-center justify-center font-bold shrink-0">
                            {qIndex + 1}
                          </span>
                          <span>
                            {q.label}
                            {q.required && <span className="text-[#1D9878] ml-1">*</span>}
                          </span>
                        </label>
                      </div>

                      {/* Input Types */}
                      {q.type === 'text' && (
                        <div className="dc-field-wrap">
                          <input
                            type="text"
                            name={q.id}
                            placeholder={q.placeholder || tr("Votre réponse...","Your answer…")}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-input text-white text-sm sm:text-base py-3"
                          />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'textarea' && (
                        <div className="dc-field-wrap">
                          <textarea
                            rows={3}
                            name={q.id}
                            placeholder={q.placeholder || tr("Précisez votre besoin...","Describe your needs…")}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-textarea text-white text-sm sm:text-base py-3 resize-none"
                          />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'select' && (
                        <div className="dc-field-wrap relative">
                          <select
                            name={q.id}
                            value={answers[q.id] || ''}
                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                            className="dc-input appearance-none text-white text-sm sm:text-base py-3 pr-8 cursor-pointer"
                          >
                            <option value="" className="bg-[#1C2C46] text-white/50">{tr("Sélectionnez une option...","Choose an option…")}</option>
                            {q.options?.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#1C2C46] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#1D9878] absolute right-2 bottom-4 pointer-events-none" />
                          <span className="dc-field-focus-line" aria-hidden="true" />
                        </div>
                      )}

                      {q.type === 'radio' && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {q.options?.map((opt) => {
                            const isSelected = answers[q.id] === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleRadioSelect(q.id, opt)}
                                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                                  isSelected
                                    ? 'border-[#1D9878] bg-[#1D9878]/15 text-white font-semibold shadow-[0_0_15px_rgba(29,152,120,0.25)]'
                                    : 'border-white/20 bg-transparent text-[#B8C7DA] hover:border-white/50 hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-2.5 h-2.5 border transition-all duration-300 shrink-0 transform ${
                                    isSelected
                                      ? 'rotate-[135deg] bg-[#1D9878] border-[#1D9878] scale-110'
                                      : 'rotate-45 bg-transparent border-white/40'
                                  }`}
                                />
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {q.type === 'multiselect' && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {q.options?.map((opt) => {
                            const isSelected = Array.isArray(answers[q.id]) && answers[q.id].includes(opt);
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleMultiToggle(q.id, opt)}
                                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                                  isSelected
                                    ? 'border-[#1D9878] bg-[#1D9878]/15 text-white font-semibold shadow-[0_0_15px_rgba(29,152,120,0.25)]'
                                    : 'border-white/20 bg-transparent text-[#B8C7DA] hover:border-white/50 hover:text-white'
                                }`}
                              >
                                <span
                                  className={`w-2.5 h-2.5 border transition-all duration-300 shrink-0 transform ${
                                    isSelected
                                      ? 'rotate-[135deg] bg-[#1D9878] border-[#1D9878] scale-110'
                                      : 'rotate-45 bg-transparent border-white/40'
                                  }`}
                                />
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Error Alert */}
              {submitError && (
                <div data-ui="qf-error-alert" className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* =====================================================================
            BOTTOM BAR: PREV / NEXT NAVIGATION
           ===================================================================== */}
        {!submittedSuccess && (
          <footer className="px-5 py-4 border-t border-[#2A4365] bg-[#162338]/95 flex items-center justify-between gap-3 shrink-0">
            {/* Prev Button */}
            <div>
              {currentStepIdx > 0 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  data-ui="qf-prev-btn"
                  className="px-4 py-2.5 rounded-xl bg-[#131F33] hover:bg-[#243757] border border-[#2A4365] text-xs font-semibold text-white/80 hover:text-white transition-colors flex items-center gap-2"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{tr("Précédent","Back")}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/5 text-xs font-semibold text-white/50 hover:text-white transition-colors"
                >
                  Annuler
                </button>
              )}
            </div>

            {/* Step Counter Indicator */}
            <div className="hidden sm:block text-[11px] text-white/50">
              Questionnaire interactif <strong className="text-white/80">SALI DigiCom</strong>
            </div>

            {/* Next / Submit Button */}
            <div>
              {currentStepIdx < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  data-ui="qf-next-btn"
                  className="px-5 py-2.5 rounded-xl bg-[#1D9878] hover:bg-[#167d63] text-xs font-bold text-white shadow-md shadow-[#1D9878]/25 transition-all flex items-center gap-2"
                >
                  <span>{tr("Étape suivante","Next step")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  data-ui="qf-submit-btn"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#1D9878] to-[#2FD1A6] hover:opacity-90 text-xs font-bold text-white shadow-lg shadow-[#1D9878]/30 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>{tr("Transmission en cours...","Sending…")}</span>
                  ) : (
                    <>
                      <span>Transmettre mon cahier des charges</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </footer>
        )}
      </div>
    </div>
  );

  if (isStandalonePage) {
    return modalContent;
  }

  // Use createPortal to mount on document.body, avoiding any stacking context conflict
  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}

