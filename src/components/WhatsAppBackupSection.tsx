import React from 'react';
import {
  MessageSquare,
  ShieldCheck,
  Lock,
  Database,
  Image,
  FileText,
  CheckCircle2,
  FolderOpen,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { ScannedFile, Language } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';

interface WhatsAppBackupSectionProps {
  currentLanguage: Language;
  files: ScannedFile[];
  onOpenRecoveryDestination: () => void;
}

export const WhatsAppBackupSection: React.FC<WhatsAppBackupSectionProps> = ({
  currentLanguage,
  files,
  onOpenRecoveryDestination
}) => {
  const t = translations[currentLanguage];

  const waFiles = files.filter((f) => f.category === 'whatsapp');
  const dbFiles = waFiles.filter((f) => f.isWhatsAppBackupDb);
  const mediaFiles = waFiles.filter((f) => !f.isWhatsAppBackupDb);
  const totalWaBytes = waFiles.reduce((acc, f) => acc + f.sizeBytes, 0);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.whatsappTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">{t.whatsappPathFound}</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 self-start sm:self-auto">
          {waFiles.length} WhatsApp Items ({formatBytes(totalWaBytes)})
        </span>
      </div>

      {/* Strict Privacy & Crypt Non-Decryption Notice */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-emerald-950">
        <Lock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-emerald-900">{t.whatsappNotice}</p>
          <p className="text-emerald-800 leading-relaxed font-medium">
            {currentLanguage === 'hi'
              ? 'व्हाट्सएप का चैट बैकअप हार्डवेयर एवं उपयोगकर्ता कुंजी (crypt14/crypt15) से सुरक्षित रहता है। यह टूल केवल आधिकारिक फाइलों को सुरक्षित बैकअप गंतव्य तक कॉपी करता है ताकि आप नए फोन पर आधिकारिक रिस्टोर प्रक्रिया चला सकें।'
              : 'End-to-end encryption keys are held strictly on WhatsApp secure servers and your device SIM/OTP. This tool safely archives and migrates raw database and media containers for authentic in-app restoration.'}
          </p>
        </div>
      </div>

      {/* Detected WhatsApp Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Databases */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-emerald-600" />
              <span>{t.whatsappLocalBackup}</span>
            </div>
            <span className="text-emerald-700 font-semibold">{dbFiles.length} Files</span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {dbFiles.map((db) => (
              <div
                key={db.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 text-xs shadow-xs"
              >
                <div className="truncate max-w-[200px]" title={db.name}>
                  <span className="font-mono text-slate-800 font-medium">{db.name}</span>
                </div>
                <span className="font-mono text-slate-500 text-[11px] font-medium">{formatBytes(db.sizeBytes)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Media */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900">
            <div className="flex items-center space-x-2">
              <Image className="w-4 h-4 text-blue-600" />
              <span>{t.whatsappMediaRecovery}</span>
            </div>
            <span className="text-blue-700 font-semibold">{mediaFiles.length} Media Files</span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {mediaFiles.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 text-xs shadow-xs"
              >
                <div className="truncate max-w-[200px]" title={m.name}>
                  <span className="text-slate-800 font-medium">{m.name}</span>
                </div>
                <span className="font-mono text-slate-500 text-[11px] font-medium">{formatBytes(m.sizeBytes)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official WhatsApp Restoration Guide */}
      <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5 space-y-3">
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
          <HelpCircle className="w-4 h-4 text-emerald-600" />
          <span>{t.whatsappRestoreWorkflow}</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-700">
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
            <span className="font-bold text-emerald-700">Step 1:</span>
            <p className="text-slate-600 font-medium">{t.whatsappRestoreStep1}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
            <span className="font-bold text-emerald-700">Step 2:</span>
            <p className="text-slate-600 font-medium">{t.whatsappRestoreStep2}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
            <span className="font-bold text-emerald-700">Step 3:</span>
            <p className="text-slate-600 font-medium">{t.whatsappRestoreStep3}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs">
            <span className="font-bold text-emerald-700">Step 4:</span>
            <p className="text-slate-600 font-medium">{t.whatsappRestoreStep4}</p>
          </div>
        </div>
      </div>

      {/* Trigger Action */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onOpenRecoveryDestination}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <FolderOpen className="w-4 h-4" />
          <span>{currentLanguage === 'hi' ? 'व्हाट्सएप डेटा को OPPO_Recovery में कॉपी करें' : 'Backup WhatsApp to OPPO_Recovery/'}</span>
        </button>
      </div>
    </div>
  );
};
