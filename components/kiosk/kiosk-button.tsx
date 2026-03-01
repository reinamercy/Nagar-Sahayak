import React from 'react';

interface KioskButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

export const KioskButton: React.FC<KioskButtonProps> = ({
  onClick,
  children,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  className = '',
}) => {
  const baseClasses = 'font-sans font-semibold rounded-xl transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl';

  const variantClasses = {
    primary: disabled 
      ? 'bg-gray-400 text-gray-600' 
      : 'bg-[#0A1F44] text-white hover:bg-[#0f2a5a]',
    secondary: disabled
      ? 'bg-gray-100 text-gray-500 border-2 border-gray-300'
      : 'bg-white text-[#0A1F44] border-2 border-[#0A1F44] hover:bg-gray-50',
    accent: disabled
      ? 'bg-gray-400 text-gray-600'
      : 'bg-[#FF9933] text-white hover:bg-[#e68700]',
  };

  const sizeClasses = {
    sm: 'px-6 py-3 text-lg',
    md: 'px-8 py-4 text-2xl',
    lg: 'px-12 py-5 text-3xl min-h-24 flex items-center justify-center',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? 'cursor-not-allowed opacity-75 hover:shadow-lg' : 'cursor-pointer'}
        ${className}
      `}
    >
      {children}
    </button>
  );
};
