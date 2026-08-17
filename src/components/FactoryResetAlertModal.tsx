import React from 'react';
import {
  AlertTriangle,
  X,
  ShieldAlert,
  Cloud,
  Image,
  HardDrive,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Lock
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FactoryResetAlertModalProps {
  currentLanguage: Language;
  isOpen: boolean;
  onClose: () => void;
  onNavigateToGoogle: () => void;
  onNavigateToWhatsApp: () => void;
  onNavigateToSdCard: () => void;
}

export const FactoryResetAlertModal: React.FC<FactoryResetAlertModalProps> = ({
  currentLanguage,
  isOpen,
  onClose,
  onNavigateToGoogle,
  onNavigateToWhatsApp,
  onNavigateToSdCard
}) => {
  const t = translations[currentLanguage];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl space-y-5 p-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t.factoryResetTitle}</h3>
              <p className="text-xs text-slate-500 font-medium">
                {currentLanguage === 'hi' ? 'हार्डवेयर एन्क्रिप्शन एवं डेटा अखंडता संज्ञान' : 'Hardware File-Based Encryption Advisory'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Required Statement */}
        <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 leading-relaxed space-y-2">
          <p className="font-bold text-sm text-amber-900">
            "{t.factoryResetWarning}"
          </p>
          <p className="text-amber-800 font-medium">
            {currentLanguage === 'hi'
              ? 'ColorOS एवं आधुनिक एंड्रॉइड डिवाइस हार्डवेयर-समर्थित FBE (File-Based Encryption) का उपयोग करते हैं। जब कोई फोन फ़ैक्टरी रीसेट किया जाता है, तो TEE सुरक्षा चिप से एन्क्रिप्शन मास्टर कीज़ स्थायी रूप से नष्ट हो जाती हैं।'
              : 'Modern OPPO/Android devices employ dedicated hardware cryptographic keys. Erased internal memory blocks become indistinguishable from random noise once master keys are purged by the Android OS.'}
          </p>
        </div>

        {/* 5 Real, Viable Alternate Recovery Avenues */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            {currentLanguage === 'hi' ? 'उपलब्ध आधिकारिक रिकवरी विकल्प' : 'Viable Alternate Recovery Paths:'}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                onClose();
                onNavigateToGoogle();
              }}
              className="p-3.5 rounded-xl bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-blue-500 text-left transition-all group cursor-pointer shadow-xs"
            >
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 mb-1">
                <Image className="w-4 h-4 text-blue-600" />
                <span>{t.factoryResetAdvice2}</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Photos, Contacts & Drive backups</p>
            </button>

            <button
              onClick={() => {
                onClose();
                onNavigateToWhatsApp();
              }}
              className="p-3.5 rounded-xl bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-emerald-500 text-left transition-all group cursor-pointer shadow-xs"
            >
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 mb-1">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>{t.factoryResetAdvice3}</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Cloud WhatsApp chat histories</p>
            </button>

            <button
              onClick={() => {
                onClose();
                onNavigateToSdCard();
              }}
              className="p-3.5 rounded-xl bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-amber-500 text-left transition-all group cursor-pointer shadow-xs"
            >
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 mb-1">
                <HardDrive className="w-4 h-4 text-amber-600" />
                <span>{t.factoryResetAdvice4}</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Unencrypted FAT32/exFAT card carving</p>
            </button>

            <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-left shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 mb-1">
                <Cloud className="w-4 h-4 text-purple-600" />
                <span>{t.factoryResetAdvice5}</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">HeyTap Cloud / OPPO Account backups</p>
            </div>
          </div>
        </div>

        {/* Scam Warning Notice */}
        <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-rose-950">
          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <p className="text-rose-800 font-medium">{t.warningScamNotice}</p>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
          >
            {currentLanguage === 'hi' ? 'समझ गया' : 'I Understand'}
          </button>
        </div>
      </div>
    </div>
  );
};
