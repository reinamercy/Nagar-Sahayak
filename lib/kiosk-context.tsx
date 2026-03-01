'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Screen = 
  | 'welcome'
  | 'core-services'
  | 'sector-selection'
  // Department Selection (common for all services)
  | 'department-selection'
  // Pay Bills Flow
  | 'pay-bills-department'
  | 'pay-bills-category'
  | 'pay-bills-step1'
  | 'pay-bills-step2'
  | 'pay-bills-step3'
  | 'pay-bills-step4'
  | 'pay-bills-step5'
  | 'pay-bills-step6'
  // Register Complaint Flow
  | 'complaint-department'
  | 'complaint-category'
  | 'register-complaint-step1'
  | 'register-complaint-step1b'
  | 'register-complaint-step2'
  | 'register-complaint-step3'
  | 'register-complaint-step4'
  // Track Complaint Flow
  | 'track-complaint-department'
  | 'track-complaint-category'
  | 'track-complaint-step1'
  | 'track-complaint-step1-mobile'
  | 'track-complaint-step2'
  | 'track-complaint-step2-mobile'
  // Service Request Flow
  | 'service-request-department'
  | 'service-request-category'
  | 'service-request-step1'
  | 'service-request-step2'
  | 'service-request-step3'
  | 'service-request-step4'
  | 'service-request-step5'
  | 'service-request-step6'
  | 'service-request-step7'
  | 'service-request-confirmation'
  // Help & Support Flow
  | 'help-support-department'
  | 'help-support-category'
  | 'help-support'
  | 'help-option'
  // Escalation Flow
  | 'escalation-step1'
  | 'escalation-step2'
  | 'escalation-step3';

export interface ComplaintRecord {
  refId: string;
  department: string;
  categoryKey: string;
  category: string;
  subcategoryKey: string;
  subcategory: string;
  sector?: string;
  mobile: string;
  createdAt: string;
  timestamp: string;
  status: 'Submitted' | 'In Review' | 'Assigned' | 'Resolved';
}

export interface KioskContextType {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
  goHome: () => void;
  goBack: () => void;
  idleTimeoutMinutes: number;
  formData: Record<string, any>;
  setFormData: (key: string, value: any) => void;
  clearFormData: () => void;
  complaints: ComplaintRecord[];
  addComplaint: (complaint: ComplaintRecord) => void;
  findComplaint: (refId: string) => ComplaintRecord | undefined;
}

const KioskContext = createContext<KioskContextType | undefined>(undefined);

export const KioskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [formData, setFormDataState] = useState<Record<string, any>>({});
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());
  const [complaints, setComplaints] = useState<ComplaintRecord[]>([]);
  const IDLE_TIMEOUT_MS = 2.5 * 60 * 1000; // 2.5 minutes

  // Load complaints from localStorage on mount (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Check both keys for backward compatibility
      const storedComplaints = localStorage.getItem('ns_complaints') || localStorage.getItem('kiosk_complaints');
      if (storedComplaints) {
        try {
          setComplaints(JSON.parse(storedComplaints));
        } catch (e) {
          console.error('Failed to parse complaints from localStorage');
        }
      }
    }
  }, []);

  // Idle timer effect (client-side only)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleUserActivity = () => {
      setLastActivityTime(Date.now());
    };

    const timerInterval = setInterval(() => {
      if (Date.now() - lastActivityTime > IDLE_TIMEOUT_MS) {
        setCurrentScreen('welcome');
        setFormDataState({});
      }
    }, 30000); // Check every 30 seconds

    window.addEventListener('click', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);

    return () => {
      clearInterval(timerInterval);
      window.removeEventListener('click', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
    };
  }, [lastActivityTime]);

  const screenHistory: Screen[] = [];
  const [history, setHistory] = useState<Screen[]>([]);

  const navigate = (screen: Screen) => {
    setLastActivityTime(Date.now());
    setHistory([...history, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const newHistory = [...history];
      const previousScreen = newHistory.pop() || 'welcome';
      setHistory(newHistory);
      setCurrentScreen(previousScreen);
    }
  };

  const goHome = () => {
    setCurrentScreen('welcome');
    setHistory([]);
    setFormDataState({});
  };

  const setFormData = (key: string, value: any) => {
    setFormDataState((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFormData = () => {
    setFormDataState({});
  };

  const addComplaint = (complaint: ComplaintRecord) => {
    const updatedComplaints = [...complaints, complaint];
    setComplaints(updatedComplaints);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ns_complaints', JSON.stringify(updatedComplaints));
    }
  };

  const findComplaint = (refId: string): ComplaintRecord | undefined => {
    const normalizedInput = (refId || '').trim().toUpperCase();
    return complaints.find((c) => (c.refId || '').trim().toUpperCase() === normalizedInput);
  };

  return (
    <KioskContext.Provider
      value={{
        currentScreen,
        navigate,
        goHome,
        goBack,
        idleTimeoutMinutes: IDLE_TIMEOUT_MS / 60000,
        formData,
        setFormData,
        clearFormData,
        complaints,
        addComplaint,
        findComplaint,
      }}
    >
      {children}
    </KioskContext.Provider>
  );
};

export const useKiosk = () => {
  const context = useContext(KioskContext);
  if (!context) {
    throw new Error('useKiosk must be used within KioskProvider');
  }
  return context;
};
