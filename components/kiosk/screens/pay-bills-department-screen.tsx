'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { HeaderBar } from '../header-bar';
import { Zap, Droplet, Flame, Trash2, Building2 } from 'lucide-react';

export const PayBillsDepartmentScreen: React.FC = () => {
  const { navigate, setFormData } = useKiosk();

  const departments = [
    { key: 'electricity', label: 'Electricity', icon: Zap, color: '#1E90FF' },
    { key: 'water', label: 'Water', icon: Droplet, color: '#0047AB' },
    { key: 'gas', label: 'Gas', icon: Flame, color: '#FF8C00' },
    { key: 'waste_management', label: 'Waste Management', icon: Trash2, color: '#DC143C' },
    { key: 'municipal', label: 'Municipal', icon: Building2, color: '#228B22' },
  ];

  const handleDepartmentSelect = (dept: string) => {
    setFormData('department', dept);
    navigate('pay-bills-category');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title="Pay Bills - Select Department" showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Row 1: First 3 items */}
          <div className="flex justify-center gap-8">
            {departments.slice(0, 3).map((dept) => {
              const Icon = dept.icon;
              return (
                <button
                  key={dept.key}
                  onClick={() => handleDepartmentSelect(dept.key)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{ borderColor: dept.color }}
                >
                  <Icon className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: dept.color }} />
                  <div className="text-2xl font-bold text-center text-balance" style={{ color: dept.color }}>
                    {dept.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Row 2: Remaining items, centered */}
          {departments.length > 3 && (
            <div className="flex justify-center gap-8">
              {departments.slice(3).map((dept) => {
                const Icon = dept.icon;
                return (
                  <button
                    key={dept.key}
                    onClick={() => handleDepartmentSelect(dept.key)}
                    className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                    style={{ borderColor: dept.color }}
                  >
                    <Icon className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color: dept.color }} />
                    <div className="text-2xl font-bold text-center text-balance" style={{ color: dept.color }}>
                      {dept.label}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
