'use client';

import React, { useState } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { HelpCircle, Phone, AlertCircle, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

// FAQ Accordion Component
const FAQAccordion: React.FC<{ title: string; answer: string; isOpen: boolean; onToggle: () => void }> = ({ title, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-300 py-3">
      <button onClick={onToggle} className="w-full flex justify-between items-center text-base font-semibold text-[#0A1F44] hover:text-orange-500">
        <span className="text-left">{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="mt-2 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{answer}</div>}
    </div>
  );
};

// FAQ Modal
const FAQModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: t('how_to_pay_bill'),
      answer: `Tap Pay Bills.
Choose the department (Electricity/Water/Gas/Waste).
Enter your Consumer ID and registered mobile number.
Verify OTP and complete payment.
You will see a success screen and SMS receipt confirmation.`
    },
    {
      question: t('how_to_register_complaint'),
      answer: `Tap Register Complaint.
Select Department → Category → Subcategory.
Enter your 10-digit mobile number.
Review and Submit.
Save the Reference ID shown for tracking.`
    },
    {
      question: t('how_to_track_complaint'),
      answer: `Tap Track Complaint.
Choose Track by Reference ID or Track by Mobile Number.
Enter the details using the on-screen keyboard.
The latest status will be shown as Submitted / In Review / Assigned / Resolved.`
    },
    {
      question: t('how_to_get_receipt'),
      answer: `Tap Pay Bills → choose department.
Select Check Receipt.
Enter your Consumer ID.
Receipt details will be shown and an SMS confirmation will appear.`
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl flex flex-col max-h-[90vh]">
        <h2 className="text-2xl font-bold text-[#0A1F44] mb-4 flex-shrink-0">{t('faq')}</h2>
        <div className="overflow-y-auto flex-1 pr-2">
          {faqs.map((faq, idx) => (
            <FAQAccordion key={idx} title={faq.question} answer={faq.answer} isOpen={openFAQ === idx} onToggle={() => setOpenFAQ(openFAQ === idx ? null : idx)} />
          ))}
        </div>
        <button onClick={onClose} className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg text-lg font-bold hover:bg-orange-600 flex-shrink-0">
          {t('close')}
        </button>
      </div>
    </div>
  );
};

// Call Support Modal
const CallSupportModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-12 max-w-2xl w-full text-center shadow-2xl">
        <h2 className="text-4xl font-bold text-[#0A1F44] mb-8">{t('call_support_title')}</h2>
        <div className="text-2xl text-gray-700 mb-8 font-semibold">{t('helpline_number')}</div>
        <div className="text-lg text-gray-600 mb-10">{t('helpline_hours')}</div>
        <div className="flex gap-6 justify-center">
          <button className="flex-1 bg-green-500 text-white py-4 rounded-lg text-2xl font-bold hover:bg-green-600">{t('call_now')}</button>
          <button onClick={onClose} className="flex-1 bg-gray-500 text-white py-4 rounded-lg text-2xl font-bold hover:bg-gray-600">
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};

// Emergency Modal
const EmergencyModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-12 max-w-2xl w-full text-center shadow-2xl border-4 border-red-600">
        <h2 className="text-4xl font-bold text-red-600 mb-8">{t('emergency_services')}</h2>
        <div className="text-2xl text-gray-700 mb-6 font-semibold">{t('emergency_number')}</div>
        <div className="text-lg text-gray-600 mb-10">{t('emergency_call_message')}</div>
        <div className="flex gap-6 justify-center">
          <button className="flex-1 bg-red-600 text-white py-4 rounded-lg text-2xl font-bold hover:bg-red-700">{t('call_112')}</button>
          <button onClick={onClose} className="flex-1 bg-gray-500 text-white py-4 rounded-lg text-2xl font-bold hover:bg-gray-600">
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Help Support Screen
export const HelpSupportScreen: React.FC = () => {
  const { navigate } = useKiosk();
  const { t } = useLanguage();
  const [activeModal, setActiveModal] = useState<'faq' | 'call' | 'emergency' | null>(null);

  const cards = [
    {
      icon: HelpCircle,
      title: t('faq'),
      subtitle: t('faq_card_subtitle'),
      hints: [t('faq_bill_help'), t('faq_complaint_help'), t('faq_service_help')],
      action: () => setActiveModal('faq'),
      color: '#0A1F44',
    },
    {
      icon: Phone,
      title: t('call_support'),
      subtitle: t('call_support_subtitle'),
      hints: [t('helpline_number'), t('helpline_hours'), t('call_now')],
      action: () => setActiveModal('call'),
      color: '#0A1F44',
    },
    {
      icon: AlertCircle,
      title: t('emergency'),
      subtitle: t('emergency_card_subtitle'),
      hints: [t('emergency_gas_leak'), t('emergency_live_wire'), t('emergency_water_flood')],
      action: () => setActiveModal('emergency'),
      color: '#FF0000',
    },
    {
      icon: TrendingUp,
      title: t('escalate_issue'),
      subtitle: t('escalate_card_subtitle'),
      hints: [t('escalate_enter_ref_id'), t('escalate_choose_reason'), t('escalate_submit')],
      action: () => navigate('escalation-step1'),
      color: '#0A1F44',
    },
  ];

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('help_support')} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Top row: first 2 cards */}
          <div className="grid grid-cols-2 gap-8">
            {cards.slice(0, 2).map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <button
                  key={idx}
                  onClick={card.action}
                  className="flex flex-col items-center justify-between w-72 h-80 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg p-6"
                  style={{ borderColor: card.color }}
                >
                  <IconComponent size={56} style={{ color: card.color }} className="mb-2" />
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-balance" style={{ color: card.color }}>
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 font-semibold">{card.subtitle}</p>
                  </div>
                  <div className="text-xs text-gray-600 text-center space-y-1">
                    {card.hints.map((hint, i) => (
                      <div key={i}>{hint}</div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom row: remaining 2 cards */}
          <div className="grid grid-cols-2 gap-8">
            {cards.slice(2).map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <button
                  key={idx + 2}
                  onClick={card.action}
                  className="flex flex-col items-center justify-between w-72 h-80 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg p-6"
                  style={{ borderColor: card.color }}
                >
                  <IconComponent size={56} style={{ color: card.color }} className="mb-2" />
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-balance" style={{ color: card.color }}>
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 font-semibold">{card.subtitle}</p>
                  </div>
                  <div className="text-xs text-gray-600 text-center space-y-1">
                    {card.hints.map((hint, i) => (
                      <div key={i}>{hint}</div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'faq' && <FAQModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'call' && <CallSupportModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'emergency' && <EmergencyModal onClose={() => setActiveModal(null)} />}
    </div>
  );
};
