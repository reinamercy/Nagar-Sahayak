'use client';

import React, { useState } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { AlphanumericKeypad } from '../alphanumeric-keypad';
import { KioskButton } from '../kiosk-button';

const validateRefId = (id: string): boolean => {
  const refIdPattern = /^CR-\d{8}-\d{4}$/;
  return refIdPattern.test(id);
};

export const EscalationStep1: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [refId, setRefId] = useState('');
  const [error, setError] = useState('');

  const handleKeyPress = (char: string) => {
    if (char === 'CLEAR') {
      setRefId('');
      setError('');
    } else if (char === 'BACK') {
      setRefId(refId.slice(0, -1));
      setError('');
    } else {
      if (refId.length < 17) { // CR-YYYYMMDD-XXXX = 17 chars
        const newRefId = refId + char;
        setRefId(newRefId);
        setError('');
      }
    }
  };

  const isValidFormat = validateRefId(refId);

  const handleNext = () => {
    if (!refId.trim()) {
      setError(t('please_enter_ref_id'));
      return;
    }
    if (!isValidFormat) {
      setError('Format: CR-YYYYMMDD-XXXX (e.g., CR-20260226-9640)');
      return;
    }
    setFormData('escalationRefId', refId.toUpperCase());
    navigate('escalation-step2');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('escalation_step1_title')} showBack={true} />
      
      {/* Input Display Area */}
      <div className="flex-shrink-0 p-8 bg-gray-50 border-b-2 border-gray-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-sm text-gray-600 mb-3 font-semibold">{t('escalate_enter_ref_id')}</div>
          <div className="bg-white border-4 border-[#0A1F44] rounded-lg p-6 min-h-24 flex items-center justify-center">
            <div className="text-5xl font-bold text-[#0A1F44] tracking-wider font-mono text-center break-all">
              {refId || <span className="text-gray-400">CR-YYYYMMDD-XXXX</span>}
            </div>
          </div>
          {error && <div className="text-red-600 font-semibold text-base mt-3">{error}</div>}
        </div>
      </div>

      {/* Keypad */}
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="flex-1 flex flex-col justify-center items-center w-full max-w-3xl">
          <AlphanumericKeypad onKeyPress={handleKeyPress} />
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex-shrink-0 p-8 border-t-2 border-gray-200 flex gap-4 justify-center">
        <KioskButton onClick={handleNext} variant="primary" size="lg" disabled={!isValidFormat} className="px-16 py-6 text-2xl font-bold">
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

export const EscalationStep2: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  const reasons = [
    { key: 'no_response', label: t('escalation_no_response') },
    { key: 'safety_risk', label: t('escalation_safety_risk') },
    { key: 'repeated', label: t('escalation_repeated') },
  ];

  const handleReasonSelect = (reason: string) => {
    setSelectedReason(reason);
    setFormData('escalationReason', reason);
    navigate('escalation-step3');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('escalation_step2_title')} showBack={true} />
      
      {/* Content Area */}
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-center">
          <div className="text-2xl text-gray-700 font-semibold">{t('escalate_choose_reason')}</div>
        </div>
        <div className="flex flex-col gap-6 w-full max-w-2xl flex-1 justify-center">
          {reasons.map((reason, idx) => (
            <button
              key={idx}
              onClick={() => handleReasonSelect(reason.key)}
              className="flex items-center justify-center w-full h-24 bg-white rounded-xl border-4 border-[#0A1F44] transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg"
            >
              <span className="text-2xl font-bold text-[#0A1F44] text-center">{reason.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const EscalationStep3: React.FC = () => {
  const { goHome } = useKiosk();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('escalation_step3_title')} showBack={false} />
      
      {/* Confirmation Content */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-hidden">
        <div className="bg-green-50 rounded-2xl p-12 max-w-2xl w-full text-center border-4 border-green-600">
          <div className="text-7xl mb-6 text-green-600">✓</div>
          <h2 className="text-4xl font-bold text-green-600 mb-4">{t('escalation_submitted')}</h2>
          <p className="text-2xl text-gray-700 mb-8">{t('escalation_sms_sent')}</p>
          <KioskButton onClick={goHome} variant="primary" size="lg" className="px-16 py-6 text-2xl font-bold w-full">
            {t('done')}
          </KioskButton>
        </div>
      </div>
    </div>
  );
};
