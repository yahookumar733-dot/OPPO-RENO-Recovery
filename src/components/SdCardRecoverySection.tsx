import React, { useState } from 'react';
import {
  HardDrive,
  RefreshCw,
  FolderOpen,
  CheckSquare,
  Square,
  Eye,
  FileCheck,
  AlertTriangle,
  FolderDown,
  FileSearch
} from 'lucide-react';
import { ScannedFile, Language, DeviceInfo } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';

interface SdCardRecoverySectionProps {
  currentLanguage: Language;
  device: DeviceInfo;
  files: ScannedFile[];
  onToggleSelectFile: (id: string) => void;
  onPreviewFile: (file: ScannedFile) => void;
  onOpenRecoveryDestination: () => void;
}

export const SdCardRecoverySection: React.FC<SdCardRecoverySectionProps> = ({
  currentLanguage,
  device,
  files,
  onToggleSelectFile,
  onPreviewFile,
  onOpenRecoveryDestination
}) => {
  const t = translations[currentLanguage];
  const [isScanningSd, setIsScanningSd] = useState(false);
  const [sdProgress, setSdProgress] = useState(100);

  const sdFiles = files.filter((f) => f.category === 'sdcard' || f.storageLocation === 'SD_CARD');
  const deletedCandidates = sdFiles.filter((f) => f.status === 'DELETED_CANDIDATE');
  const accessibleSd = sdFiles.filter((f) => f.status === 'ACCESSIBLE');
  const selectedSdCount = sdFiles.filter((f) => f.isSelected).length;

  const handleDeepScanSd = () => {
    setIsScanningSd(true);
    setSdProgress(0);
    const interval = setInterval(() => {
      setSdProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanningSd(false);
          return 100;
        }
        return prev + 25;
      });
    }, 250);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{t.sdCardTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">
              {device.sdCardPresent
                ? `${device.sdCardSizeGb} GB Partition • FAT32/exFAT Storage`
                : 'No MicroSD Card Inserted'}
            </p>
          </div>
        </div>

        {device.sdCardPresent && (
          <button
            onClick={handleDeepScanSd}
            disabled={isScanningSd}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanningSd ? 'animate-spin' : ''}`} />
            <span>{isScanningSd ? `Scanning (${sdProgress}%)...` : t.sdScanBtn}</span>
          </button>
        )}
      </div>

      {/* SD Card Technical Explanation */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-amber-950">
        <FileSearch className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-amber-900">
            {currentLanguage === 'hi' ? 'एसडी कार्ड आर्किटेक्चर एवं कार्विंग सिद्धांत' : 'Unencrypted Partition File Carving'}
          </p>
          <p className="text-amber-800 leading-relaxed font-medium">{t.sdCardExplanation}</p>
        </div>
      </div>

      {!device.sdCardPresent ? (
        <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl space-y-3 bg-slate-50/50">
          <HardDrive className="w-10 h-10 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-slate-800">
            {currentLanguage === 'hi' ? 'कोई माइक्रोएसडी कार्ड उपलब्ध नहीं है' : 'No MicroSD Card Detected in Device'}
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto font-medium">
            {currentLanguage === 'hi'
              ? 'यदि आपका फोन एसडी कार्ड सपोर्ट करता है, तो कृपया कार्ड इन्सर्ट करें और USB मोड में रिफ्रेश करें।'
              : 'Insert a MicroSD card into your OPPO device to scan and carve unencrypted partitions.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Stats Bar */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-700 font-semibold">
              {sdFiles.length} files found ({deletedCandidates.length} deleted candidates from LOST.DIR)
            </span>
            <button
              onClick={onOpenRecoveryDestination}
              disabled={selectedSdCount === 0}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedSdCount > 0
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              }`}
            >
              <FolderDown className="w-3.5 h-3.5" />
              <span>{t.recoverSelected} ({selectedSdCount})</span>
            </button>
          </div>

          {/* Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3 w-10 text-center">#</th>
                  <th className="p-3">{t.fileName}</th>
                  <th className="p-3 w-28">{t.fileSize}</th>
                  <th className="p-3 w-40">{t.modifiedDate}</th>
                  <th className="p-3">{t.devicePath}</th>
                  <th className="p-3 w-32">{t.statusCol}</th>
                  <th className="p-3 w-20 text-right">{t.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {sdFiles.map((file) => (
                  <tr
                    key={file.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      file.isSelected ? 'bg-amber-50/50' : ''
                    }`}
                  >
                    <td className="p-3 text-center">
                      <button onClick={() => onToggleSelectFile(file.id)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                        {file.isSelected ? (
                          <CheckSquare className="w-4 h-4 text-amber-600" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                    <td className="p-3 font-semibold text-slate-900 flex items-center space-x-2">
                      <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-200/60">
                        <HardDrive className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      </span>
                      <span className="truncate max-w-[200px]" title={file.name}>
                        {file.name}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-500">{formatBytes(file.sizeBytes)}</td>
                    <td className="p-3 text-slate-500 font-mono">{file.modifiedDate}</td>
                    <td className="p-3 text-slate-500 font-mono truncate max-w-[180px]" title={file.devicePath}>
                      {file.devicePath}
                    </td>
                    <td className="p-3">
                      {file.status === 'DELETED_CANDIDATE' ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          LOST.DIR Carved
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          Accessible
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onPreviewFile(file)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
                        title={t.previewFile}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
