'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface MaskedInputDisplayProps {
  value: string;
  isVisible?: boolean;
  onToggleVisibility?: (visible: boolean) => void;
  className?: string;
  maskCharacter?: string;
}

export const MaskedInputDisplay: React.FC<MaskedInputDisplayProps> = ({
  value,
  isVisible = false,
  onToggleVisibility,
  className = 'text-4xl font-bold text-[#0A1F44]',
  maskCharacter = '•',
}) => {
  const [internalVisible, setInternalVisible] = useState(isVisible);

  const isVisible_ = onToggleVisibility ? isVisible : internalVisible;

  const handleToggle = () => {
    const newState = !isVisible_;
    if (onToggleVisibility) {
      onToggleVisibility(newState);
    } else {
      setInternalVisible(newState);
    }
  };

  const displayValue = isVisible_ ? value : maskCharacter.repeat(value.length);

  return (
    <div className="flex items-center justify-between gap-6 px-8 py-6 bg-gray-50 rounded-lg border-2 border-gray-300">
      <div className={`flex-1 text-center text-balance ${className}`}>
        {displayValue || <span className="text-gray-400">No input yet</span>}
      </div>
      <button
        onClick={handleToggle}
        className="flex-shrink-0 p-3 hover:bg-gray-200 rounded-lg transition-colors"
        title={isVisible_ ? 'Hide' : 'Show'}
      >
        {isVisible_ ? (
          <EyeOff className="w-8 h-8 text-gray-600" />
        ) : (
          <Eye className="w-8 h-8 text-gray-600" />
        )}
      </button>
    </div>
  );
};
