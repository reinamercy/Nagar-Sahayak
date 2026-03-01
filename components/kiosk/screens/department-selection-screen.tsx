'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { Zap, Droplet, Flame, Trash2, Building } from 'lucide-react';

interface DepartmentSelectionScreenProps {
  onDepartmentSelect: (department: string) => void;
  title: string;
  serviceType: 'pay-bills' | 'complaint' | 'track-complaint' | 'service-request' | 'help-support';
}

export const DepartmentSelectionScreen: React.FC<DepartmentSelectionScreenProps> = ({
  onDepartmentSelect,
  title,
  serviceType,
}) => {
  const { t } = useLanguage();

  const departments = [
    { key: 'electricity', icon: Zap, color: '#1E90FF' },
    { key: 'water', icon: Droplet, color: '#0047AB' },
    { key: 'gas', icon: Flame, color: '#FF8C00' },
    { key: 'waste_management', icon: Trash2, color: '#DC143C' },
    { key: 'municipal', icon: Building, color: '#8B6F47' },
  ];

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={title} showBack={true} />
      
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Row 1: First 3 items */}
          <div className="grid grid-cols-3 gap-8">
            {departments.slice(0, 3).map(({ key, icon: IconComponent, color }) => (
              <button
                key={key}
                onClick={() => onDepartmentSelect(key)}
                className="flex flex-col items-center justify-center w-60 h-60 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                style={{
                  borderColor: color,
                }}
              >
                <IconComponent className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color }} />
                <div className="text-2xl font-bold text-center text-balance" style={{ color }}>{t(key)}</div>
              </button>
            ))}
          </div>
          
          {/* Row 2: Remaining items, centered */}
          {departments.length > 3 && (
            <div className="flex justify-center gap-8">
              {departments.slice(3).map(({ key, icon: IconComponent, color }) => (
                <button
                  key={key}
                  onClick={() => onDepartmentSelect(key)}
                  className="flex flex-col items-center justify-center w-60 h-60 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6"
                  style={{
                    borderColor: color,
                  }}
                >
                  <IconComponent className="w-20 h-20 mb-3" strokeWidth={1.5} style={{ color }} />
                  <div className="text-2xl font-bold text-center text-balance" style={{ color }}>{t(key)}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
