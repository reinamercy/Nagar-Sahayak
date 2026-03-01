'use client';

import React, { useState } from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { ComplaintRecord } from '@/lib/kiosk-context';
import { HeaderBar } from '../header-bar';
import { KioskButton } from '../kiosk-button';
import { NumericKeypad } from '../numeric-keypad';
import { AlphaNumKeypad } from '../alphanum-keypad';
import { FormInput } from '../form-input';
import { FormTextarea } from '../form-textarea';
import { MicInput } from '../mic-input';
import { AlertCircle, Zap, Droplet, Flame, Home, DollarSign, Gauge, Droplets, Wind, Link2, Trash2, AlertTriangle, Scissors, RotateCcw, Plus, ArrowDown, Shuffle, ShieldAlert, Clock, Siren, Truck, XCircle, Calendar, MapPin, Receipt, FileText, CheckCircle, Zap as ZapSecond, Wrench } from 'lucide-react';

export const RegisterComplaintStep1: React.FC = () => {
  const { navigate, setFormData, formData } = useKiosk();
  const { t } = useLanguage();

  const categoryMap: Record<string, Array<{ key: string; icon: React.ComponentType<{ className?: string }> }>> = {
    electricity: [
      { key: 'power_outage', icon: Zap },
      { key: 'billing_issue', icon: DollarSign },
      { key: 'meter_connection', icon: Gauge },
    ],
    water: [
      { key: 'water_quality', icon: Droplets },
      { key: 'leakage_damage', icon: AlertTriangle },
      { key: 'billing_issue', icon: DollarSign },
    ],
    gas: [
      { key: 'gas_leak', icon: Wind },
      { key: 'connection_refill', icon: Link2 },
      { key: 'billing_issue', icon: DollarSign },
    ],
    waste_management: [
      { key: 'garbage_not_collected', icon: Trash2 },
      { key: 'overflowing_bin', icon: AlertTriangle },
      { key: 'billing_fee', icon: DollarSign },
    ],
    municipal: [
      { key: 'property_tax', icon: Receipt },
      { key: 'birth_death_certificate', icon: FileText },
      { key: 'street_public_issue', icon: AlertTriangle },
    ],
  };

  const department = formData.department || 'electricity';
  const categories = categoryMap[department] || [];

  const getDepartmentColor = (dept: string): string => {
    const colors: Record<string, string> = {
      electricity: '#1E90FF',
      water: '#0047AB',
      gas: '#FF8C00',
      waste_management: '#DC143C',
      municipal: '#8B6F47',
    };
    return colors[dept] || '#0A1F44';
  };

  const handleCategorySelect = (categoryKey: string) => {
    setFormData('categoryKey', categoryKey);
    setFormData('category', t(categoryKey));
    navigate('register-complaint-step1b');
  };

  const color = getDepartmentColor(department);

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('register_complaint')} - ${t(department)}`} showBack={true} />
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          {/* Row 1: First 3 items */}
          <div className="grid grid-cols-3 gap-8">
            {categories.slice(0, 3).map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleCategorySelect(cat.key)}
                  className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4"
                  style={{
                    borderColor: color,
                  }}
                >
                  <IconComponent className="w-16 h-16" style={{ color }} />
                  <div className="text-lg font-bold text-center text-balance" style={{ color }}>
                    {t(cat.key)}
                  </div>
                </button>
              );
            })}
          </div>
          
          {/* Row 2: Remaining items, centered */}
          {categories.length > 3 && (
            <div className="flex justify-center gap-8">
              {categories.slice(3).map((cat, idx) => {
                const IconComponent = cat.icon;
                return (
                  <button
                    key={idx + 3}
                    onClick={() => handleCategorySelect(cat.key)}
                    className="flex flex-col items-center justify-center w-56 h-56 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-4"
                    style={{
                      borderColor: color,
                    }}
                  >
                    <IconComponent className="w-16 h-16" style={{ color }} />
                    <div className="text-lg font-bold text-center text-balance" style={{ color }}>
                      {t(cat.key)}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const RegisterComplaintStep1b: React.FC = () => {
  const { navigate, setFormData, formData } = useKiosk();
  const { t } = useLanguage();

  const subcategoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    // Electricity subcategories
    'burnt_cable': Flame,
    'cable_cut': Scissors,
    'frequent_power_cuts': RotateCcw,
    'meter_not_working': Gauge,
    'meter_reading_error': AlertTriangle,
    'new_meter_request': Plus,
    'wrong_bill_amount': DollarSign,
    'payment_not_updated': AlertCircle,
    'duplicate_bill': AlertCircle,
    // Water subcategories
    'no_water_supply': Droplet,
    'low_water_pressure': ArrowDown,
    'irregular_supply': Shuffle,
    'low_water_quality': ShieldAlert,
    'pipe_leakage': Droplets,
    'road_water_leakage': Droplets,
    'tank_leakage': Droplets,
    // Gas subcategories
    'strong_gas_smell': AlertTriangle,
    'suspected_leakage': AlertTriangle,
    'emergency_leak': Siren,
    'cylinder_not_delivered': Truck,
    'booking_failed': XCircle,
    'delay_in_delivery': Clock,
    // Waste subcategories
    'missed_collection': Calendar,
    'irregular_collection': Shuffle,
    'no_collection_days': Clock,
    'bin_full': Trash2,
    'illegal_dumping': AlertTriangle,
    'public_area_waste': MapPin,
    'wrong_charges': DollarSign,
    'duplicate_charges': DollarSign,
    // Municipal subcategories
    'new_property_tax_assessment': Receipt,
    'pay_property_tax_current_year': DollarSign,
    'wrong_tax_correction_request': AlertTriangle,
    'apply_new_certificate': Plus,
    'download_reprint_certificate': FileText,
    'correction_name_update': CheckCircle,
    'street_light_not_working': ZapSecond,
    'road_damage_pothole': Wrench,
    'drainage_blockage': AlertTriangle,
  };

  const subcategoryMap: Record<string, Record<string, string[]>> = {
    electricity: {
      'power_outage': ['burnt_cable', 'cable_cut', 'frequent_power_cuts'],
      'billing_issue': ['wrong_bill_amount', 'payment_not_updated', 'duplicate_bill'],
      'meter_connection': ['meter_not_working', 'meter_reading_error', 'new_meter_request'],
    },
    water: {
      'water_quality': ['no_water_supply', 'low_water_pressure', 'irregular_supply', 'low_water_quality'],
      'leakage_damage': ['pipe_leakage', 'road_water_leakage', 'tank_leakage'],
      'billing_issue': ['wrong_bill_amount', 'payment_not_updated', 'duplicate_bill'],
    },
    gas: {
      'gas_leak': ['strong_gas_smell', 'suspected_leakage', 'emergency_leak'],
      'connection_refill': ['cylinder_not_delivered', 'booking_failed', 'delay_in_delivery'],
      'billing_issue': ['wrong_bill_amount', 'payment_not_updated', 'duplicate_bill'],
    },
    waste_management: {
      'garbage_not_collected': ['missed_collection', 'irregular_collection', 'no_collection_days'],
      'overflowing_bin': ['bin_full', 'illegal_dumping', 'public_area_waste'],
      'billing_fee': ['wrong_charges', 'payment_not_updated', 'duplicate_charges'],
    },
    municipal: {
      'property_tax': ['new_property_tax_assessment', 'pay_property_tax_current_year', 'wrong_tax_correction_request'],
      'birth_death_certificate': ['apply_new_certificate', 'download_reprint_certificate', 'correction_name_update'],
      'street_public_issue': ['street_light_not_working', 'road_damage_pothole', 'drainage_blockage'],
    },
  };

  const department = formData.department || 'electricity';
  const categoryKey = formData.categoryKey || '';
  const subcategories = subcategoryMap[department]?.[categoryKey] || [];

  const getDepartmentColor = (dept: string): string => {
    const colors: Record<string, string> = {
      electricity: '#1E90FF',
      water: '#0047AB',
      gas: '#FF8C00',
      waste_management: '#DC143C',
      municipal: '#8B6F47',
    };
    return colors[dept] || '#0A1F44';
  };

  const handleSubcategorySelect = (subcategoryKey: string) => {
    setFormData('subcategoryKey', subcategoryKey);
    setFormData('subcategory', t(subcategoryKey));
    navigate('register-complaint-step2');
  };

  const color = getDepartmentColor(department);

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${formData.category}`} showBack={true} />
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8">
          <div className="grid grid-cols-2 gap-8">
            {subcategories.map((subcatKey, idx) => {
              const IconComponent = subcategoryIconMap[subcatKey] || AlertCircle;
              return (
                <button
                  key={idx}
                  onClick={() => handleSubcategorySelect(subcatKey)}
                  className="flex flex-col items-center justify-center w-56 h-48 bg-white rounded-xl border-4 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg px-4 py-6 gap-3"
                  style={{
                    borderColor: color,
                  }}
                >
                  <IconComponent className="w-12 h-12" style={{ color }} />
                  <div className="text-base font-bold text-center text-balance" style={{ color }}>
                    {t(subcatKey)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterComplaintStep2: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [mobileNo, setMobileNo] = useState(formData.mobileNo || '');

  const handleNumberClick = (num: string) => {
    if (mobileNo.length < 10) {
      const newNo = mobileNo + num;
      setMobileNo(newNo);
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
      navigate('register-complaint-step3');
    }
  };

  const isValidLength = mobileNo.length === 10;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={`${t('register_complaint')} - ${t('mobile_number')}`} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-8 text-center">
          <div className="text-sm text-gray-600 mb-2">
            {t('department')}: {formData.department}
          </div>
          <div className="text-sm text-gray-600 mb-2">
            {t('category')}: {formData.category}
          </div>
          <div className="text-sm text-gray-600 mb-6">
            Subcategory: {formData.subcategory}
          </div>
          <div className="flex items-center gap-8 justify-center mb-4">
            <div className="text-5xl font-bold text-[#0A1F44] text-center min-h-20 flex items-center justify-center">
              {mobileNo ? '+91 ' + mobileNo : ''}
            </div>
            <MicInput onVoiceInput={handleVoiceInput} />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <NumericKeypad
            onNumberClick={handleNumberClick}
            onBackspace={handleBackspace}
            onSubmit={() => {}}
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

export const RegisterComplaintStep3: React.FC = () => {
  const { navigate, formData } = useKiosk();
  const { t } = useLanguage();

  const getDepartmentColor = (dept: string): string => {
    const colors: Record<string, string> = {
      electricity: '#1E90FF',
      water: '#0047AB',
      gas: '#FF8C00',
      waste_management: '#DC143C',
    };
    return colors[dept] || '#0A1F44';
  };

  const color = getDepartmentColor(formData.department || 'electricity');

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('review')} showBack={true} />
      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-lg p-8 border-4 shadow-md" style={{ borderColor: color }}>
            <h3 className="text-2xl font-bold text-center mb-8" style={{ color }}>{t('complaint_summary')}</h3>
            <div className="space-y-6 text-lg">
              <div className="flex justify-between border-b pb-4">
                <span className="font-semibold">{t('department')}:</span>
                <span>{formData.department}</span>
              </div>
              <div className="flex justify-between border-b pb-4">
                <span className="font-semibold">{t('category')}:</span>
                <span>{formData.category}</span>
              </div>
              <div className="flex justify-between border-b pb-4">
                <span className="font-semibold">{t('subcategory')}:</span>
                <span>{formData.subcategory}</span>
              </div>
              <div className="flex justify-between border-b pb-4">
                <span className="font-semibold">{t('mobile')}:</span>
                <span>+91 {formData.mobileNo}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={() => navigate('register-complaint-step2')}
          variant="secondary"
          size="lg"
          className="px-12 py-6 text-2xl font-bold"
        >
          {t('change')}
        </KioskButton>
        <KioskButton
          onClick={() => navigate('register-complaint-step4')}
          variant="primary"
          size="lg"
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('submit')}
        </KioskButton>
      </div>
    </div>
  );
};

export const RegisterComplaintStep4: React.FC = () => {
  const { formData, goHome } = useKiosk();
  const { t } = useLanguage();
  const [refId, setRefId] = useState<string>('');
  const hasSubmitted = React.useRef(false);

  // Generate and persist complaint on mount (only once)
  React.useEffect(() => {
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    // Generate stable reference ID format: CR-YYYYMMDD-XXXX
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const newRefId = `CR-${yyyy}${mm}${dd}-${randomPart}`;
    setRefId(newRefId);
    
    // Persist complaint record to localStorage under 'ns_complaints'
    const complaint: ComplaintRecord = {
      refId: newRefId.toUpperCase(),
      department: formData.department || '',
      categoryKey: formData.categoryKey || '',
      category: formData.category || '',
      subcategoryKey: formData.subcategoryKey || '',
      subcategory: formData.subcategory || '',
      mobile: formData.mobileNo || '',
      createdAt: new Date().toISOString(),
      timestamp: new Date().toISOString(),
      status: 'Submitted',
    };
    
    const existingComplaints = localStorage.getItem('ns_complaints');
    const complaints = existingComplaints ? JSON.parse(existingComplaints) : [];
    complaints.push(complaint);
    localStorage.setItem('ns_complaints', JSON.stringify(complaints));
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-blue-50 to-white">
      <HeaderBar title={t('complaint_registered') || 'Complaint Registered'} showBack={false} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-4xl font-bold text-[#0A1F44] mb-8">{t('complaint_registered') || 'Complaint Registered'}</h2>
        
        <div className="w-full max-w-2xl bg-white rounded-lg p-8 border-2 border-blue-500 mb-8">
          <div className="space-y-4 text-lg">
            <div className="flex justify-between">
              <span className="font-semibold">{t('reference') || 'Reference'}:</span>
              <span className="font-bold text-[#FF9933]">{refId}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">{t('category') || 'Category'}:</span>
              <span>{formData.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">{t('mobile') || 'Mobile'}:</span>
              <span>{formData.mobileNo}</span>
            </div>
            <div className="border-t-2 border-gray-300 pt-4 mt-4">
              <div className="text-base text-gray-600">
                <strong>{t('address') || 'Address'}:</strong>
                <p className="mt-2">{formData.address}</p>
              </div>
            </div>
            <div className="border-t-2 border-gray-300 pt-4">
              <div className="text-base text-gray-600">
                <strong>{t('description') || 'Description'}:</strong>
                <p className="mt-2">{formData.description}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-xl text-gray-700">{t('sms_email_confirmation') || 'SMS and email confirmation sent to'} {formData.mobileNo}</p>
        </div>

        <KioskButton
          onClick={goHome}
          variant="primary"
          size="lg"
          className="px-12 py-6 text-2xl"
        >
          {t('return_home') || 'Return to Home'}
        </KioskButton>
      </div>
    </div>
  );
};

export const TrackComplaintStep1: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [refNo, setRefNo] = useState(formData.referenceNo || '');

  // Validate reference format: CR-YYYYMMDD-XXXX (example: CR-20260226-2667)
  const isValidFormat = /^CR-\d{8}-\d{4}$/.test(refNo);

  const handleCharClick = (char: string) => {
    if (refNo.length < 17) {
      const newRef = refNo + char;
      setRefNo(newRef.toUpperCase());
    }
  };

  const handleBackspace = () => {
    setRefNo(refNo.slice(0, -1));
  };

  const handleSubmit = () => {
    if (isValidFormat) {
      setFormData('referenceNo', refNo);
      navigate('track-complaint-step2');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('track_complaint_enter_reference')} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-6 text-center">
          <div className="text-sm text-gray-500 mb-2">
            {t('enter_reference_format')}
          </div>
          <div className="text-5xl font-bold text-[#0A1F44] text-center min-h-20 flex items-center justify-center">
            {refNo || ''}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <AlphaNumKeypad
            onCharClick={handleCharClick}
            onBackspace={handleBackspace}
            onSubmit={handleSubmit}
            submitLabel={t('search')}
            disableSubmit={!isValidFormat}
          />
        </div>
      </div>
      <div className="p-8 flex gap-4 justify-center items-center flex-shrink-0">
        <KioskButton
          onClick={handleSubmit}
          variant="primary"
          size="lg"
          disabled={!isValidFormat}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('search')}
        </KioskButton>
      </div>
    </div>
  );
};

export const TrackComplaintStep1Mobile: React.FC = () => {
  const { navigate, formData, setFormData } = useKiosk();
  const { t } = useLanguage();
  const [mobileNo, setMobileNo] = useState(formData.trackMobileNo || '');

  const handleNumberClick = (num: string) => {
    if (mobileNo.length < 10) {
      const newNo = mobileNo + num;
      setMobileNo(newNo);
    }
  };

  const handleBackspace = () => {
    setMobileNo(mobileNo.slice(0, -1));
  };

  const handleVoiceInput = (value: string) => {
    setMobileNo(value);
  };

  const handleSubmit = () => {
    if (mobileNo.length === 10) {
      setFormData('trackMobileNo', mobileNo);
      navigate('track-complaint-step2-mobile');
    }
  };

  const isValidLength = mobileNo.length === 10;

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('track_complaint_enter_mobile')} showBack={true} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="mb-6 text-center">
          <div className="text-sm text-gray-500 mb-2">
            {t('enter_10_digit_mobile')}
          </div>
          <div className="flex items-center gap-8 justify-center mb-4">
            <div className="text-5xl font-bold text-[#0A1F44] text-center min-h-20 flex items-center justify-center">
              {mobileNo ? '+91 ' + mobileNo : ''}
            </div>
            <MicInput onVoiceInput={handleVoiceInput} />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <NumericKeypad
            onNumberClick={handleNumberClick}
            onBackspace={handleBackspace}
            onSubmit={handleSubmit}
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
          onClick={handleSubmit}
          variant="primary"
          size="lg"
          disabled={!isValidLength}
          className="px-16 py-6 text-2xl font-bold"
        >
          {t('search')}
        </KioskButton>
      </div>
    </div>
  );
};

export const TrackComplaintStep2Mobile: React.FC = () => {
  const { goHome } = useKiosk();
  const { t } = useLanguage();

  // Demo mode: Always show fixed status card
  const demoComplaint = {
    name: 'Reina Mercy',
    number: '9994171683',
    status: 'Assigned',
    issue: 'Power Outage'
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('complaint_status')} showBack={false} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-2xl">
          <div className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('complaint_status')}
          </div>
          
          <div className="bg-blue-50 rounded-lg p-8 border-2 border-[#0A1F44] mb-8">
            <div className="text-xl text-gray-700 mb-6 text-center">{t('current_status')}</div>
            <div className="space-y-4 text-base text-gray-700">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Name:</span>
                <span className="font-bold text-[#0A1F44]">{demoComplaint.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Mobile Number:</span>
                <span className="font-bold text-[#0A1F44]">+91 {demoComplaint.number}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Status:</span>
                <span className="text-2xl font-bold text-[#FF9933]">{demoComplaint.status}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Issue:</span>
                <span className="font-bold text-[#0A1F44]">{demoComplaint.issue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 flex gap-6 justify-center flex-shrink-0">
        <KioskButton
          onClick={goHome}
          variant="primary"
          size="lg"
          className="px-12 py-6 text-2xl"
        >
          {t('done')}
        </KioskButton>
      </div>
    </div>
  );
};

export const TrackComplaintStep2: React.FC = () => {
  const { goHome } = useKiosk();
  const { t } = useLanguage();

  // Demo mode: Always show fixed status card
  const demoComplaint = {
    name: 'Reina Mercy',
    number: '9994171683',
    status: 'Assigned',
    issue: 'Power Outage'
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={t('complaint_status')} showBack={false} />
      <div className="flex-1 p-8 flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-2xl">
          <div className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('complaint_status')}
          </div>
          
          <div className="bg-blue-50 rounded-lg p-8 border-2 border-[#0A1F44] mb-8">
            <div className="text-xl text-gray-700 mb-6 text-center">{t('current_status')}</div>
            <div className="space-y-4 text-base text-gray-700">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Name:</span>
                <span className="font-bold text-[#0A1F44]">{demoComplaint.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Mobile Number:</span>
                <span className="font-bold text-[#0A1F44]">+91 {demoComplaint.number}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Status:</span>
                <span className="text-2xl font-bold text-[#FF9933]">{demoComplaint.status}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Issue:</span>
                <span className="font-bold text-[#0A1F44]">{demoComplaint.issue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 flex gap-6 justify-center flex-shrink-0">
        <KioskButton
          onClick={goHome}
          variant="primary"
          size="lg"
          className="px-12 py-6 text-2xl"
        >
          {t('done')}
        </KioskButton>
      </div>
    </div>
  );
};
