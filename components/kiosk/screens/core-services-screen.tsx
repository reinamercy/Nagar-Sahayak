'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { CreditCard, AlertCircle, Search, Wrench, Phone } from 'lucide-react';

const services = [
  {
    id: 'pay-bills',
    titleKey: 'pay_bills',
    descriptionKey: 'electricity_water_gas',
    icon: CreditCard,
    color: '#4169E1', // Royal Blue
  },
  {
    id: 'register-complaint',
    titleKey: 'register_complaint',
    descriptionKey: 'report_issue',
    icon: AlertCircle,
    color: '#DC143C', // Red
  },
  {
    id: 'track-complaint',
    titleKey: 'track_complaint',
    descriptionKey: 'check_status',
    icon: Search,
    color: '#20B2AA', // Teal
  },
  {
    id: 'service-request',
    titleKey: 'service_request',
    descriptionKey: 'new_connection_upgrade',
    icon: Wrench,
    color: '#9370DB', // Purple
  },
  {
    id: 'help-support',
    titleKey: 'help_support',
    descriptionKey: 'get_assistance',
    icon: Phone,
    color: '#FF8C00', // Orange
  },
];

export const CoreServicesScreen: React.FC = () => {
  const { navigate } = useKiosk();
  const { t } = useLanguage();

  const handleServiceClick = (serviceId: string) => {
    switch (serviceId) {
      case 'pay-bills':
        navigate('pay-bills-department');
        break;
      case 'register-complaint':
        navigate('complaint-department');
        break;
      case 'track-complaint':
        navigate('track-complaint-department');
        break;
      case 'service-request':
        navigate('service-request-department');
        break;
      case 'help-support':
        navigate('help-support-department');
        break;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('select_service')} showHome={true} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center w-full overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Top 3 cards */}
          <div className="grid grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => {
              const IconComponent = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => handleServiceClick(service.id)}
                  className="flex flex-col items-center justify-center text-center h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{
                    borderColor: service.color,
                  }}
                >
                  <IconComponent className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: service.color }} />
                  <div className="text-2xl font-bold mb-2 text-balance" style={{ color: service.color }}>{t(service.titleKey)}</div>
                  <div className="text-base text-gray-600 text-pretty">{t(service.descriptionKey)}</div>
                </button>
              );
            })}
          </div>
          
          {/* Bottom 2 cards - centered */}
          <div className="flex justify-center gap-8">
            <div className="grid grid-cols-2 gap-8">
              {services.slice(3, 5).map((service) => {
                const IconComponent = service.icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => handleServiceClick(service.id)}
                    className="flex flex-col items-center justify-center text-center h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                    style={{
                      borderColor: service.color,
                    }}
                  >
                    <IconComponent className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: service.color }} />
                    <div className="text-2xl font-bold mb-2 text-balance" style={{ color: service.color }}>{t(service.titleKey)}</div>
                    <div className="text-base text-gray-600 text-pretty">{t(service.descriptionKey)}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
