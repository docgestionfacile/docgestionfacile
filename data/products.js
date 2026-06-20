export const PRODUCTS = [
  // Comptabilité
  { id: 'compta-01', cat: 'compta', name: 'Tableau de trésorerie mensuel', desc: 'Suivi des entrées/sorties mois par mois. Format Excel prêt à l\'emploi.', price: 12, file: 'tresorerie-mensuelle.xlsx' },
  { id: 'compta-02', cat: 'compta', name: 'Livre de recettes auto-entrepreneur', desc: 'Conforme aux obligations légales, prêt à remplir.', price: 9, file: 'livre-recettes-ae.xlsx' },
  { id: 'compta-03', cat: 'compta', name: 'Tableau de suivi des dépenses', desc: 'Catégorisez et pilotez vos charges facilement.', price: 9, file: 'suivi-depenses.xlsx' },
  { id: 'compta-04', cat: 'compta', name: 'Bilan simplifié annuel', desc: 'Modèle de bilan comptable simplifié pour TPE.', price: 19, file: 'bilan-annuel.xlsx' },

  // Facturation
  { id: 'factu-01', cat: 'factu', name: 'Kit devis + facture conforme', desc: 'Mentions légales 2024 incluses. Format Word personnalisable.', price: 9, file: 'kit-devis-facture.docx' },
  { id: 'factu-02', cat: 'factu', name: 'Bon de commande professionnel', desc: 'Modèle complet avec conditions de vente.', price: 7, file: 'bon-commande.docx' },
  { id: 'factu-03', cat: 'factu', name: 'Note de frais', desc: 'Modèle de note de frais avec tableau récapitulatif.', price: 7, file: 'note-frais.xlsx' },

  // Social / RH
  { id: 'rh-01', cat: 'rh', name: 'Contrat CDI type', desc: 'Conforme au code du travail, toutes clauses incluses.', price: 19, file: 'contrat-cdi.docx' },
  { id: 'rh-02', cat: 'rh', name: 'Contrat CDD type', desc: 'Contrat à durée déterminée, motifs et clauses inclus.', price: 19, file: 'contrat-cdd.docx' },
  { id: 'rh-03', cat: 'rh', name: 'Fiche de paie simplifiée', desc: 'Calculez et éditez vos bulletins de salaire.', price: 15, file: 'fiche-paie.xlsx' },
  { id: 'rh-04', cat: 'rh', name: 'Registre du personnel', desc: 'Obligatoire dès le 1er salarié. Format Excel.', price: 9, file: 'registre-personnel.xlsx' },

  // Administratif
  { id: 'admin-01', cat: 'admin', name: 'Kit création d\'entreprise', desc: 'Checklist + modèles pour lancer votre activité.', price: 19, file: 'kit-creation-entreprise.pdf' },
  { id: 'admin-02', cat: 'admin', name: 'Modèle de CGV', desc: 'Conditions générales de vente adaptables à votre activité.', price: 12, file: 'cgv-modele.docx' },
  { id: 'admin-03', cat: 'admin', name: 'Règlement intérieur type', desc: 'Document obligatoire dès 50 salariés, adaptable.', price: 25, file: 'reglement-interieur.docx' },

  // SCI
  { id: 'sci-01', cat: 'sci', name: 'Statuts SCI — document seul', desc: 'Statuts vierges Word + PDF + notice d\'utilisation.', price: 9.90, file: 'statuts-sci.docx' },
  { id: 'sci-02', cat: 'sci', name: 'Kit SCI complet', desc: 'Statuts + pacte d\'associés + registre AG + guide étape par étape + checklist 20 points.', price: 49, file: 'kit-sci-complet.zip' },
  { id: 'sci-03', cat: 'sci', name: 'Pack SCI accompagnement', desc: 'Kit complet + statuts sur mesure + guide fiscalité + déclaration bénéficiaires + FAQ 30 questions.', price: 199, file: 'pack-sci-accompagnement.zip' },
  { id: 'sci-04', cat: 'sci', name: 'Pack SCI premium — clé en main', desc: 'Dossier greffe complet + rapport de gestion + suivi comptable + assistance 30 jours.', price: 390, file: 'pack-sci-premium.zip' },

  // Packs
  { id: 'pack-01', cat: 'pack', name: 'Pack micro-entrepreneur', desc: '18 documents essentiels pour lancer et gérer votre auto-entreprise.', price: 39, file: 'pack-micro-entrepreneur.zip' },
  { id: 'pack-02', cat: 'pack', name: 'Pack artisan complet', desc: 'Devis, contrats, social : tout ce qu\'il vous faut pour votre activité artisanale.', price: 49, file: 'pack-artisan.zip' },
  { id: 'pack-03', cat: 'pack', name: 'Pack PME essentiel', desc: 'RH, comptabilité, juridique : le kit complet pour les PME.', price: 59, file: 'pack-pme.zip' },
];

export const CATEGORIES = [
  { id: 'tous', label: 'Tous' },
  { id: 'compta', label: 'Comptabilité' },
  { id: 'factu', label: 'Facturation' },
  { id: 'rh', label: 'Social / RH' },
  { id: 'admin', label: 'Administratif' },
  { id: 'sci', label: 'Création SCI' },
  { id: 'pack', label: 'Packs' },
];

export const CAT_COLORS = {
  compta: { bg: '#E6F1FB', text: '#0C447C' },
  factu:  { bg: '#EAF3DE', text: '#27500A' },
  rh:     { bg: '#FAEEDA', text: '#633806' },
  admin:  { bg: '#EEEDFE', text: '#3C3489' },
  sci:    { bg: '#E1F5EE', text: '#085041' },
  pack:   { bg: '#FCEBEB', text: '#791F1F' },
};

export const CAT_LABELS = {
  compta: 'Comptabilité',
  factu:  'Facturation',
  rh:     'Social / RH',
  admin:  'Administratif',
  sci:    'SCI',
  pack:   'Pack',
};
