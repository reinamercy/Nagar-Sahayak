import React from 'react';

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  maxLength?: number;
  type?: 'text' | 'tel' | 'email';
  disabled?: boolean;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  maxLength,
  type = 'text',
  disabled = false,
}) => {
  return (
    <div className="w-full mb-6">
      <label className="block text-2xl font-semibold text-[#0A1F44] mb-4">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        className="w-full px-6 py-5 text-2xl border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#0A1F44] focus:ring-2 focus:ring-[#FF9933] disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      {error && (
        <p className="mt-3 text-xl text-red-600 font-semibold">{error}</p>
      )}
    </div>
  );
};
