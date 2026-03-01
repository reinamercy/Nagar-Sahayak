'use client';

import React, { useState } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { HeaderBar } from '../header-bar';
import { KioskButton } from '../kiosk-button';
import { NumericKeypad } from '../numeric-keypad';
import { MicInput } from '../mic-input';
import { Zap, Droplet, Flame, Phone } from 'lucide-react';

export const PayBillsStep1: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [consumerId, setConsumerId] = useState(formData.consumerId || '');
  const [error, setError] = useState('');

  const deptLabels: Record<string, string> = {
    electricity: 'Electricity',
    water: 'Water',
    gas: 'Gas',
    waste_management: 'Waste Management',
  };

  const deptColors: Record<string, string> = {
    electricity: '#1E90FF',
    water: '#0047AB',
    gas: '#FF8C00',
    waste_management: '#DC143C',
  };

  const department = formData.department || 'electricity';
  const deptColor = deptColors[department] || '#0A1F44';
  const deptLabel = deptLabels[department] || '';
  const billCategory = formData.billCategory || 'bill-payment';

  const handleNumberClick = (num: string) => {
    if (consumerId.length < 15) {
      setConsumerId(consumerId + num);
      setError('');
    }
  };

  const handleBackspace = () => {
    setConsumerId(consumerId.slice(0, -1));
    setError('');
  };

  const handleVoiceInput = (value: string) => {
    setConsumerId(value);
    setError('');
  };

  const handleNext = () => {
    if (consumerId.length === 0) {
      setError(t('please_enter_consumer_id'));
      return;
    }
    if (consumerId.length < 10) {
      setError(t('consumer_id_must_be_at_least_10'));
      return;
    }
    setFormData('consumerId', consumerId);
    
    // Route based on category
    if (billCategory === 'bill-payment') {
      navigate('pay-bills-step2');
    } else {
      // Check Receipt - show receipt details
      navigate('pay-bills-step3');
    }
  };

  const isValidLength = consumerId.length >= 10;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${deptLabel} - ${t('enter_consumer_id')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-center">
          <div className="text-xl text-gray-600 mb-3">
            {billCategory === 'bill-payment' ? t('bill_payment') : t('check_receipt')}
          </div>
          <div className="flex items-center gap-8 justify-center mb-4">
            <div className="text-5xl font-bold text-center min-h-20 flex items-center justify-center" style={{ color: deptColor }}>
              {consumerId || ''}
            </div>
            <MicInput onVoiceInput={handleVoiceInput} />
          </div>
        </div>
        
        {error && (
          <div className="mb-6 p-4 bg-red-100 border-2 border-red-500 rounded-lg text-center">
            <p className="text-lg font-semibold text-red-700">{error}</p>
          </div>
        )}
        
        <div className="flex-1 flex items-center justify-center">
          <NumericKeypad
            onNumberClick={handleNumberClick}
            onBackspace={handleBackspace}
            onSubmit={handleNext}
            showSubmit={false}
          />
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleBackspace}
          variant="secondary"
          size="lg"
          className="px-12 py-6 text-2xl font-bold"
        >
          {t('backspace')}
        </KioskButton>
        <KioskButton
          onClick={handleNext}
          variant="primary"
          size="lg"
          disabled={!isValidLength}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('next')}
        </KioskButton>
      </div>
    </div>
  );
};

export const PayBillsStep2: React.FC = () => {
  const { navigate, formData } = useKiosk();
  const { t } = useLanguage();

  const deptLabels: Record<string, string> = {
    electricity: 'Electricity',
    water: 'Water',
    gas: 'Gas',
    waste_management: 'Waste Management',
  };

  const department = formData.department || 'electricity';
  const deptLabel = deptLabels[department] || '';

  // Mock bill details
  const billDetails = {
    consumerName: 'Reina Mercy R',
    phone: '9994171683',
    address: '123, TNEB Colony, Ambattur',
    dueAmount: '1,250 INR',
    dueDate: '15-Mar-2026',
    lastPaidAmount: '2,500 INR',
    lastPaidDate: '15-Feb-2026',
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${deptLabel} - ${t('bill_details')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-auto">
        <div className="w-full max-w-2xl bg-blue-50 rounded-lg p-8 border-3 border-[#0A1F44]">
          <h2 className="text-3xl font-bold text-[#0A1F44] mb-8">{t('billing_information')}</h2>
          
          <div className="space-y-5 mb-10 text-lg">
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('consumer_name')}:</span>
              <span>{billDetails.consumerName}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('phone_label')}:</span>
              <span>{billDetails.phone}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('address_label')}:</span>
              <span>{billDetails.address}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('consumer_id')}:</span>
              <span>{formData.consumerId}</span>
            </div>
            <div className="flex justify-between border-b pb-3 text-2xl font-bold text-red-600">
              <span>{t('amount_due_label')}:</span>
              <span>{billDetails.dueAmount}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('due_date_label')}:</span>
              <span>{billDetails.dueDate}</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">{t('last_paid_label')}:</span>
              <span>{billDetails.lastPaidAmount} on {billDetails.lastPaidDate}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={() => navigate('pay-bills-step3')}
          variant="primary"
          size="lg"
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('proceed_to_payment')}
        </KioskButton>
      </div>
    </div>
  );
};

