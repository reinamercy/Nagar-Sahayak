'use client';

import React from 'react';

interface AlphaNumKeypadProps {
  onCharClick: (char: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
  submitLabel?: string;
  disableSubmit?: boolean;
}

export const AlphaNumKeypad: React.FC<AlphaNumKeypadProps> = ({
  onCharClick,
  onBackspace,
  submitLabel = 'Search',
}) => {
  const handleKeyClick = (char: string) => {
    onCharClick(char);
  };

  const rows = [
    // Row 1: Digits + Backspace
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'],
    // Row 2: QWERTY
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    // Row 3: ASDFGH...
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    // Row 4: ZXCVBNM + Hyphen
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '-'],
  ];

  return (
    <div className="flex flex-col gap-3 w-full max-w-5xl">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-3 justify-center flex-wrap">
          {row.map((char) => (
            <button
              key={char}
              onClick={() => {
                if (char === '⌫') {
                  onBackspace();
                } else {
                  handleKeyClick(char);
                }
              }}
              className="flex items-center justify-center font-bold rounded-lg bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors border-2 border-gray-300 text-black"
              style={{
                width: char === '⌫' ? '70px' : '60px',
                height: '60px',
                fontSize: char === '⌫' ? '24px' : '18px',
              }}
            >
              {char}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};
