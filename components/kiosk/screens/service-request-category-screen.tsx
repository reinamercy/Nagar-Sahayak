'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { 
  Plug, 
  Wrench, 
  ArrowUp, 
  Droplet, 
  Truck, 
  Shield, 
  Trash2, 
  Box, 
  Wind,
  FileText,
  DollarSign
} from 'lucide-react';

const categoryMap: Record<string, string[]> = {
  electricity: ['new_connection', 'meter_replacement', 'load_change_upgrade'],
  water: ['new_connection', 'pipe_repair_request', 'tanker_request_emergency'],
  gas: ['new_connection', 'refill_booking_issue', 'safety_inspection_request'],
  waste_management: ['new_bin_request', 'bulk_pickup_request', 'dumping_cleanup_request'],
  municipal: ['new_certificate_request', 'property_tax_assistance'],
};

export const ServiceRequestCategoryScreen: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  
  const department = formData.department || '';
  const categories = categoryMap[department] || [];
  
  const getDepartmentColor = (dept: string): string => {
    const colors: Record<string, string> = {
      electricity: '#1E90FF',
      water: '#0047AB',
      gas: '#FF8C00',
      waste_management: '#DC143C',
      municipal: '#8B6F47',
    };
    return colors[dept] || '#0A1F44';
  };

  const getCategoryIcon = (categoryKey: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      new_connection: <Plug size={48} />,
      meter_replacement: <Wrench size={48} />,
      load_change_upgrade: <ArrowUp size={48} />,
      pipe_repair_request: <Droplet size={48} />,
      tanker_request_emergency: <Truck size={48} />,
      safety_inspection_request: <Shield size={48} />,
      new_bin_request: <Trash2 size={48} />,
      bulk_pickup_request: <Box size={48} />,
      dumping_cleanup_request: <Wind size={48} />,
      refill_booking_issue: <Plug size={48} />,
      new_certificate_request: <FileText size={48} />,
      property_tax_assistance: <DollarSign size={48} />,
    };
    return iconMap[categoryKey] || null;
  };

  const handleCategorySelect = (categoryKey: string) => {
    setFormData('categoryKey', categoryKey);
    setFormData('category', t(categoryKey));
    navigate('service-request-step1');
  };

  const color = getDepartmentColor(department);

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t(department)}`} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Row 1: First 3 items */}
          <div className="grid grid-cols-3 gap-8">
            {categories.slice(0, 3).map((categoryKey, idx) => (
              <button
                key={idx}
                onClick={() => handleCategorySelect(categoryKey)}
                className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4"
                style={{
                  borderColor: color,
                }}
              >
                <div style={{ color }}>
                  {getCategoryIcon(categoryKey)}
                </div>
                <div className="text-2xl font-bold text-center text-balance" style={{ color }}>
                  {t(categoryKey)}
                </div>
              </button>
            ))}
          </div>
          
          {/* Row 2: Remaining items, centered */}
          {categories.length > 3 && (
            <div className="flex justify-center gap-8">
              {categories.slice(3).map((categoryKey, idx) => (
                <button
                  key={idx + 3}
                  onClick={() => handleCategorySelect(categoryKey)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4"
                  style={{
                    borderColor: color,
                  }}
                >
                  <div style={{ color }}>
                    {getCategoryIcon(categoryKey)}
                  </div>
                  <div className="text-2xl font-bold text-center text-balance" style={{ color }}>
                    {t(categoryKey)}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