export const PayBillsStep3: React.FC = () => {
  const { navigate, formData } = useKiosk();
  const { t } = useLanguage();
  const billCategory = formData.billCategory || 'bill-payment';

  // If Check Receipt, show receipt details
  if (billCategory === 'check-receipt') {
    return <ReceiptDetails />;
  }

  // Otherwise show payment method
  const paymentMethods = [
    { key: 'upi', label: 'UPI' },
    { key: 'card', label: 'Credit/Debit Card' },
    { key: 'netbanking', label: 'Net Banking' },
  ];

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('payment_method')} showBack={true} />
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col gap-6 max-w-2xl w-full">
          {paymentMethods.map((method) => (
            <button
              key={method.key}
              onClick={() => navigate('pay-bills-step4')}
              className="p-8 bg-white border-4 border-[#1E90FF] rounded-xl text-center text-3xl font-bold text-[#1E90FF] hover:bg-blue-50 active:scale-95 transition-all"
            >
              {method.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const ReceiptDetails: React.FC = () => {
  const { goHome } = useKiosk();
  const { t } = useLanguage();
  const mockReceipt = {
    name: 'Reina Mercy R',
    phone: '9994171683',
    address: '123, TNEB Colony, Ambattur',
    department: 'Electricity',
    consumerId: '1234567890',
    receiptId: 'RCPT-2026-000123',
    amountPaid: '1250 INR',
    paymentMode: 'UPI',
    paidOn: '12 March 2026, 10:30 AM',
    status: 'Success',
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('receipt_details')} showBack={true} />
      <div className="flex-1 p-8 overflow-auto">
        <div className="w-full max-w-2xl bg-green-50 rounded-lg p-8 border-3 border-green-600 mx-auto">
          <h2 className="text-3xl font-bold text-green-600 mb-8 text-center">{t('payment_receipt')}</h2>
          
          <div className="space-y-4 mb-8 text-lg">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('consumer_name')}:</span>
              <span>{mockReceipt.name}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('phone_label')}:</span>
              <span>{mockReceipt.phone}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('address_label')}:</span>
              <span>{mockReceipt.address}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('department')}:</span>
              <span>{mockReceipt.department}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('consumer_id')}:</span>
              <span>{mockReceipt.consumerId}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('receipt_number')}:</span>
              <span>{mockReceipt.receiptId}</span>
            </div>
            <div className="flex justify-between border-b pb-2 text-2xl font-bold text-green-600">
              <span>{t('amount_paid')}:</span>
              <span>{mockReceipt.amountPaid}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('payment_mode')}:</span>
              <span>{mockReceipt.paymentMode}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('paid_on')}:</span>
              <span>{mockReceipt.paidOn}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">{t('status')}:</span>
              <span className="text-green-600 font-bold">{mockReceipt.status}</span>
            </div>
          </div>
          
          <div className="text-center text-lg text-green-600 font-semibold mb-4">
            {t('sms_sent_successfully')} {mockReceipt.phone}
          </div>
        </div>
      </div>
      <div className="p-8 flex justify-center flex-shrink-0">
        <KioskButton
          onClick={goHome}
          variant="primary"
          size="lg"
          className="px-16 py-6 text-2xl font-bold"
        >
          Done
        </KioskButton>
      </div>
    </div>
  );
};

export const PayBillsStep4: React.FC = () => {
  const { goHome } = useKiosk();
  const { t } = useLanguage();
  const [showDialog, setShowDialog] = useState(true);

  if (showDialog) {
    return (
      <div className="flex flex-col h-screen bg-white">
        <HeaderBar title={t('payment_confirmation')} showBack={false} />
        
        {/* Dialog overlay and box */}
        <div className="flex-1 flex items-center justify-center">
          <div className="bg-white border-8 border-green-600 rounded-2xl p-12 max-w-2xl text-center shadow-2xl">
            <div className="text-6xl mb-8 text-green-600">✓</div>
            <h2 className="text-5xl font-bold text-green-600 mb-8">{t('payment_successful')}</h2>
            <p className="text-3xl text-gray-700 mb-12">{t('receipt_sent_sms')}</p>
            
            <KioskButton
              onClick={goHome}
              variant="primary"
              size="lg"
              className="px-16 py-8 text-3xl font-bold w-full"
            >
              Done
            </KioskButton>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export const PayBillsStep5: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();

  const paymentMethods = ['Debit Card', 'Credit Card', 'Net Banking', 'Mobile Wallet'];

  const handlePaymentMethodClick = (method: string) => {
    setFormData('paymentMethod', method);
    navigate('pay-bills-step6');
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HeaderBar title="Pay Bills - Select Payment Method" showBack={true} />
      <div className="flex-1 overflow-hidden p-8 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-8">
          {paymentMethods.map((method) => (
            <KioskButton
              key={method}
              onClick={() => handlePaymentMethodClick(method)}
              variant="primary"
              className="flex items-center justify-center text-2xl font-bold h-48"
            >
              {method}
            </KioskButton>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PayBillsStep6: React.FC = () => {
  const { goHome, formData } = useKiosk();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-white">
      <HeaderBar title="Payment Confirmation" showBack={false} />
      <div className="flex-1 overflow-hidden p-8 flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold text-green-600 mb-8">Payment Successful</h2>
        
        <div className="w-full max-w-2xl bg-white rounded-lg p-8 border-2 border-green-500 mb-8">
          <div className="space-y-4 text-lg">
            <div className="flex justify-between">
              <span className="font-semibold">Utility:</span>
              <span>{formData.utility}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Consumer ID:</span>
              <span>{formData.consumerId}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Amount Paid:</span>
              <span>₹{formData.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Payment Method:</span>
              <span>{formData.paymentMethod}</span>
            </div>
            <div className="border-t-2 border-gray-300 pt-4 mt-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Reference:</span>
                <span>TXN-{Math.random().toString(36).substring(7).toUpperCase()}</span>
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
          Return to Home
        </KioskButton>
      </div>
    </div>
  );
};
