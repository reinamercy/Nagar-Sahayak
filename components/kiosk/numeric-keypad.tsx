import React from 'react';
import { KioskButton } from './kiosk-button';

interface NumericKeypadProps {
  onNumberClick: (num: string) => void;
  onBackspace: () => void;
  onSubmit?: () => void;
  showSubmit?: boolean;
}

export const NumericKeypad: React.FC<NumericKeypadProps> = ({
  onNumberClick,
  onBackspace,
  onSubmit,
  showSubmit = false,
}) => {
  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['0'],
  ];

  return (
    <div className="flex flex-col gap-4">
      {numbers.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-4 justify-center">
          {row.map((num) => (
            <KioskButton
              key={num}
              onClick={() => onNumberClick(num)}
              variant="secondary"
              size="lg"
            >
              {num}
            </KioskButton>
          ))}
        </div>
      ))}
      <div className="flex gap-4 justify-center">
        <KioskButton onClick={onBackspace} variant="secondary" size="lg" className="flex-1">
          ← Back
        </KioskButton>
        {showSubmit && onSubmit && (
          <KioskButton onClick={onSubmit} variant="primary" size="lg" className="flex-1">
            Submit
          </KioskButton>
        )}
      </div>
    </div>
  );
};
