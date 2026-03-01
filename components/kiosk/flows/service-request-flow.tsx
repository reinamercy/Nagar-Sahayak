'use client';

import React, { useState } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { KioskButton } from '../kiosk-button';
import { NumericKeypad } from '../numeric-keypad';
import { AlphaKeypad } from '../alpha-keypad';
import { AlphanumericKeypad } from '../alphanumeric-keypad';
import { MicInput } from '../mic-input';

// Step 1: Enter Applicant Name (ALPHA keyboard)
export const ServiceRequestStep1: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [name, setName] = useState(formData.applicantName || '');

  const handleCharClick = (char: string) => {
    if (name.length < 50) {
      setName(name + char);
    }
  };

  const handleBackspace = () => {
    setName(name.slice(0, -1));
  };

  const handleClear = () => {
    setName('');
  };

  const handleNext = () => {
    if (name.trim().length >= 2) {
      setFormData('applicantName', name.trim());
      navigate('service-request-step2');
    }
  };

  const isValid = name.trim().length >= 2;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('enter_name')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-xl text-gray-600">
          {t('category')}: {formData.category}
        </div>
        <div className="text-4xl font-bold mb-8 text-[#0A1F44] min-h-16">
          {name || t('enter_applicant_name')}
        </div>
        <div className="mb-8">
          <AlphaKeypad
            onCharClick={handleCharClick}
            onBackspace={handleBackspace}
            onClear={handleClear}
          />
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={!isValid}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

