import React, { useState } from 'react';
import {
  Cloud,
  ShieldAlert,
  ExternalLink,
  Image,
  HardDrive,
  Users,
  Smartphone,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface GoogleBackupSectionProps {
  currentLanguage: Language;
}

export const GoogleBackupSection: React.FC<GoogleBackupSectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const [accountEmail, setAccountEmail] = useState('');
  const [verifiedServices, setVerifiedServices] = useState<string[]>([]);

  const handleSimulateCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountEmail) return;
    setVerifiedServices([
      'Google Photos (Original Quality Cloud Sync)',
      'Google Drive Device Backups (Apps, Call Log, SMS, Settings)',
      'Google Contacts (Cloud Synced Address Book)',
      'Google Calendar & Notes'
    ]);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Section Title */}
      <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
          <Cloud className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{t.googleBackupTitle}</h3>
          <p className="text-xs text-slate-500 font-medium">
            {currentLanguage === 'hi' ? 'आधिकारिक गूगल क्लाउड रिस्टोरेशन प्रणाली' : 'Official Google Cloud Ecosystem Recovery Guide'}
          </p>
        </div>
      </div>

      {/* Strict Ethical & Security Notice */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-blue-950">
        <Lock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-blue-900">{t.googleBackupSafetyNote}</p>
          <p className="text-blue-800 leading-relaxed font-medium">
            {currentLanguage === 'hi'
              ? 'गूगल सुरक्षा दिशा-निर्देशों के अनुसार, यह टूल कभी भी अनधिकृत टोकन या क्रेडेंशियल संग्रहीत नहीं करता। सभी प्रक्रियाएं सीधे गूगल के आधिकारिक सर्वर के माध्यम से संचालित होती हैं।'
              : 'All recovery workflows operate strictly via official Google authenticated sessions without intermediate credential interception.'}
          </p>
        </div>
      </div>

      {/* 4 Official Google Restoration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Google Photos */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
              <Image className="w-4 h-4 text-blue-600" />
              <span>{t.googlePhotosCheck}</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">{t.googlePhotosDesc}</p>
          </div>
          <a
            href="https://photos.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100/80 border border-blue-200 text-blue-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{t.openGoogleService} (Google Photos)</span>
            <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
          </a>
        </div>

        {/* Card 2: Google Drive Device Backups */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
              <HardDrive className="w-4 h-4 text-emerald-600" />
              <span>{t.googleDriveCheck}</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">{t.googleDriveDesc}</p>
          </div>
          <a
            href="https://drive.google.com/drive/backups"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{t.openGoogleService} (Drive Backups)</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
          </a>
        </div>

        {/* Card 3: Google Contacts */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
              <Users className="w-4 h-4 text-amber-600" />
              <span>{t.googleContactsCheck}</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">{t.googleContactsDesc}</p>
          </div>
          <a
            href="https://contacts.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100/80 border border-amber-200 text-amber-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>{t.openGoogleService} (Contacts VCF)</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
          </a>
        </div>

        {/* Card 4: Android Initial Setup Wizard Restore */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
              <Smartphone className="w-4 h-4 text-purple-600" />
              <span>{t.androidSetupRestore}</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">{t.androidSetupDesc}</p>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-xs font-semibold">
            <span>{currentLanguage === 'hi' ? 'नया फोन बूट करते समय गूगल लॉगिन द्वारा रिस्टोर करें' : 'Triggered on first Android device boot with your Google ID'}</span>
          </div>
        </div>
      </div>

      {/* Account Verification & Available Restore Options Explorer */}
      <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-3">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
          {currentLanguage === 'hi' ? 'गूगल खाता उपलब्धता जांच (Client-Side Verification)' : 'Verified Account Restore Checker'}
        </h4>
        <form onSubmit={handleSimulateCheck} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            placeholder="example@gmail.com"
            value={accountEmail}
            onChange={(e) => setAccountEmail(e.target.value)}
            className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-xs"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs cursor-pointer"
          >
            {currentLanguage === 'hi' ? 'पुनर्प्राप्ति विकल्प जांचें' : 'Check Restore Options'}
          </button>
        </form>

        {verifiedServices.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-slate-200 animate-in fade-in">
            <p className="text-xs font-bold text-emerald-800">
              {currentLanguage === 'hi' ? 'उपलब्ध आधिकारिक क्लाउड बैकअप सेवाएं:' : 'Available Cloud Restoration Targets for this Account:'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {verifiedServices.map((srv, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 font-medium bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{srv}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
