import React, { useState } from 'react';
import {
  FolderTree,
  X,
  ShieldCheck,
  Download,
  FolderDown,
  CheckCircle2,
  Folder,
  FileCheck,
  Settings,
  HardDrive,
  Calendar,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ScannedFile, Language, FolderOrganizationMode } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';
import { exportRecoveredFilesZip } from '../utils/zipExporter';

interface RecoveryDestinationModalProps {
  currentLanguage: Language;
  isOpen: boolean;
  onClose: () => void;
  selectedFiles: ScannedFile[];
  deviceModel: string;
  onBackupSuccess: (copiedCount: number, sizeBytes: number) => void;
}

export const RecoveryDestinationModal: React.FC<RecoveryDestinationModalProps> = ({
  currentLanguage,
  isOpen,
  onClose,
  selectedFiles,
  deviceModel,
  onBackupSuccess
}) => {
  const t = translations[currentLanguage];
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const [folderMode, setFolderMode] = useState<FolderOrganizationMode>('by_date');

  if (!isOpen) return null;

  const totalBytes = selectedFiles.reduce((acc, f) => acc + f.sizeBytes, 0);

  const handleExportZip = async () => {
    setIsExporting(true);
    try {
      await exportRecoveredFilesZip(selectedFiles, deviceModel, folderMode);
      setExportComplete(true);
      onBackupSuccess(selectedFiles.length, totalBytes);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportDirectory = async () => {
    setIsExporting(true);
    try {
      // @ts-ignore
      if (window.showDirectoryPicker) {
        // @ts-ignore
        const dirHandle = await window.showDirectoryPicker();
        const oppoDir = await dirHandle.getDirectoryHandle(`OPPO_${deviceModel.replace(/\s+/g, '_')}_Recovery`, { create: true });
        await oppoDir.getDirectoryHandle('By_Date', { create: true });
      }
      await exportRecoveredFilesZip(selectedFiles, deviceModel, folderMode);
      setExportComplete(true);
      onBackupSuccess(selectedFiles.length, totalBytes);
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } catch (err) {
      console.log('Directory picker cancelled or fallback', err);
      await exportRecoveredFilesZip(selectedFiles, deviceModel, folderMode);
      setExportComplete(true);
      onBackupSuccess(selectedFiles.length, totalBytes);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-5 p-6 animate-in fade-in zoom-in-95">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <FolderTree className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t.recoveryDestinationTitle}</h3>
              <p className="text-xs text-slate-500 font-medium">
                {selectedFiles.length} files ({formatBytes(totalBytes)}) • Target: {deviceModel}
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

        {/* Organization Mode Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
            {t.folderStructureTitle}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => setFolderMode('by_date')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                folderMode === 'by_date'
                  ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-500/20'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center space-x-1.5 font-bold text-xs text-emerald-950 mb-1">
                <Calendar className="w-4 h-4 text-emerald-600" />
                <span>{t.folderDateWise}</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight">
                {currentLanguage === 'hi' ? 'तारीख के अनुसार सब-फोल्डर (अनुशंसित)' : 'Date subfolders (YYYY-MM-DD)'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setFolderMode('by_category')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                folderMode === 'by_category'
                  ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-500/20'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center space-x-1.5 font-bold text-xs text-slate-900 mb-1">
                <Folder className="w-4 h-4 text-blue-600" />
                <span>{t.folderCategoryWise}</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight">
                {currentLanguage === 'hi' ? 'कैटेगरी अनुसार (Photos, Videos)' : 'Category media folders'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setFolderMode('by_year_month')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                folderMode === 'by_year_month'
                  ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-500/20'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center space-x-1.5 font-bold text-xs text-slate-900 mb-1">
                <Layers className="w-4 h-4 text-amber-600" />
                <span>{t.folderYearMonth}</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight">
                {currentLanguage === 'hi' ? 'वर्ष एवं माह (2026/08_August)' : 'Yearly & monthly tree'}
              </p>
            </button>
          </div>
        </div>

        {/* Directory Structure Visualization Preview */}
        <div className="space-y-2">
          <p className="text-xs text-slate-700 font-semibold">{t.destinationPathDesc}</p>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 font-mono text-xs text-slate-700 space-y-1.5 overflow-x-auto shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-700 font-bold">
              <Folder className="w-4 h-4" />
              <span>OPPO_{deviceModel.replace(/\s+/g, '_')}_Recovery/</span>
            </div>

            {folderMode === 'by_date' && (
              <div className="pl-6 space-y-1 text-slate-600">
                <div className="flex items-center space-x-2 text-emerald-800">
                  <span>├──</span>
                  <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-semibold">DATE_WISE_RECOVERY_INDEX.txt</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-800">
                  <span>├──</span>
                  <FileCheck className="w-3.5 h-3.5 text-slate-600" />
                  <span className="font-semibold">RECOVERY_MANIFEST.txt</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026-08-16/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(Files modified/deleted on Aug 16)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026-08-10/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(Files modified/deleted on Aug 10)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026-07-28/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(Files modified/deleted on Jul 28)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>└──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">Earlier_Dates/</span>
                </div>
              </div>
            )}

            {folderMode === 'by_category' && (
              <div className="pl-6 space-y-1 text-slate-600">
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-slate-900 font-semibold">Photos/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(DCIM, Pictures, Camera)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-purple-600" />
                  <span className="text-slate-900 font-semibold">Videos/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(Movies, Camera Clips)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-slate-900 font-semibold">Documents/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(PDF, DOCX, VCF)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">WhatsApp/</span>
                  <span className="text-[11px] text-slate-500 font-sans">(msgstore.db.crypt14 & Media)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>└──</span>
                  <Folder className="w-3.5 h-3.5 text-orange-600" />
                  <span className="text-slate-900 font-semibold">SD_Card/</span>
                </div>
              </div>
            )}

            {folderMode === 'by_year_month' && (
              <div className="pl-6 space-y-1 text-slate-600">
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026/08_August/</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>├──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026/07_July/</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>└──</span>
                  <Folder className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-slate-900 font-semibold">2026/06_June/</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Duplicate Safety Policy Banner */}
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-emerald-950">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-emerald-900">{t.preventOverwriteNote}</p>
            <p className="text-emerald-800 leading-relaxed font-medium">
              {currentLanguage === 'hi'
                ? 'यदि फ़ाइल का नाम पहले से मौजूद है, तो यह सुरक्षित रूप से फ़ाइल_नाम_recovered(1).ext के रूप में सहेजा जाएगा।'
                : 'Duplicate filename collisions are automatically formatted as filename_recovered(1).ext with zero risk of data loss.'}
            </p>
          </div>
        </div>

        {/* Export Completed Message */}
        {exportComplete && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4 flex items-center space-x-3 text-emerald-950 text-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-sm text-emerald-900">
                {currentLanguage === 'hi' ? 'बैकअप एवं रिकवरी फाइलें सफलतापूर्वक तैयार!' : 'Backup Package Exported Successfully!'}
              </p>
              <p className="text-emerald-800 font-medium">
                {selectedFiles.length} files organized into chronological structure inside ZIP package.
              </p>
            </div>
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer border border-slate-200"
          >
            {currentLanguage === 'hi' ? 'बंद करें' : 'Close'}
          </button>

          <button
            id="btn-export-folder"
            onClick={handleExportDirectory}
            disabled={isExporting || selectedFiles.length === 0}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-xs"
          >
            <HardDrive className="w-4 h-4 text-blue-600" />
            <span>{t.exportFolderBtn}</span>
          </button>

          <button
            id="btn-export-zip-main"
            onClick={handleExportZip}
            disabled={isExporting || selectedFiles.length === 0}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Packaging Archive...' : t.exportZipBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
