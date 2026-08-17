import React from 'react';
import {
  Search,
  Image,
  FileText,
  Download,
  Users,
  MessageSquare,
  HardDrive,
  FolderArchive,
  ArrowRight,
  CheckCircle,
  Clock,
  Database
} from 'lucide-react';
import { DeviceInfo, ScannedFile, Language, FileCategory } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';

interface DashboardOverviewProps {
  currentLanguage: Language;
  device: DeviceInfo;
  files: ScannedFile[];
  onTriggerScan: () => void;
  onFilterCategoryAndScan: (category: FileCategory) => void;
  onOpenCompleteBackup: () => void;
  onOpenWhatsAppBackup: () => void;
  onOpenSdCardScan: () => void;
  onOpenContactsBackup: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  currentLanguage,
  device,
  files,
  onTriggerScan,
  onFilterCategoryAndScan,
  onOpenCompleteBackup,
  onOpenWhatsAppBackup,
  onOpenSdCardScan,
  onOpenContactsBackup
}) => {
  const t = translations[currentLanguage];

  const totalFiles = files.length;
  const totalBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0);
  const selectedCount = files.filter((f) => f.isSelected).length;

  const photosCount = files.filter((f) => f.category === 'photos').length;
  const documentsCount = files.filter((f) => f.category === 'documents').length;
  const whatsappCount = files.filter((f) => f.category === 'whatsapp').length;
  const sdCardCount = files.filter((f) => f.category === 'sdcard').length;

  return (
    <div className="space-y-6">
      {/* 8 Primary Action Buttons Grid (Strictly according to Prompt Spec) */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {currentLanguage === 'hi' ? 'डेटा रिकवरी एवं बैकअप क्रियाएं' : 'Data Recovery & Backup Actions'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {currentLanguage === 'hi' ? 'सुलभ फाइलों को सुरक्षित स्कैन व एक्सपोर्ट करें' : 'Direct legal access to device media, documents and databases'}
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 self-start sm:self-auto">
            {totalFiles} {currentLanguage === 'hi' ? 'फाइलें उपलब्ध' : 'Files Indexed'} ({formatBytes(totalBytes)})
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {/* Button 1: [Scan Available Data] */}
          <button
            id="btn-scan-available-data"
            onClick={onTriggerScan}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-emerald-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                <Search className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnScanAvailableData}</span>
                <span className="text-[11px] text-slate-500 font-medium">DCIM, Docs, Audio</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </button>

          {/* Button 2: [Backup Photos & Videos] */}
          <button
            id="btn-backup-photos-videos"
            onClick={() => onFilterCategoryAndScan('photos')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-blue-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
                <Image className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnBackupPhotosVideos}</span>
                <span className="text-[11px] text-slate-500 font-medium">{photosCount} Media items</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
          </button>

          {/* Button 3: [Backup Documents] */}
          <button
            id="btn-backup-documents"
            onClick={() => onFilterCategoryAndScan('documents')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-amber-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnBackupDocuments}</span>
                <span className="text-[11px] text-slate-500 font-medium">{documentsCount} PDFs & Sheets</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
          </button>

          {/* Button 4: [Backup Downloads] */}
          <button
            id="btn-backup-downloads"
            onClick={() => onFilterCategoryAndScan('archives')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-purple-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-105 transition-transform">
                <Download className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnBackupDownloads}</span>
                <span className="text-[11px] text-slate-500 font-medium">Download folder</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
          </button>

          {/* Button 5: [Backup Contacts] */}
          <button
            id="btn-backup-contacts"
            onClick={onOpenContactsBackup}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-cyan-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 group-hover:scale-105 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnBackupContacts}</span>
                <span className="text-[11px] text-slate-500 font-medium">VCF & Google Sync</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
          </button>

          {/* Button 6: [Backup WhatsApp Backup] */}
          <button
            id="btn-backup-whatsapp"
            onClick={onOpenWhatsAppBackup}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-emerald-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnBackupWhatsApp}</span>
                <span className="text-[11px] text-slate-500 font-medium">{whatsappCount} DBs & Media</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </button>

          {/* Button 7: [Scan SD Card] */}
          <button
            id="btn-scan-sdcard"
            onClick={onOpenSdCardScan}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 hover:border-amber-300 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
                <HardDrive className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">{t.btnScanSdCard}</span>
                <span className="text-[11px] text-slate-500 font-medium">{sdCardCount} Partition Files</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-colors" />
          </button>

          {/* Button 8: [Create Complete Backup] */}
          <button
            id="btn-create-complete-backup"
            onClick={onOpenCompleteBackup}
            className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-left transition-all group shadow-xs cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-700/80 border border-emerald-500 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <FolderArchive className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">{t.btnCreateCompleteBackup}</span>
                <span className="text-[11px] text-emerald-100 font-medium">OPPO_Recovery/ Structure</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-200 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Storage Breakdown & Health Indicator */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-700 uppercase tracking-wider">{t.accessibleStorage}</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">{device.accessibleStorageGb} GB</p>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            {currentLanguage === 'hi' ? 'मीडियास्टोर एवं पब्लिक फोल्डर अनुमतियां सक्रिय हैं।' : 'Available for immediate Scoped Storage export without root.'}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-700 uppercase tracking-wider">{t.sdCardStorage}</span>
            <HardDrive className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {device.sdCardPresent ? `${device.sdCardSizeGb} GB (${device.sdCardFreeGb} GB Free)` : 'Not Inserted'}
          </p>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            {device.sdCardPresent
              ? (currentLanguage === 'hi' ? 'FAT32/exFAT अनएन्क्रिप्टेड फाइल टेबल सुलभ है।' : 'Direct FAT32/exFAT partition carving supported.')
              : (currentLanguage === 'hi' ? 'माइक्रोएसडी कार्ड स्लॉट खाली है।' : 'No physical SD card detected in slot.')}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-700 uppercase tracking-wider">
              {currentLanguage === 'hi' ? 'रिकवरी स्थिति' : 'Recovery Status'}
            </span>
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700 tracking-tight">
            {device.isFactoryResetDetected ? 'Post-Reset Mode' : 'Standard Ready'}
          </p>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            {device.isFactoryResetDetected
              ? (currentLanguage === 'hi' ? 'क्लाउड व एसडी कार्ड वैकल्पिक स्रोत सक्रिय' : 'Prioritizing Google Cloud & SD Card restoration')
              : (currentLanguage === 'hi' ? 'डिवाइस सामान्य स्थिति में है, पूर्ण बैकअप संभव' : 'Full internal shared storage index accessible')}
          </p>
        </div>
      </div>
    </div>
  );
};
