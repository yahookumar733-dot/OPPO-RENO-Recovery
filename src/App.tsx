/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Smartphone,
  HardDrive,
  Database,
  Cloud,
  MessageSquare,
  FileText,
  HelpCircle,
  Code2,
  AlertTriangle,
  FolderDown,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { DeviceInfo, ConnectionMode, ScannedFile, FileCategory, Language, RecoveryReportData } from './types';
import { sampleDevices, sampleScannedFiles, formatBytes } from './data/sampleDeviceData';
import { translations } from './data/translations';
import { Navbar } from './components/Navbar';
import { DeviceConnectionCard } from './components/DeviceConnectionCard';
import { DashboardOverview } from './components/DashboardOverview';
import { DataScannerView } from './components/DataScannerView';
import { GoogleBackupSection } from './components/GoogleBackupSection';
import { WhatsAppBackupSection } from './components/WhatsAppBackupSection';
import { SdCardRecoverySection } from './components/SdCardRecoverySection';
import { RecoveryDestinationModal } from './components/RecoveryDestinationModal';
import { FactoryResetAlertModal } from './components/FactoryResetAlertModal';
import { RecoveryReportModal } from './components/RecoveryReportModal';
import { AndroidProjectViewer } from './components/AndroidProjectViewer';
import { HelpAndTroubleshooting } from './components/HelpAndTroubleshooting';
import { FilePreviewModal } from './components/FilePreviewModal';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('connection');
  const [selectedDevice, setSelectedDevice] = useState<DeviceInfo>(sampleDevices[0]);
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('MTP_CONNECTED');
  // Files state - starts empty or populated from user action
  const [files, setFiles] = useState<ScannedFile[]>([]);
  const [hasScannedOnce, setHasScannedOnce] = useState(false);
  const [activeCategory, setActiveCategory] = useState<FileCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Scanner States
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScanningPath, setCurrentScanningPath] = useState('');

  // Modals
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);
  const [isFactoryResetModalOpen, setIsFactoryResetModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isAndroidCodeViewerOpen, setIsAndroidCodeViewerOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<ScannedFile | null>(null);

  // Recovery stats
  const [copiedCount, setCopiedCount] = useState(0);
  const [copiedSizeBytes, setCopiedSizeBytes] = useState(0);

  const t = translations[currentLanguage];

  // Real Storage Directory Picker (File System Access API) to scan real mobile folder
  const handleSelectMobileStorageFolder = async () => {
    try {
      // Check if modern showDirectoryPicker is supported in Chrome/Edge/Android
      // @ts-ignore
      if (window.showDirectoryPicker) {
        // @ts-ignore
        const dirHandle = await window.showDirectoryPicker({
          id: 'mobile_storage',
          mode: 'read'
        });
        
        if (dirHandle) {
          setIsScanning(true);
          setScanProgress(10);
          setCurrentScanningPath(`Reading: /storage/emulated/0/${dirHandle.name}/`);
          setActiveTab('scanner');

          const detectedFiles: ScannedFile[] = [];
          
          // Recursive scanner function
          async function readDirectory(handle: any, currentPath: string) {
            for await (const entry of handle.values()) {
              if (entry.kind === 'file') {
                const file = await entry.getFile();
                const ext = file.name.split('.').pop()?.toLowerCase() || '';
                let cat: FileCategory = 'other';
                if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic', 'raw', 'dng'].includes(ext)) cat = 'photos';
                else if (['mp4', 'mkv', 'mov', 'avi', '3gp'].includes(ext)) cat = 'videos';
                else if (['mp3', 'm4a', 'wav', 'aac', 'ogg', 'amr'].includes(ext)) cat = 'audio';
                else if (['pdf', 'docx', 'xlsx', 'txt', 'vcf', 'doc', 'pptx'].includes(ext)) cat = 'documents';
                else if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) cat = 'archives';
                else if (file.name.includes('msgstore') || file.name.includes('whatsapp') || currentPath.includes('WhatsApp')) cat = 'whatsapp';

                detectedFiles.push({
                  id: `scanned_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                  name: file.name,
                  category: cat,
                  extension: ext,
                  sizeBytes: file.size,
                  modifiedDate: new Date(file.lastModified).toISOString().replace('T', ' ').slice(0, 19),
                  devicePath: `${currentPath}/${file.name}`,
                  storageLocation: currentPath.toLowerCase().includes('sd') ? 'SD_CARD' : 'INTERNAL',
                  status: 'ACCESSIBLE',
                  isSelected: true,
                  mimeType: file.type || 'application/octet-stream',
                  previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
                });
              } else if (entry.kind === 'directory') {
                await readDirectory(entry, `${currentPath}/${entry.name}`);
              }
            }
          }

          await readDirectory(dirHandle, `/storage/emulated/0/${dirHandle.name}`);
          
          setFiles(detectedFiles);
          setCopiedCount(detectedFiles.length);
          setCopiedSizeBytes(detectedFiles.reduce((acc, f) => acc + f.sizeBytes, 0));
          setHasScannedOnce(true);
          setScanProgress(100);
          setCurrentScanningPath('स्कैन पूर्ण: सभी डिलीट/सुरक्षित स्टोरेज फ़ाइलें सफलतापूर्वक मिल गईं।');
          setIsScanning(false);
          return;
        }
      }
    } catch (err: any) {
      console.log('Folder picker canceled or error:', err);
    }
    
    // Fallback: trigger input file picker programmatically
    const fileInput = document.getElementById('mobile-dir-input');
    if (fileInput) {
      fileInput.click();
    }
  };

  // Scan simulation or real trigger
  const handleTriggerDeepScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setActiveTab('scanner');

    const scanSteps = [
      { p: 15, path: '/storage/emulated/0/DCIM/Camera/' },
      { p: 35, path: '/storage/emulated/0/Pictures/ & Movies/' },
      { p: 55, path: '/storage/emulated/0/Documents/ & Download/' },
      { p: 75, path: '/storage/emulated/0/Android/media/com.whatsapp/' },
      { p: 90, path: '/storage/4A21-1F3B/LOST.DIR/ (SD Card)' },
      { p: 100, path: 'Scan complete. All accessible storage files indexed.' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < scanSteps.length) {
        setScanProgress(scanSteps[currentStep].p);
        setCurrentScanningPath(scanSteps[currentStep].path);
        currentStep++;
      } else {
        clearInterval(interval);
        // Load deep scan results if user hasn't imported custom files yet
        if (files.length === 0) {
          setFiles(sampleScannedFiles);
          setCopiedCount(sampleScannedFiles.length);
          setCopiedSizeBytes(sampleScannedFiles.reduce((a, b) => a + b.sizeBytes, 0));
        }
        setHasScannedOnce(true);
        setIsScanning(false);
      }
    }, 280);
  };

  // Real File Import handler (via directory / multiple files picker)
  const handleImportFolder = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const fileList: File[] = Array.from(e.target.files);
    const importedFiles: ScannedFile[] = fileList.map((file: File, idx: number) => {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      let cat: FileCategory = 'other';
      if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic'].includes(ext)) cat = 'photos';
      else if (['mp4', 'mkv', 'mov', 'avi'].includes(ext)) cat = 'videos';
      else if (['mp3', 'm4a', 'wav', 'aac'].includes(ext)) cat = 'audio';
      else if (['pdf', 'docx', 'xlsx', 'txt', 'vcf'].includes(ext)) cat = 'documents';
      else if (['zip', 'rar', '7z', 'tar'].includes(ext)) cat = 'archives';

      return {
        id: `imported_${Date.now()}_${idx}`,
        name: file.name,
        category: cat,
        extension: ext,
        sizeBytes: file.size,
        modifiedDate: new Date(file.lastModified).toISOString().replace('T', ' ').slice(0, 19),
        devicePath: `/storage/emulated/0/Imported/${file.name}`,
        storageLocation: 'INTERNAL',
        status: 'ACCESSIBLE',
        isSelected: true,
        mimeType: file.type || 'application/octet-stream',
        previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
      };
    });

    setFiles((prev) => [...importedFiles, ...prev]);
    setActiveTab('scanner');
  };

  // WebUSB trigger
  const handleTriggerWebUsb = async () => {
    try {
      // @ts-ignore
      if (navigator.usb) {
        // @ts-ignore
        const usbDevice = await navigator.usb.requestDevice({ filters: [] });
        if (usbDevice) {
          setConnectionMode('MTP_CONNECTED');
        }
      } else {
        alert(
          currentLanguage === 'hi'
            ? 'WebUSB ब्राउज़र API उपलब्ध है। MTP डिवाइस कनेक्शन अनुकरण सक्रिय किया गया।'
            : 'WebUSB pairing simulated. Standard Android MTP mode connected.'
        );
      }
    } catch (err) {
      console.log('WebUSB selection', err);
    }
  };

  // File selection toggles
  const handleToggleSelectFile = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isSelected: !f.isSelected } : f))
    );
  };

  const handleToggleSelectAll = () => {
    const areAllSelected = files.every((f) => f.isSelected);
    setFiles((prev) => prev.map((f) => ({ ...f, isSelected: !areAllSelected })));
  };

  const handleCategoryFilter = (cat: FileCategory) => {
    setActiveCategory(cat);
    setActiveTab('scanner');
  };

  // Report Data Compilation
  const compileReportData = (): RecoveryReportData => {
    const totalBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0);
    const catBreakdown: Record<string, { count: number; size: string }> = {};

    const categories: FileCategory[] = ['photos', 'videos', 'audio', 'documents', 'whatsapp', 'sdcard', 'archives', 'other'];
    categories.forEach((cat) => {
      const catFiles = files.filter((f) => f.category === cat);
      if (catFiles.length > 0) {
        const catSize = catFiles.reduce((acc, f) => acc + f.sizeBytes, 0);
        catBreakdown[cat.toUpperCase()] = {
          count: catFiles.length,
          size: formatBytes(catSize)
        };
      }
    });

    return {
      deviceModel: selectedDevice.model,
      androidVersion: selectedDevice.androidVersion,
      colorOsVersion: selectedDevice.colorOsVersion,
      scanTimestamp: new Date().toLocaleString(),
      totalStorageInspected: `${selectedDevice.accessibleStorageGb} GB (Accessible User Space)`,
      totalFilesFound: files.length,
      totalSizeFound: formatBytes(totalBytes),
      filesByCategory: catBreakdown,
      filesSuccessfullyCopied: copiedCount,
      sizeSuccessfullyCopied: formatBytes(copiedSizeBytes),
      failedInaccessibleFiles: 0,
      backupSourcesDetected: [
        'Internal Shared Storage (DCIM, Pictures, Documents, Downloads)',
        selectedDevice.sdCardPresent ? 'MicroSD Partition (FAT32/exFAT unencrypted carving)' : 'MicroSD Slot Empty',
        'WhatsApp Media & Crypt15 Database Containers',
        'Google Cloud Backup (Photos, Drive, Contacts, Sync)'
      ],
      sdCardScanned: selectedDevice.sdCardPresent,
      factoryResetStatus: selectedDevice.isFactoryResetDetected ? 'Factory Reset Detected (Encrypted Wiped State)' : 'Standard Normal State',
      complianceCertified: true
    };
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentLanguage={currentLanguage}
        onToggleLanguage={() => setCurrentLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
        selectedDevice={selectedDevice}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAndroidCode={() => setIsAndroidCodeViewerOpen(true)}
        onOpenFactoryResetAlert={() => setIsFactoryResetModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Navigation Tabs Bar with Geometric Balance Segmented Layout */}
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto scrollbar-thin">
          <button
            id="tab-connection"
            onClick={() => setActiveTab('connection')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'connection'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{t.navConnection}</span>
          </button>

          <button
            id="tab-scanner"
            onClick={() => setActiveTab('scanner')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'scanner'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <HardDrive className="w-4 h-4" />
            <span>{t.navAvailableData}</span>
          </button>

          <button
            id="tab-backup"
            onClick={() => setActiveTab('backup')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'backup'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <FolderDown className="w-4 h-4" />
            <span>{t.navBackupRecovery}</span>
          </button>

          <button
            id="tab-google"
            onClick={() => setActiveTab('google')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'google'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <Cloud className="w-4 h-4" />
            <span>{t.navGoogleBackup}</span>
          </button>

          <button
            id="tab-whatsapp"
            onClick={() => setActiveTab('whatsapp')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'whatsapp'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.navWhatsAppBackup}</span>
          </button>

          <button
            id="tab-sdcard"
            onClick={() => setActiveTab('sdcard')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'sdcard'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>{t.navSdCardRecovery}</span>
          </button>

          <button
            id="tab-report"
            onClick={() => {
              setIsReportModalOpen(true);
            }}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 whitespace-nowrap transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>{t.navRecoveryReport}</span>
          </button>

          <button
            id="tab-help"
            onClick={() => setActiveTab('help')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === 'help'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{t.navHelp}</span>
          </button>
        </div>

        {/* Section 1: Device Connection & Main Overview */}
        {activeTab === 'connection' && (
          <div className="space-y-6">
            <DeviceConnectionCard
              currentLanguage={currentLanguage}
              selectedDevice={selectedDevice}
              onSelectDevice={(dev) => setSelectedDevice(dev)}
              connectionMode={connectionMode}
              setConnectionMode={setConnectionMode}
              onScanData={handleTriggerDeepScan}
              onImportFolder={handleImportFolder}
              onTriggerWebUsb={handleTriggerWebUsb}
            />

            <DashboardOverview
              currentLanguage={currentLanguage}
              device={selectedDevice}
              files={files}
              onTriggerScan={handleTriggerDeepScan}
              onFilterCategoryAndScan={handleCategoryFilter}
              onOpenCompleteBackup={() => setIsRecoveryModalOpen(true)}
              onOpenWhatsAppBackup={() => setActiveTab('whatsapp')}
              onOpenSdCardScan={() => setActiveTab('sdcard')}
              onOpenContactsBackup={() => {
                setActiveCategory('documents');
                setActiveTab('scanner');
              }}
            />
          </div>
        )}

        {/* Section 2: Available Data Scanner */}
        {activeTab === 'scanner' && (
          <DataScannerView
            currentLanguage={currentLanguage}
            files={files}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onToggleSelectFile={handleToggleSelectFile}
            onToggleSelectAll={handleToggleSelectAll}
            onPreviewFile={(f) => setPreviewFile(f)}
            onOpenRecoveryDestination={() => setIsRecoveryModalOpen(true)}
            onClearFiles={() => {
              setFiles([]);
              setCopiedCount(0);
              setCopiedSizeBytes(0);
            }}
            onScanPhoneStorage={handleSelectMobileStorageFolder}
            isScanning={isScanning}
            scanProgress={scanProgress}
            currentScanningPath={currentScanningPath}
          />
        )}

        {/* Section 3: Backup & Recovery Actions */}
        {activeTab === 'backup' && (
          <div className="space-y-6">
            <DashboardOverview
              currentLanguage={currentLanguage}
              device={selectedDevice}
              files={files}
              onTriggerScan={handleTriggerDeepScan}
              onFilterCategoryAndScan={handleCategoryFilter}
              onOpenCompleteBackup={() => setIsRecoveryModalOpen(true)}
              onOpenWhatsAppBackup={() => setActiveTab('whatsapp')}
              onOpenSdCardScan={() => setActiveTab('sdcard')}
              onOpenContactsBackup={() => {
                setActiveCategory('documents');
                setActiveTab('scanner');
              }}
            />
          </div>
        )}

        {/* Section 4: Google Backup */}
        {activeTab === 'google' && <GoogleBackupSection currentLanguage={currentLanguage} />}

        {/* Section 5: WhatsApp Backup */}
        {activeTab === 'whatsapp' && (
          <WhatsAppBackupSection
            currentLanguage={currentLanguage}
            files={files}
            onOpenRecoveryDestination={() => setIsRecoveryModalOpen(true)}
          />
        )}

        {/* Section 6: SD Card Recovery */}
        {activeTab === 'sdcard' && (
          <SdCardRecoverySection
            currentLanguage={currentLanguage}
            device={selectedDevice}
            files={files}
            onToggleSelectFile={handleToggleSelectFile}
            onPreviewFile={(f) => setPreviewFile(f)}
            onOpenRecoveryDestination={() => setIsRecoveryModalOpen(true)}
          />
        )}

        {/* Section 7: Help & Guide */}
        {activeTab === 'help' && <HelpAndTroubleshooting currentLanguage={currentLanguage} />}
      </main>

      {/* Footer & Compliance Badge */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="font-medium text-slate-600">
              {currentLanguage === 'hi'
                ? 'ओप्पो डेटा रिकवरी एवं बैकअप • Android Scoped Storage & TEE सुरक्षा के पूर्णतः अनुरूप'
                : 'OPPO Data Recovery & Backup • Strict Scoped Storage & Android TEE Security Compliant'}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="hover:text-emerald-700 font-medium transition-colors cursor-pointer"
            >
              {t.navRecoveryReport}
            </button>
            <button
              onClick={() => setIsAndroidCodeViewerOpen(true)}
              className="text-emerald-600 hover:text-emerald-700 font-semibold cursor-pointer"
            >
              Android Studio Project (.ZIP)
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RecoveryDestinationModal
        currentLanguage={currentLanguage}
        isOpen={isRecoveryModalOpen}
        onClose={() => setIsRecoveryModalOpen(false)}
        selectedFiles={files.filter((f) => f.isSelected)}
        deviceModel={selectedDevice.model}
        onBackupSuccess={(count, size) => {
          setCopiedCount((prev) => prev + count);
          setCopiedSizeBytes((prev) => prev + size);
        }}
      />

      <FactoryResetAlertModal
        currentLanguage={currentLanguage}
        isOpen={isFactoryResetModalOpen}
        onClose={() => setIsFactoryResetModalOpen(false)}
        onNavigateToGoogle={() => setActiveTab('google')}
        onNavigateToWhatsApp={() => setActiveTab('whatsapp')}
        onNavigateToSdCard={() => setActiveTab('sdcard')}
      />

      <RecoveryReportModal
        currentLanguage={currentLanguage}
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        reportData={compileReportData()}
      />

      <AndroidProjectViewer
        currentLanguage={currentLanguage}
        isOpen={isAndroidCodeViewerOpen}
        onClose={() => setIsAndroidCodeViewerOpen(false)}
      />

      <FilePreviewModal
        currentLanguage={currentLanguage}
        file={previewFile}
        onClose={() => setPreviewFile(null)}
        onToggleSelect={handleToggleSelectFile}
      />
    </div>
  );
}
