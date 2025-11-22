import fr from './fr';

// Configuration de l'internationalisation
const i18n = {
  fr,
  // Ajoutez d'autres langues ici si nécessaire
  // en: require('./en'),
  // es: require('./es'),
  
  // Langue par défaut
  defaultLanguage: 'fr',
  
  // Fonction pour changer de langue
  setLanguage: (lang) => {
    if (i18n[lang]) {
      i18n.currentLanguage = lang;
      document.documentElement.lang = lang;
      localStorage.setItem('userLanguage', lang);
    }
  },
  
  // Initialisation
  init: () => {
    // Récupérer la langue depuis le stockage local ou le navigateur
    const savedLanguage = localStorage.getItem('userLanguage');
    const browserLanguage = navigator.language.split('-')[0];
    
    if (savedLanguage && i18n[savedLanguage]) {
      i18n.setLanguage(savedLanguage);
    } else if (i18n[browserLanguage]) {
      i18n.setLanguage(browserLanguage);
    } else {
      i18n.setLanguage(i18n.defaultLanguage);
    }
  },
  
  // Fonction de traduction
  t: (key) => {
    const keys = key.split('.');
    let value = i18n[i18n.currentLanguage] || i18n[i18n.defaultLanguage];
    
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        console.warn(`Clé de traduction manquante: ${key}`);
        return key;
      }
    }
    
    return value;
  }
};

// Initialiser avec la langue par défaut
i18n.currentLanguage = i18n.defaultLanguage;

export default i18n;
