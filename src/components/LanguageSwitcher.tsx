import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLanguage = i18n.language === 'tr' ? 'en' : 'tr';
    i18n.changeLanguage(newLanguage);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-white border-2 border-orange-600 text-gray-700 hover:bg-orange-50 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
    >
      <span className={i18n.language === 'tr' ? 'text-orange-600 font-bold' : 'text-gray-400'}>
        TR
      </span>
      <span className="text-gray-300">|</span>
      <span className={i18n.language === 'en' ? 'text-orange-600 font-bold' : 'text-gray-400'}>
        EN
      </span>
    </button>
  );
};

export default LanguageSwitcher;