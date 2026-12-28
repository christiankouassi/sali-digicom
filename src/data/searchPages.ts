export const searchPages:Record<string,[string,string]>={
 '':['Agence de marketing et communication digitale','Découvrez SALI DigiCom, nos sites web, identités de marque, campagnes sur les réseaux sociaux, automatisations et cartes de visite digitales.'],
 'projets':['Réalisations et études de cas','Explorez les projets de SALI DigiCom et découvrez les choix de conception derrière chaque réalisation.'],
 'services/web':['Création de sites web et développement','Site vitrine, boutique ou application web. Découvrez nos projets pour Gueliz Properties et SALI Commodities et présentez-nous votre besoin.'],
 'services/branding':['Identité visuelle et création de logo','Du logo au guide de marque, découvrez comment SALI DigiCom construit une identité cohérente sur vos supports.'],
 'services/social-media':['Community management et réseaux sociaux','Stratégie éditoriale, création de contenus, animation et campagnes. Découvrez nos publications pour Axeon Media et CAP’ASSUR.'],
 'services/ia-solutions':['IA et automatisation WhatsApp','Découvrez comment un assistant WhatsApp accompagne les demandes de devis chez Imtiaz Taamine et présentez-nous votre projet.'],
 'services/popcard':['Pop Card, carte de visite digitale','Créez une carte de visite digitale aux couleurs de votre entreprise, partagez votre profil et mettez à jour vos coordonnées.'],
 ...Object.fromEntries(Object.entries({'cap-investment-solutions':'CAP Investment Solutions','gueliz-properties':'Gueliz Properties','imtiaz-taamine':'Imtiaz Taamine','sali-commodities':'SALI Commodities','axeon-media':'Axeon Media','cap-assur':'CAP’ASSUR','popcard':'Pop Card'}).map(([key,name])=>['projet/'+key,[name,'Découvrez le projet '+name+', les visuels et les choix de conception de SALI DigiCom.'] as [string,string]]))
};
