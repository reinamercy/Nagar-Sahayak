'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { Tag, Smartphone } from 'lucide-react';

export const TrackComplaintCategoryScreen: React.FC = () => {
  const { navigate, setFormData } = useKiosk();
  const { t } = useLanguage();
  
  const trackOptions = [
    { key: 'track_by_reference', icon: Tag },
    { key: 'track_by_mobile', icon: Smartphone },
  ];

  const handleOptionSelect = (option: string) => {
    setFormData('trackOption', option);
    if (option === 'track_by_mobile') {
      navigate('track-complaint-step1-mobile');
    } else {
      navigate('track-complaint-step1');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('track_complaint')}`} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="grid grid-cols-2 gap-8">
          {trackOptions.map((option, idx) => {
            const IconComponent = option.icon;
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option.key)}
                className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4"
                style={{
                  borderColor: '#20B2AA',
                }}
              >
                <IconComponent className="w-16 h-16" style={{ color: '#20B2AA' }} />
                <div className="text-lg font-bold text-center text-balance" style={{ color: '#20B2AA' }}>
                  {t(option.key)}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
