'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { KioskButton } from './kiosk-button';
import { Language, languageNames } from '@/lib/translations';
import { ChevronDown } from 'lucide-react';

interface HeaderBarProps {
  title: string;
  showBack?: boolean;
  showHome?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  showBack = false,
  showHome = true,
}) => {
  const { goBack, goHome } = useKiosk();
  const { language, setLanguage, t } = useLanguage();
  const [showLanguageMenu, setShowLanguageMenu] = React.useState(false);

  const languages: Language[] = ['en', 'hi', 'ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa', 'ur', 'od'];

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setShowLanguageMenu(false);
  };

  return (
    <div className="bg-[#0A1F44] text-white px-8 py-4 flex items-center justify-between relative">
      <div className="flex gap-4">
        {showBack && (
          <KioskButton onClick={goBack} variant="secondary" size="sm">
            {t('back')}
          </KioskButton>
        )}
      </div>
      <h1 className="text-4xl font-bold flex-1 text-center">{title}</h1>
      <div className="flex gap-4 items-center">
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="bg-white text-[#0A1F44] px-4 py-2 rounded-lg font-semibold text-lg flex items-center gap-2 hover:bg-gray-100 active:scale-95 transition-all"
          >
            {languageNames[language]}
            <ChevronDown size={20} />
          </button>
          
          {showLanguageMenu && (
            <div className="absolute top-full right-0 mt-2 bg-white text-[#0A1F44] rounded-lg shadow-xl z-50 overflow-hidden">
              <div className="grid grid-cols-2 gap-0 p-2 max-h-96 overflow-y-auto w-56">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleLanguageSelect(lang)}
                    className={`px-3 py-2 text-left font-semibold rounded transition-all ${
                      language === lang
                        ? 'bg-[#0A1F44] text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {languageNames[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {showHome && (
          <KioskButton onClick={goHome} variant="secondary" size="sm">
            {t('home')}
          </KioskButton>
        )}
      </div>
    </div>
  );
};
