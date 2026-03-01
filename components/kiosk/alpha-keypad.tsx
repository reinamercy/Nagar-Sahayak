import React from 'react';
import { KioskButton } from './kiosk-button';

interface AlphaKeypadProps {
  onCharClick: (char: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

export const AlphaKeypad: React.FC<AlphaKeypadProps> = ({
  onCharClick,
  onBackspace,
  onClear,
}) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-3 justify-center">
          {row.map((char) => (
            <KioskButton
              key={char}
              onClick={() => onCharClick(char)}
              variant="secondary"
              size="lg"
              className="w-16 h-16 text-lg font-bold"
            >
              {char}
            </KioskButton>
          ))}
        </div>
      ))}
      <div className="flex gap-3 justify-center">
        <KioskButton
          onClick={() => onCharClick(' ')}
          variant="secondary"
          size="lg"
          className="flex-1 max-w-xs h-16 text-lg font-bold"
        >
          Space
        </KioskButton>
      </div>
      <div className="flex gap-3 justify-center">
        <KioskButton
          onClick={onBackspace}
          variant="secondary"
          size="lg"
          className="flex-1 h-16 text-lg font-bold"
        >
          ← Back
        </KioskButton>
        <KioskButton
          onClick={onClear}
          variant="secondary"
          size="lg"
          className="flex-1 h-16 text-lg font-bold"
        >
          Clear
        </KioskButton>
      </div>
    </div>
  );
};
