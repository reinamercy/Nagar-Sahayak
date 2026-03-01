'use client';

import React, { useState, useEffect } from 'react';

interface InactivityOverlayProps {
  inactivityTimeoutSeconds?: number;
  onActivityDetected?: () => void;
}

export const InactivityOverlay: React.FC<InactivityOverlayProps> = ({
  inactivityTimeoutSeconds = 30,
  onActivityDetected,
}) => {
  const [isInactive, setIsInactive] = useState(false);
  const [inactivityTimer, setInactivityTimer] = useState<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    // Clear existing timer
    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
    }

    // Set new timer
    const newTimer = setTimeout(() => {
      setIsInactive(true);
    }, inactivityTimeoutSeconds * 1000);

    setInactivityTimer(newTimer);
    setIsInactive(false);
  };

  // Initialize timer on mount
  useEffect(() => {
    resetTimer();

    return () => {
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
      }
    };
  }, [inactivityTimeoutSeconds]);

  // Listen for user activity
  useEffect(() => {
    const handleActivity = () => {
      if (isInactive) {
        setIsInactive(false);
        onActivityDetected?.();
      }
      resetTimer();
    };

    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    window.addEventListener('keydown', handleActivity);

    return () => {
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      window.removeEventListener('keydown', handleActivity);
    };
  }, [isInactive, onActivityDetected, inactivityTimer]);

  if (!isInactive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      {/* Blur overlay */}
      <div
        className="absolute inset-0 backdrop-blur-md bg-black/30"
        onClick={() => setIsInactive(false)}
      />

      {/* Message */}
      <div className="relative z-10 bg-white rounded-2xl p-12 shadow-2xl text-center max-w-2xl">
        <div className="text-5xl font-bold text-[#0A1F44] mb-4">
          Session Paused
        </div>
        <p className="text-2xl text-gray-600 mb-8">
          Tap anywhere to continue
        </p>
        <button
          onClick={() => setIsInactive(false)}
          className="px-12 py-4 bg-[#FF9933] text-white rounded-lg text-xl font-bold hover:bg-orange-600 transition-colors"
        >
          Resume
        </button>
      </div>
    </div>
  );
};
