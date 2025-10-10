import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json'
import ar from './arabic.json'
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar }, 
    },
    lng: 'en',
    fallbackLng: 'en', 
    interpolation: {
      escapeValue: false, 
    },

    direction: (lng) => (lng === 'ar' ? 'rtl' : 'ltr'),
  });
export default i18n;
