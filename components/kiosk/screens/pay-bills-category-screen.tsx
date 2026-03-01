'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { HeaderBar } from '../header-bar';
import { CreditCard, Receipt, Home, FileText, Briefcase } from 'lucide-react';

export const PayBillsCategoryScreen: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();

  const deptColors: Record<string, string> = {
    electricity: '#1E90FF',
    water: '#0047AB',
    gas: '#FF8C00',
    waste_management: '#DC143C',
    municipal: '#228B22',
  };

  const deptLabels: Record<string, string> = {
    electricity: 'Electricity',
    water: 'Water',
    gas: 'Gas',
    waste_management: 'Waste Management',
    municipal: 'Municipal',
  };

  const department = formData.department || 'electricity';
  const deptColor = deptColors[department] || '#0A1F44';
  const deptLabel = deptLabels[department] || 'Bill Payment';

  const getCategoriesByDept = () => {
    if (department === 'municipal') {
      return [
        { key: 'property-tax', label: 'Property Tax', icon: Home },
        { key: 'building-approval', label: 'Building / Plan Approval', icon: FileText },
        { key: 'trade-license', label: 'Trade License', icon: Briefcase },
      ];
    }
    return [
      { key: 'bill-payment', label: 'Bill Payment', icon: CreditCard },
      { key: 'check-receipt', label: 'Check Receipt', icon: Receipt },
    ];
  };

  const categories = getCategoriesByDept();

  const handleCategorySelect = (categoryKey: string) => {
    setFormData('billCategory', categoryKey);
    // Both go to consumer ID entry; the logic for bill payment vs check receipt is determined by billCategory
    navigate('pay-bills-step1');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`Pay Bills - ${deptLabel}`} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        {categories.length === 3 ? (
          // Exactly 3 cards: render in single row
          <div className="flex justify-center gap-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  onClick={() => handleCategorySelect(cat.key)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{ borderColor: deptColor }}
                >
                  <Icon className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: deptColor }} />
                  <div className="text-2xl font-bold text-center text-balance" style={{ color: deptColor }}>
                    {cat.label}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          // 2 or other card counts
          <div className="grid grid-cols-2 gap-8">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  onClick={() => handleCategorySelect(cat.key)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{ borderColor: deptColor }}
                >
                  <Icon className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: deptColor }} />
                  <div className="text-2xl font-bold text-center text-balance" style={{ color: deptColor }}>
                    {cat.label}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
