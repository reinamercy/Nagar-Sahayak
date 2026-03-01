import React from 'react';
import { KioskButton } from './kiosk-button';

interface AlphanumericKeypadProps {
  onKeyPress: (char: string) => void;
}

export const AlphanumericKeypad: React.FC<AlphanumericKeypadProps> = ({
  onKeyPress,
}) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    ['.', ',', '-', '/'],
  ];

  return (
    <div className="flex flex-col gap-3">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-3 justify-center">
          {row.map((char) => (
            <KioskButton
              key={char}
              onClick={() => onKeyPress(char)}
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
          onClick={() => onKeyPress(' ')}
          variant="secondary"
          size="lg"
          className="flex-1 max-w-xs h-16 text-lg font-bold"
        >
          Space
        </KioskButton>
      </div>
      <div className="flex gap-3 justify-center">
        <KioskButton
          onClick={() => onKeyPress('BACK')}
          variant="secondary"
          size="lg"
          className="flex-1 h-16 text-lg font-bold"
        >
          ← Back
        </KioskButton>
        <KioskButton
          onClick={() => onKeyPress('CLEAR')}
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
