import React, { useState } from 'react';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({ length = 6, value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value.replace(/[^0-9]/g, '').slice(0, length);
    onChange(newValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const handleDigitClick = (digit: string) => {
    if (value.length < length) {
      onChange(value + digit);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-3 justify-center">
        {Array.from({ length }).map((_, idx) => (
          <div
            key={idx}
            className="w-16 h-16 border-4 border-[#0A1F44] rounded-lg flex items-center justify-center bg-white text-3xl font-bold text-[#0A1F44]"
          >
            {value[idx] || ''}
          </div>
        ))}
      </div>
      <input
        type="hidden"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
