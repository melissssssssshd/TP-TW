import { appConfig } from '../config/appConfig';
import { translations } from '../lang/translations';

class I18nService {
  constructor() {
    this.currentLanguage = appConfig.ui.language;
    this.translations = translations;
  }

  // Changer la langue courante
  setLanguage(lang) {
    if (this.translations[lang]) {
      this.currentLanguage = lang;
      // Ici, vous pourriez sauvegarder la préférence de langue
      localStorage.setItem('userLanguage', lang);
      return true;
    }
    return false;
  }

  // Obtenir une traduction
  t(key, params = {}) {
    const keys = key.split('.');
    let value = this.translations[this.currentLanguage] || this.translations['fr'];
    
    // Parcourir les clés imbriquées (ex: 'nav.home')
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        console.warn(`Missing translation for key: ${key}`);
        return key; // Retourne la clé si la traduction est manquante
      }
    }

    // Remplacer les paramètres dynamiques (ex: 'Hello {name}')
    if (typeof value === 'string') {
      return Object.keys(params).reduce(
        (str, param) => str.replace(`{${param}}`, params[param]),
        value
      );
    }

    return value;
  }

  // Obtenir la langue courante
  getCurrentLanguage() {
    return this.currentLanguage;
  }

  // Obtenir la liste des langues disponibles
  getAvailableLanguages() {
    return Object.keys(this.translations).map(lang => ({
      code: lang,
      ...this.translations[lang]._meta
    }));
  }
}

export const i18n = new I18nService();

export function t(key, params) {
  return i18n.t(key, params);
}

export default i18n;
