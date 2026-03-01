'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { InactivityOverlay } from './inactivity-overlay';
import { WelcomeScreen } from './screens/welcome-screen';
import { CoreServicesScreen } from './screens/core-services-screen';
import { DepartmentSelectionScreen } from './screens/department-selection-screen';
import { PayBillsDepartmentScreen } from './screens/pay-bills-department-screen';
import { PayBillsCategoryScreen } from './screens/pay-bills-category-screen';
import { ComplaintCategoryScreen } from './screens/complaint-category-screen';
import { TrackComplaintCategoryScreen } from './screens/track-complaint-category-screen';
import { ServiceRequestCategoryScreen } from './screens/service-request-category-screen';
import { HelpSupportCategoryScreen } from './screens/help-support-category-screen';
import {
  PayBillsStep1,
  PayBillsStep2,
  PayBillsStep3,
  PayBillsStep4,
  PayBillsStep5,
  PayBillsStep6,
} from './flows/pay-bills-flow';
import {
  RegisterComplaintStep1,
  RegisterComplaintStep1b,
  RegisterComplaintStep2,
  RegisterComplaintStep3,
  RegisterComplaintStep4,
  TrackComplaintStep1,
  TrackComplaintStep1Mobile,
  TrackComplaintStep2,
  TrackComplaintStep2Mobile,
} from './flows/complaint-flow';
import {
  ServiceRequestStep1,
  ServiceRequestStep2,
  ServiceRequestStep3,
  ServiceRequestStep4,
  ServiceRequestStep5,
  ServiceRequestStep6,
  ServiceRequestStep7,
  ServiceRequestConfirmation,
} from './flows/service-request-flow';
import { HelpSupportScreen } from './flows/help-support-flow';
import {
  EscalationStep1,
  EscalationStep2,
  EscalationStep3,
} from './flows/escalation-flow';

export const KioskContainer: React.FC = () => {
  const { currentScreen, navigate, formData, setFormData } = useKiosk();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'core-services':
        return <CoreServicesScreen />;
      
      // Pay Bills Flow
      case 'pay-bills-department':
        return <PayBillsDepartmentScreen />;
      case 'pay-bills-category':
        return <PayBillsCategoryScreen />;
      case 'pay-bills-step1':
        return <PayBillsStep1 />;
      case 'pay-bills-step2':
        return <PayBillsStep2 />;
      case 'pay-bills-step3':
        return <PayBillsStep3 />;
      case 'pay-bills-step4':
        return <PayBillsStep4 />;
      case 'pay-bills-step5':
        return <PayBillsStep5 />;
      case 'pay-bills-step6':
        return <PayBillsStep6 />;
      
      // Register Complaint Flow
      case 'complaint-department':
        return (
          <DepartmentSelectionScreen
            onDepartmentSelect={(dept) => {
              setFormData('department', dept);
              navigate('complaint-category');
            }}
            title="Register Complaint - Select Department"
            serviceType="complaint"
          />
        );
      case 'complaint-category':
        return <ComplaintCategoryScreen />;
      case 'register-complaint-step1':
        return <RegisterComplaintStep1 />;
      case 'register-complaint-step1b':
        return <RegisterComplaintStep1b />;
      case 'register-complaint-step2':
        return <RegisterComplaintStep2 />;
      case 'register-complaint-step3':
        return <RegisterComplaintStep3 />;
      case 'register-complaint-step4':
        return <RegisterComplaintStep4 />;
      
      // Track Complaint Flow
      case 'track-complaint-department':
        return <TrackComplaintCategoryScreen />;
      case 'track-complaint-category':
        return <TrackComplaintCategoryScreen />;
      case 'track-complaint-step1':
        return <TrackComplaintStep1 />;
      case 'track-complaint-step1-mobile':
        return <TrackComplaintStep1Mobile />;
      case 'track-complaint-step2':
        return <TrackComplaintStep2 />;
      case 'track-complaint-step2-mobile':
        return <TrackComplaintStep2Mobile />;
      
      // Service Request Flow
      case 'service-request-department':
        return (
          <DepartmentSelectionScreen
            onDepartmentSelect={(dept) => {
              setFormData('department', dept);
              navigate('service-request-category');
            }}
            title="Service Request - Select Department"
            serviceType="service-request"
          />
        );
      case 'service-request-category':
        return <ServiceRequestCategoryScreen />;
      case 'service-request-step1':
        return <ServiceRequestStep1 />;
      case 'service-request-step2':
        return <ServiceRequestStep2 />;
      case 'service-request-step3':
        return <ServiceRequestStep3 />;
      case 'service-request-step4':
        return <ServiceRequestStep4 />;
      case 'service-request-step5':
        return <ServiceRequestStep5 />;
      case 'service-request-step6':
        return <ServiceRequestStep6 />;
      case 'service-request-step7':
        return <ServiceRequestStep7 />;
      case 'service-request-confirmation':
        return <ServiceRequestConfirmation />;
      
      // Help & Support Flow
      case 'help-support-department':
        return <HelpSupportScreen />;
      case 'help-support-category':
        return <HelpSupportScreen />;
      case 'help-support':
        return <HelpSupportScreen />;
      
      // Escalation Flow
      case 'escalation-step1':
        return <EscalationStep1 />;
      case 'escalation-step2':
        return <EscalationStep2 />;
      case 'escalation-step3':
        return <EscalationStep3 />;
      
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-white">
      {renderScreen()}
      <InactivityOverlay inactivityTimeoutSeconds={30} />
    </div>
  );
};
