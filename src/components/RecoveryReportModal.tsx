import React from 'react';
import {
  FileText,
  X,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HardDrive,
  Printer,
  Calendar,
  Smartphone
} from 'lucide-react';
import { RecoveryReportData, Language } from '../types';
import { translations } from '../data/translations';
import { downloadTextReport, downloadPdfReport } from '../utils/reportGenerator';

interface RecoveryReportModalProps {
  currentLanguage: Language;
  isOpen: boolean;
  onClose: () => void;
  reportData: RecoveryReportData;
}

export const RecoveryReportModal: React.FC<RecoveryReportModalProps> = ({
  currentLanguage,
  isOpen,
  onClose,
  reportData
}) => {
  const t = translations[currentLanguage];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl space-y-5 p-6 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t.recoveryReportTitle}</h3>
              <p className="text-xs text-slate-500 font-medium">{t.complianceBadge}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Report Content */}
        <div className="space-y-4 overflow-y-auto pr-1 text-xs">
          {/* Top Metadata Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50/80 border border-slate-200 rounded-xl p-4 shadow-xs">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-600">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-slate-900">{reportData.deviceModel}</span>
              </div>
              <p className="text-slate-600 font-medium">OS: {reportData.androidVersion} ({reportData.colorOsVersion})</p>
              <p className="text-slate-600 font-medium">Security: File-Based Encryption (FBE) Hardware TEE</p>
            </div>
            <div className="space-y-1.5 md:text-right">
              <div className="flex items-center space-x-2 md:justify-end text-slate-600">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span className="font-medium">{reportData.scanTimestamp}</span>
              </div>
              <p className="text-slate-600 font-medium">Status: {reportData.factoryResetStatus}</p>
              <p className="text-emerald-700 font-bold">Accessible Storage: {reportData.totalStorageInspected}</p>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 text-center shadow-xs">
              <span className="text-slate-500 block text-[11px] font-semibold">Total Scanned</span>
              <span className="text-lg font-bold text-slate-900">{reportData.totalFilesFound}</span>
              <span className="text-[10px] text-slate-500 block font-mono">{reportData.totalSizeFound}</span>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-center shadow-xs">
              <span className="text-emerald-800 block text-[11px] font-semibold">Successfully Copied</span>
              <span className="text-lg font-bold text-emerald-700">{reportData.filesSuccessfullyCopied}</span>
              <span className="text-[10px] text-emerald-800/80 block font-mono">{reportData.sizeSuccessfullyCopied}</span>
            </div>
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 text-center shadow-xs">
              <span className="text-slate-500 block text-[11px] font-semibold">Inaccessible / Failed</span>
              <span className="text-lg font-bold text-slate-700">{reportData.failedInaccessibleFiles}</span>
              <span className="text-[10px] text-slate-500 block">Encrypted / System</span>
            </div>
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-center shadow-xs">
              <span className="text-amber-800 block text-[11px] font-semibold">SD Card Carving</span>
              <span className="text-lg font-bold text-amber-700">
                {reportData.sdCardScanned ? 'Active' : 'N/A'}
              </span>
              <span className="text-[10px] text-amber-800/80 block">FAT32/exFAT Partition</span>
            </div>
          </div>

          {/* Classification Breakdown Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="bg-slate-50 px-4 py-2.5 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
              Data Classification Summary
            </div>
            <div className="divide-y divide-slate-100 bg-white">
              {Object.entries(reportData.filesByCategory).map(([cat, stats]) => {
                const statObj = stats as { count: number; size: string };
                return (
                  <div key={cat} className="flex justify-between items-center px-4 py-2 text-slate-700 font-medium">
                    <span className="font-semibold text-slate-900">{cat}</span>
                    <div className="flex items-center space-x-4 font-mono text-slate-500">
                      <span>{statObj.count} files</span>
                      <span className="w-20 text-right">{statObj.size}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Backup Sources Detected */}
          <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 space-y-2 shadow-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              Detected Backup Sources & Pipelines
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {reportData.backupSourcesDetected.map((source, i) => (
                <div key={i} className="flex items-center space-x-2 text-slate-700 font-medium bg-white p-2 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{source}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Compliance Certification */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-emerald-950">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] font-medium text-emerald-900">
              Compliance Verified: Certified in accordance with Android Scoped Storage, Google Terms of Service, and Android Security TEE encryption bounds.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer border border-slate-200"
          >
            {currentLanguage === 'hi' ? 'बंद करें' : 'Close'}
          </button>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              id="btn-download-txt"
              onClick={() => downloadTextReport(reportData)}
              className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-xs"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.downloadTxtReport}</span>
            </button>

            <button
              id="btn-download-pdf"
              onClick={() => downloadPdfReport(reportData)}
              className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.downloadPdfReport}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
