'use client';

import React, { useState, useEffect } from 'react';
import { Mic } from 'lucide-react';

interface MicInputProps {
  onVoiceInput: (value: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const MicInput: React.FC<MicInputProps> = ({ onVoiceInput, disabled = false, isLoading = false }) => {
  const [isRecording, setIsRecording] = useState(false);

  const handleMicClick = () => {
    if (disabled || isLoading) return;

    setIsRecording(true);

    // Simulate 2-second recording animation
    setTimeout(() => {
      setIsRecording(false);
      // Auto-fill with mock voice input
      onVoiceInput('9994171683');
    }, 2000);
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleMicClick}
        disabled={disabled || isLoading || isRecording}
        className="flex items-center justify-center w-16 h-16 bg-white border-2 border-gray-400 rounded-full hover:border-blue-500 hover:bg-blue-50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        title="Voice input (mock)"
      >
        <Mic className="w-8 h-8 text-gray-600" />
      </button>

      {isRecording && (
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold text-blue-600">Listening...</div>
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
