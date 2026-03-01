'use client';

import React, { useState, useEffect } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { KioskButton } from '../kiosk-button';
import type { Language } from '@/lib/translations';
import Image from 'next/image';

const WelcomeScreenContent: React.FC = () => {
  const { navigate } = useKiosk();
  const languageContext = useLanguage();
  const [autoLanguage, setAutoLanguage] = useState<Language>(languageContext.language || 'en');
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const languageCycle: Language[] = ['en', 'hi', 'ta', 'te'];

  // Auto-cycle language every 5 seconds on welcome screen
  useEffect(() => {
    if (isUserInteracting) return;

    const interval = setInterval(() => {
      setAutoLanguage((prev) => {
        const currentIndex = languageCycle.indexOf(prev);
        const nextIndex = (currentIndex + 1) % languageCycle.length;
        return languageCycle[nextIndex];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isUserInteracting]);

  // Update actual language when autoLanguage changes
  useEffect(() => {
    if (!isUserInteracting) {
      languageContext.setLanguage(autoLanguage);
    }
  }, [autoLanguage, languageContext, isUserInteracting]);

  const handleLanguageChange = (lang: Language) => {
    setAutoLanguage(lang);
    setIsUserInteracting(true);
  };

  const handleGetStarted = () => {
    setIsUserInteracting(true);
    navigate('core-services');
  };

  const getLanguageLabel = (lang: Language): string => {
    const labels: Record<Language, string> = {
      en: 'English',
      hi: 'हिन्दी',
      ta: 'தமிழ்',
      te: 'తెలుగు',
      kn: 'ಕನ್ನಡ',
      ml: 'മലയാളം',
      bn: 'বাংলা',
      mr: 'मराठी',
      gu: 'ગુજરાતી',
      pa: 'ਪੰਜਾਬੀ',
      ur: 'اردو',
      od: 'ଓଡିଆ',
    };
    return labels[lang];
  };

  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen bg-white text-gray-900">
      {/* Language Selector - Top Right */}
      <div className="absolute top-8 right-8">
        <select
          value={autoLanguage}
          onChange={(e) => handleLanguageChange(e.target.value as Language)}
          className="px-6 py-3 border-2 border-[#0A1F44] rounded-lg text-lg font-semibold text-[#0A1F44] bg-white cursor-pointer hover:shadow-lg transition-shadow"
        >
          {languageCycle.map((lang) => (
            <option key={lang} value={lang}>
              {getLanguageLabel(lang)}
            </option>
          ))}
        </select>
      </div>

      <div className="text-center mb-12">
        <div className="mb-8 flex justify-center">
          <Image
            src="/nagar-sahayak-logo.png"
            alt="Nagar Sahayak Logo"
            width={400}
            height={400}
            priority
          />
        </div>
        <h1 className="text-5xl font-bold mb-6 text-[#0A1F44]">SUVIDHA</h1>
        <p className="text-4xl font-light text-gray-700">Service Access Kiosk</p>
        <p className="text-xl mt-8 text-gray-600">Government Services at Your Fingertips</p>
      </div>

      <KioskButton
        onClick={handleGetStarted}
        variant="accent"
        size="lg"
        className="px-20 py-7 text-4xl font-bold"
      >
        Get Started
      </KioskButton>

      <div className="absolute bottom-8 text-lg text-gray-500">
        Touch screen to begin
      </div>
    </div>
  );
};

export const WelcomeScreen: React.FC = () => {
  return <WelcomeScreenContent />;
};
