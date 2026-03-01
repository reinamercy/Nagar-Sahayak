import React from 'react';

interface FormTextareaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  maxLength?: number;
  disabled?: boolean;
  rows?: number;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  maxLength,
  disabled = false,
  rows = 4,
}) => {
  return (
    <div className="w-full mb-6">
      <label className="block text-2xl font-semibold text-[#0A1F44] mb-4">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        rows={rows}
        className="w-full px-6 py-5 text-xl border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#0A1F44] focus:ring-2 focus:ring-[#FF9933] disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
      />
      <div className="mt-2 text-sm text-gray-600">
        {value.length}/{maxLength || 1000} characters
      </div>
      {error && (
        <p className="mt-3 text-xl text-red-600 font-semibold">{error}</p>
      )}
    </div>
  );
};
