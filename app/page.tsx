'use client';

import { KioskProvider } from '@/lib/kiosk-context';
import { LanguageProvider } from '@/lib/language-context';
import { KioskContainer } from '@/components/kiosk/kiosk-container';

export default function Home() {
  return (
    <LanguageProvider>
      <KioskProvider>
        <KioskContainer />
      </KioskProvider>
    </LanguageProvider>
  );
}
