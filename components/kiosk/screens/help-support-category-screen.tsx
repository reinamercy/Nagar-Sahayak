'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';

export const HelpSupportCategoryScreen: React.FC = () => {
  const { navigate, setFormData } = useKiosk();
  const { t } = useLanguage();
  
  const helpOptions = [
    { key: 'faq', label: 'FAQ' },
    { key: 'call_support', label: 'Call Support' },
    { key: 'report_emergency', label: 'Report Emergency' },
    { key: 'escalate_issue', label: 'Escalate Issue' },
  ];

  const handleOptionSelect = (option: string) => {
    setFormData('helpOption', option);
    navigate('help-support');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('help_support')}`} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {helpOptions.length === 3 ? (
            // Exactly 3 cards: render in single row
            <div className="flex justify-center gap-8">
              {helpOptions.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(option.key)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{
                    borderColor: '#FF8C00',
                  }}
                >
                  <div className="text-2xl font-bold text-center text-balance" style={{ color: '#FF8C00' }}>
                    {option.label}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <>
              {/* Top row: first 2 */}
              {helpOptions.length >= 2 && (
                <div className="grid grid-cols-2 gap-8">
                  {helpOptions.slice(0, 2).map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option.key)}
                      className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                      style={{
                        borderColor: '#FF8C00',
                      }}
                    >
                      <div className="text-2xl font-bold text-center text-balance" style={{ color: '#FF8C00' }}>
                        {option.label}
                      </div>
                    </button>
                  ))}
                </div>
              )}
              
              {/* Bottom row: remaining, centered */}
              {helpOptions.length > 2 && (
                <div className="flex justify-center gap-8">
                  {helpOptions.slice(2).map((option, idx) => (
                    <button
                      key={idx + 2}
                      onClick={() => handleOptionSelect(option.key)}
                      className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                      style={{
                        borderColor: '#FF8C00',
                      }}
                    >
                      <div className="text-2xl font-bold text-center text-balance" style={{ color: '#FF8C00' }}>
                        {option.label}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
