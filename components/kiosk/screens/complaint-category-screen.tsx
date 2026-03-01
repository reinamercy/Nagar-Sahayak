'use client';

import React from 'react';
import { useKiosk } from '@/lib/kiosk-context';
import { useLanguage } from '@/lib/language-context';
import { RegisterComplaintStep1 } from '../flows/complaint-flow';

// This component directly renders RegisterComplaintStep1
// No intermediate category selection screen - goes directly to subcategory after department
export const ComplaintCategoryScreen: React.FC = () => {
  return <RegisterComplaintStep1 />;
};