// Step 2: Enter Mobile Number (NUMERIC keyboard)
export const ServiceRequestStep2: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [mobileNo, setMobileNo] = useState(formData.mobileNo || '');

  const handleNumberClick = (num: string) => {
    if (mobileNo.length < 10) {
      setMobileNo(mobileNo + num);
    }
  };

  const handleBackspace = () => {
    setMobileNo(mobileNo.slice(0, -1));
  };

  const handleVoiceInput = (value: string) => {
    setMobileNo(value);
  };

  const handleNext = () => {
    if (mobileNo.length === 10) {
      setFormData('mobileNo', mobileNo);
      navigate('service-request-step3');
    }
  };

  const isValid = mobileNo.length === 10;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('mobile_number')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-xl text-gray-600">
          {t('applicant_name')}: {formData.applicantName}
        </div>
        <div className="flex items-center gap-8 mb-4">
          <div className="text-4xl font-bold text-[#0A1F44]">
            {mobileNo ? '+91 ' + mobileNo.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3') : t('enter_10_digit_mobile')}
          </div>
          <MicInput onVoiceInput={handleVoiceInput} />
        </div>
        <div className="text-lg text-gray-600 mb-8">
          {mobileNo.length}/10 {t('digits')}
        </div>
        {!isValid && mobileNo.length > 0 && (
          <div className="mb-8 p-4 bg-red-100 border-2 border-red-500 rounded-lg text-center">
            <p className="text-lg font-semibold text-red-700">{t('enter_valid_10_digit_mobile')}</p>
          </div>
        )}
        <NumericKeypad
          onNumberClick={handleNumberClick}
          onBackspace={handleBackspace}
          onSubmit={() => {}}
          showSubmit={false}
        />
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={!isValid}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

// Step 3: Enter Address (ALPHANUMERIC keyboard)
export const ServiceRequestStep3: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [address, setAddress] = useState(formData.applicantAddress || '');

  const handleKeyPress = (char: string) => {
    if (char === 'BACK') {
      setAddress(address.slice(0, -1));
    } else if (char === 'CLEAR') {
      setAddress('');
    } else if (char === ' ') {
      if (address.length < 100) {
        setAddress(address + ' ');
      }
    } else {
      if (address.length < 100) {
        setAddress(address + char);
      }
    }
  };

  const handleNext = () => {
    if (address.trim().length >= 5) {
      setFormData('applicantAddress', address.trim());
      navigate('service-request-step4');
    }
  };

  const isValid = address.trim().length >= 5;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('enter_address')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-xl text-gray-600">
          {t('mobile_number')}: +91 {formData.mobileNo}
        </div>
        <div className="text-3xl font-bold mb-8 text-[#0A1F44] min-h-20 max-h-20 overflow-hidden">
          {address || t('enter_address')}
        </div>
        <div className="mb-8">
          <AlphanumericKeypad
            onKeyPress={handleKeyPress}
          />
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={!isValid}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

// Step 4: Upload Aadhaar (QR Mock)
export const ServiceRequestStep4: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [uploadStatus, setUploadStatus] = useState<'waiting' | 'uploaded'>(formData.aadhaarUploaded ? 'uploaded' : 'waiting');

  React.useEffect(() => {
    if (uploadStatus === 'waiting') {
      const timer = setTimeout(() => {
        setUploadStatus('uploaded');
        setFormData('aadhaarUploaded', true);
      }, 10000); // 10 second mock timer
      return () => clearTimeout(timer);
    }
  }, [uploadStatus, setFormData]);

  const handleNext = () => {
    if (uploadStatus === 'uploaded') {
      navigate('service-request-step5');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('upload_aadhaar')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          <h2 className="text-3xl font-bold text-[#0A1F44]">
            {t('scan_to_upload_aadhaar')}
          </h2>

          {/* QR Mock Box */}
          <div className="w-80 h-80 border-4 border-dashed border-gray-400 rounded-lg flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-xl font-semibold text-gray-600">QR Scanner</p>
            </div>
          </div>

          {/* Status */}
          <div className="text-2xl font-bold text-center">
            {uploadStatus === 'waiting' ? (
              <span className="text-orange-600">{t('waiting_for_upload')}</span>
            ) : (
              <span className="text-green-600">{t('aadhaar_uploaded')} ✓</span>
            )}
          </div>
        </div>
      </div>

      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={uploadStatus !== 'uploaded'}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

// Step 5: Upload Patta (QR Mock)
export const ServiceRequestStep5: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [uploadStatus, setUploadStatus] = useState<'waiting' | 'uploaded'>(formData.pattaUploaded ? 'uploaded' : 'waiting');

  React.useEffect(() => {
    if (uploadStatus === 'waiting') {
      const timer = setTimeout(() => {
        setUploadStatus('uploaded');
        setFormData('pattaUploaded', true);
      }, 10000); // 10 second mock timer
      return () => clearTimeout(timer);
    }
  }, [uploadStatus, setFormData]);

  const handleNext = () => {
    if (uploadStatus === 'uploaded') {
      navigate('service-request-step6');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('upload_patta')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          <h2 className="text-3xl font-bold text-[#0A1F44]">
            {t('scan_to_upload_patta')}
          </h2>

          {/* QR Mock Box */}
          <div className="w-80 h-80 border-4 border-dashed border-gray-400 rounded-lg flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-xl font-semibold text-gray-600">QR Scanner</p>
            </div>
          </div>

          {/* Status */}
          <div className="text-2xl font-bold text-center">
            {uploadStatus === 'waiting' ? (
              <span className="text-orange-600">{t('waiting_for_upload')}</span>
            ) : (
              <span className="text-green-600">{t('patta_uploaded')} ✓</span>
            )}
          </div>
        </div>
      </div>

      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={uploadStatus !== 'uploaded'}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

// Step 6: Payment Method Selection
export const ServiceRequestStep6: React.FC = () => {
  const { navigate, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [selectedPayment, setSelectedPayment] = useState<'upi' | 'netbanking' | 'card' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePaymentSelect = async (method: 'upi' | 'netbanking' | 'card') => {
    setSelectedPayment(method);
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setFormData('paymentMethod', method);
      setFormData('paymentProcessed', true);
      navigate('service-request-step7');
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('select_payment_method')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl font-bold text-[#0A1F44] mb-12">
          {t('payment_methods')}
        </h2>

        <div className="grid grid-cols-3 gap-8">
          {/* UPI */}
          <button
            onClick={() => handlePaymentSelect('upi')}
            disabled={isProcessing}
            className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 border-blue-500 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4 disabled:opacity-50"
          >
            <svg className="w-20 h-20 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l8 5v9c0 5-4 8-8 8s-8-3-8-8V8l8-5z" />
            </svg>
            <div className="text-2xl font-bold text-center text-blue-600">
              {t('upi')}
            </div>
          </button>

          {/* Net Banking */}
          <button
            onClick={() => handlePaymentSelect('netbanking')}
            disabled={isProcessing}
            className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 border-green-500 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4 disabled:opacity-50"
          >
            <svg className="w-20 h-20 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M5 7h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z" />
            </svg>
            <div className="text-2xl font-bold text-center text-green-600">
              {t('netbanking')}
            </div>
          </button>

          {/* Card */}
          <button
            onClick={() => handlePaymentSelect('card')}
            disabled={isProcessing}
            className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 border-purple-500 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4 disabled:opacity-50"
          >
            <svg className="w-20 h-20 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7a2 2 0 012-2h14a2 2 0 012 2" />
            </svg>
            <div className="text-2xl font-bold text-center text-purple-600">
              {t('card')}
            </div>
          </button>
        </div>

        {isProcessing && (
          <div className="mt-8 text-xl font-bold text-orange-600">
            {t('payment_processing')}...
          </div>
        )}
      </div>
    </div>
  );
};

// Step 7: Review & Submit (renamed from Step 4)
export const ServiceRequestStep7: React.FC = () => {
  const { navigate, goHome, formData, setFormData } = useKiosk();
  const { t } = useLanguage();

  const handleSubmit = () => {
    // Generate SR ID
    const srId = 'SR-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    setFormData('srId', srId);
    navigate('service-request-confirmation');
  };

  const handleChangeAddress = () => {
    navigate('service-request-step3');
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('service_request')} - ${t('review')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('review_your_request')}
          </h2>

          <div className="bg-white rounded-lg border-4 border-blue-500 p-8 space-y-6">
            {/* Department */}
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-lg font-semibold">{t('department')}:</span>
              <span className="text-lg text-gray-700">{formData.department}</span>
            </div>

            {/* Category */}
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-lg font-semibold">{t('category')}:</span>
              <span className="text-lg text-gray-700">{formData.category}</span>
            </div>

            {/* Applicant Name */}
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-lg font-semibold">{t('applicant_name')}:</span>
              <span className="text-lg text-gray-700">{formData.applicantName}</span>
            </div>

            {/* Mobile */}
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-lg font-semibold">{t('mobile_number')}:</span>
              <span className="text-lg text-gray-700">+91 {formData.mobileNo}</span>
            </div>

            {/* Address */}
            <div className="flex justify-between items-start border-b pb-4">
              <span className="text-lg font-semibold">{t('address')}:</span>
              <span className="text-lg text-gray-700 text-right max-w-xs">{formData.applicantAddress}</span>
            </div>

            {/* Payment Method */}
            <div className="flex justify-between items-center border-b pb-4">
              <span className="text-lg font-semibold">{t('payment_method')}:</span>
              <span className="text-lg text-gray-700 uppercase">{formData.paymentMethod}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-6 justify-center">
            <KioskButton
              onClick={handleChangeAddress}
              variant="secondary"
              size="lg"
              className="px-12 py-6 text-xl font-bold"
            >
              {t('edit')}
            </KioskButton>
            <KioskButton
              onClick={handleSubmit}
              variant="primary"
              size="lg"
              className="px-12 py-6 text-xl font-bold"
            >
              {t('submit')}
            </KioskButton>
          </div>
        </div>
      </div>
    </div>
  );
};

// Confirmation Screen (after submission)
export const ServiceRequestConfirmation: React.FC = () => {
  const { goHome, formData } = useKiosk();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-green-50 to-white">
      <HeaderBar title={t('request_submitted')} showBack={false} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-4xl font-bold text-green-600 mb-8">
          {t('success')}!
        </h2>

        <div className="w-full max-w-2xl bg-white rounded-lg p-8 border-4 border-green-500 mb-8">
          <div className="space-y-6 text-lg">
            <div className="flex justify-between">
              <span className="font-semibold">{t('request_number')}:</span>
              <span className="font-bold text-green-600">{formData.srId}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">{t('category')}:</span>
              <span>{formData.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">{t('applicant_name')}:</span>
              <span>{formData.applicantName}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">{t('mobile_number')}:</span>
              <span>+91 {formData.mobileNo}</span>
            </div>
            <div className="border-t-2 border-gray-300 pt-4 mt-4">
              <div className="text-base text-gray-600 text-center">
                {t('contact_within_2_3_days')} +91 {formData.mobileNo}
              </div>
            </div>
          </div>
        </div>

        <KioskButton
          onClick={goHome}
          variant="primary"
          size="lg"
          className="px-12 py-6 text-2xl"
        >
          {t('return_to_home')}
        </KioskButton>
      </div>
    </div>
  );
};
