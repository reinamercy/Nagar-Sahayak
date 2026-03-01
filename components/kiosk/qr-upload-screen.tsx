'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { HeaderBar } from './header-bar';
import { KioskButton } from './kiosk-button';
import { CheckCircle2 } from 'lucide-react';

interface QRUploadScreenProps {
  title: string;
  documentName: string;
  onUploadComplete: () => void;
  onBack: () => void;
}

export const QRUploadScreen: React.FC<QRUploadScreenProps> = ({
  title,
  documentName,
  onUploadComplete,
  onBack,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Simulate QR scanning and upload
  useEffect(() => {
    if (isUploading) {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setIsUploading(false);
            setIsUploaded(true);
            onUploadComplete();
            return 100;
          }
          return prev + Math.random() * 30;
        });
      }, 300);

      return () => clearInterval(progressInterval);
    }
  }, [isUploading, onUploadComplete]);

  return (
    <div className="flex flex-col h-screen bg-white">
      <HeaderBar title={title} showBack={true} />

      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-8 max-w-2xl">
          {!isUploaded ? (
            <>
              {/* QR Code Display */}
              <div className="bg-gray-100 p-8 rounded-lg border-4 border-dashed border-gray-400 flex items-center justify-center" style={{ width: '400px', height: '400px' }}>
                <Image
                  src="/qr-upload.png"
                  alt="QR Code"
                  width={320}
                  height={320}
                  className="object-contain max-w-full max-h-full"
                  priority
                />
              </div>

              {/* Instructions */}
              <div className="text-center">
                <h2 className="text-3xl font-bold text-[#0A1F44] mb-4">
                  Scan to upload {documentName}
                </h2>
                <p className="text-xl text-gray-600">
                  Use your mobile device to scan the QR code above
                </p>
              </div>

              {/* Auto-start Upload button or waiting message */}
              {!isUploading && (
                <KioskButton
                  onClick={() => setIsUploading(true)}
                  variant="primary"
                  size="lg"
                  className="px-16 py-6 text-2xl font-bold"
                >
                  Document Scanned - Upload Now
                </KioskButton>
              )}

              {/* Progress Bar */}
              {isUploading && (
                <div className="w-full max-w-md">
                  <div className="text-lg font-semibold text-[#0A1F44] mb-3">
                    Uploading {documentName}...
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-[#FF9933] h-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <div className="text-sm text-gray-600 mt-2 text-center">
                    {Math.min(Math.round(uploadProgress), 100)}%
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Success Message */}
              <CheckCircle2 className="w-32 h-32 text-green-600" />
              <div className="text-center">
                <h2 className="text-3xl font-bold text-green-600 mb-4">
                  {documentName} Uploaded Successfully!
                </h2>
                <p className="text-xl text-gray-600">
                  Your document has been received and is being processed
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      {isUploaded && (
        <div className="flex-shrink-0 p-8 flex justify-center gap-4">
          <KioskButton
            onClick={onBack}
            variant="primary"
            size="lg"
            className="px-16 py-6 text-2xl font-bold"
          >
            Continue
          </KioskButton>
        </div>
      )}
    </div>
  );
};
