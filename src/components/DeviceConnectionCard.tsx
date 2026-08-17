import React, { useState } from 'react';
import {
  Smartphone,
  Usb,
  ShieldCheck,
  HardDrive,
  Cpu,
  AlertCircle,
  CheckCircle2,
  FolderOpen,
  RefreshCw,
  SlidersHorizontal,
  Lock,
  Zap,
  PlusCircle,
  X
} from 'lucide-react';
import { DeviceInfo, ConnectionMode, Language } from '../types';
import { sampleDevices, createCustomOppoDevice } from '../data/sampleDeviceData';
import { translations } from '../data/translations';

interface DeviceConnectionCardProps {
  currentLanguage: Language;
  selectedDevice: DeviceInfo;
  onSelectDevice: (device: DeviceInfo) => void;
  connectionMode: ConnectionMode;
  setConnectionMode: (mode: ConnectionMode) => void;
  onScanData: () => void;
  onImportFolder: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTriggerWebUsb: () => void;
}

export const DeviceConnectionCard: React.FC<DeviceConnectionCardProps> = ({
  currentLanguage,
  selectedDevice,
  onSelectDevice,
  connectionMode,
  setConnectionMode,
  onScanData,
  onImportFolder,
  onTriggerWebUsb
}) => {
  const t = translations[currentLanguage];
  const [isDetecting, setIsDetecting] = useState(false);
  const [usbNotification, setUsbNotification] = useState<string | null>(null);
  const [showCustomModelModal, setShowCustomModelModal] = useState(false);
  const [customModelInput, setCustomModelInput] = useState('');

  const handleRefreshUsb = () => {
    setIsDetecting(true);
    setUsbNotification(null);
    setTimeout(() => {
      setIsDetecting(false);
      setConnectionMode('MTP_CONNECTED');
      setUsbNotification(
        currentLanguage === 'hi'
          ? `MTP कनेक्शन सक्रिय: ${selectedDevice.model} सफलतापूर्वक USB से पहचाना गया!`
          : `MTP Connected: ${selectedDevice.model} detected with accessible media storage!`
      );
    }, 900);
  };

  const handleAddCustomModel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customModelInput.trim()) return;
    const newDevice = createCustomOppoDevice(customModelInput);
    onSelectDevice(newDevice);
    setShowCustomModelModal(false);
    setUsbNotification(
      currentLanguage === 'hi'
        ? `नया मॉडल सेट किया गया: ${newDevice.model}`
        : `Active model switched to: ${newDevice.model}`
    );
    setCustomModelInput('');
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Top Header & Device Picker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 flex-wrap">
              {selectedDevice.brand} {selectedDevice.model}
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-medium">
                {selectedDevice.colorOsVersion}
              </span>
              {selectedDevice.isFactoryResetDetected && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
                  {currentLanguage === 'hi' ? 'फ़ैक्टरी रीसेट डिवाइस' : 'Factory Reset'}
                </span>
              )}
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              {selectedDevice.androidVersion} • Codename: {selectedDevice.codename}
            </p>
          </div>
        </div>

        {/* Quick Device Switcher, Custom Model & USB Trigger */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center space-x-2">
            <select
              id="device-selector"
              aria-label="Select Device Model"
              value={selectedDevice.id}
              onChange={(e) => {
                const found = sampleDevices.find((d) => d.id === e.target.value);
                if (found) onSelectDevice(found);
              }}
              className="bg-slate-50 border border-slate-200 text-slate-700 font-medium text-xs rounded-xl px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer max-w-[200px] truncate"
            >
              {sampleDevices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.model} {d.isFactoryResetDetected ? '(Factory Reset)' : ''}
                </option>
              ))}
              {!sampleDevices.some((d) => d.id === selectedDevice.id) && (
                <option value={selectedDevice.id}>{selectedDevice.model} (Custom)</option>
              )}
            </select>

            <button
              onClick={() => setShowCustomModelModal(true)}
              className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-emerald-800 transition-colors cursor-pointer"
              title={currentLanguage === 'hi' ? 'कस्टम OPPO मॉडल दर्ज करें' : 'Enter specific phone model'}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentLanguage === 'hi' ? 'मॉडल बदलें' : 'Custom Model'}</span>
            </button>
          </div>

          <button
            id="refresh-usb-btn"
            onClick={handleRefreshUsb}
            disabled={isDetecting}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-emerald-600 ${isDetecting ? 'animate-spin' : ''}`} />
            <span>{isDetecting ? 'Detecting...' : t.detectUsbBtn}</span>
          </button>
        </div>
      </div>

      {/* Custom Model Modal */}
      {showCustomModelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-slate-900 font-bold text-base">
                <Smartphone className="w-5 h-5 text-emerald-600" />
                <h3>{t.customModelModalTitle}</h3>
              </div>
              <button
                onClick={() => setShowCustomModelModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomModel} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.enterCustomModelPrompt}
                </label>
                <input
                  type="text"
                  value={customModelInput}
                  onChange={(e) => setCustomModelInput(e.target.value)}
                  placeholder={t.modelNameInputPlaceholder}
                  autoFocus
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-xl text-xs text-emerald-900">
                <p className="font-semibold mb-1">
                  {currentLanguage === 'hi' ? '💡 समर्थित OPPO सीरीज:' : '💡 Supported OPPO Series:'}
                </p>
                <p className="text-emerald-800">
                  OPPO Reno Series (Reno 11, 10, 8, 7, 6), OPPO F Series (F27, F25, F21, F19), OPPO A Series (A79, A78, A59, A57, A53, A18), OPPO Find Series, K Series.
                </p>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModelModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!customModelInput.trim()}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-xs font-bold text-white cursor-pointer transition-all"
                >
                  {t.btnConnectModel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Connection State Selector & Status Pill */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <button
          onClick={() => setConnectionMode('MTP_CONNECTED')}
          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            connectionMode === 'MTP_CONNECTED'
              ? 'bg-emerald-50/80 border-emerald-300 ring-1 ring-emerald-400'
              : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-emerald-800">MTP File Transfer</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xs text-slate-600">
            {currentLanguage === 'hi' ? 'USB फाइल एवं मीडिया ट्रांसफर सक्रिय' : 'Standard Android USB MTP Mode'}
          </p>
        </button>

        <button
          onClick={() => setConnectionMode('ADB_AUTHORIZED')}
          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            connectionMode === 'ADB_AUTHORIZED'
              ? 'bg-blue-50/80 border-blue-300 ring-1 ring-blue-400'
              : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-blue-800">ADB Debugging</span>
            <Cpu className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xs text-slate-600">
            {currentLanguage === 'hi' ? 'अधिकृत USB डिबगिंग ब्रिज' : 'Authorized Developer Bridge'}
          </p>
        </button>

        <button
          onClick={() => setConnectionMode('CHARGING_ONLY')}
          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            connectionMode === 'CHARGING_ONLY'
              ? 'bg-amber-50/80 border-amber-300 ring-1 ring-amber-400'
              : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-amber-800">Charging Only</span>
            <Zap className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xs text-slate-600">
            {currentLanguage === 'hi' ? 'केवल चार्जिंग (फ़ाइल पहुंच बंद)' : 'Storage access disabled'}
          </p>
        </button>

        <button
          onClick={() => setConnectionMode('LOCKED_DEVICE')}
          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
            connectionMode === 'LOCKED_DEVICE'
              ? 'bg-rose-50/80 border-rose-300 ring-1 ring-rose-400'
              : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-rose-800">Screen Locked</span>
            <Lock className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-xs text-slate-600">
            {currentLanguage === 'hi' ? 'फोन स्क्रीन लॉक (अनलॉक आवश्यक)' : 'Unlock phone screen to proceed'}
          </p>
        </button>
      </div>

      {/* USB Notification Alert */}
      {usbNotification && (
        <div className="flex items-center space-x-2 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs rounded-xl font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{usbNotification}</span>
        </div>
      )}

      {/* Hardware & Storage Specs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Hardware Security & Encryption */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{currentLanguage === 'hi' ? 'सुरक्षा एवं एन्क्रिप्शन' : 'Hardware Security'}</span>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>{currentLanguage === 'hi' ? 'एन्क्रिप्शन प्रकार:' : 'Encryption:'}</span>
              <span className="text-slate-800 font-semibold text-right max-w-[170px] truncate">
                {selectedDevice.encryptionType}
              </span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>{t.securityPatch}:</span>
              <span className="text-slate-800 font-semibold">{selectedDevice.securityPatch}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>{currentLanguage === 'hi' ? 'सीरियल नंबर:' : 'Serial No:'}</span>
              <span className="text-slate-800 font-mono font-semibold">{selectedDevice.serialNumber}</span>
            </div>
          </div>
        </div>

        {/* Internal Shared Storage */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 uppercase tracking-wider">
            <div className="flex items-center space-x-2">
              <HardDrive className="w-4 h-4 text-blue-600" />
              <span>{t.internalStorage}</span>
            </div>
            <span className="text-slate-600 font-semibold">{selectedDevice.internalTotalGb} GB</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{
                width: `${(selectedDevice.internalUsedGb / selectedDevice.internalTotalGb) * 100}%`
              }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>{selectedDevice.internalUsedGb} GB Used</span>
            <span className="text-emerald-700 font-bold">{selectedDevice.accessibleStorageGb} GB Accessible</span>
          </div>
        </div>

        {/* MicroSD Storage */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 uppercase tracking-wider">
            <div className="flex items-center space-x-2">
              <FolderOpen className="w-4 h-4 text-amber-600" />
              <span>{t.sdCardStorage}</span>
            </div>
            <span className="text-slate-600 font-semibold">
              {selectedDevice.sdCardPresent ? `${selectedDevice.sdCardSizeGb} GB` : 'None'}
            </span>
          </div>
          {selectedDevice.sdCardPresent ? (
            <>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-amber-500 h-2 rounded-full"
                  style={{
                    width: `${((selectedDevice.sdCardSizeGb - selectedDevice.sdCardFreeGb) / selectedDevice.sdCardSizeGb) * 100}%`
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{(selectedDevice.sdCardSizeGb - selectedDevice.sdCardFreeGb).toFixed(1)} GB Used</span>
                <span className="text-amber-700 font-bold">{selectedDevice.sdCardFreeGb} GB Free</span>
              </div>
            </>
          ) : (
            <p className="text-xs text-slate-500 italic pt-2">
              {currentLanguage === 'hi' ? 'कोई माइक्रोएसडी कार्ड नहीं लगा है' : 'No MicroSD card inserted'}
            </p>
          )}
        </div>
      </div>

      {/* Explicit USB Debugging Post-Reset Disclaimer Requirement */}
      <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-1">
          <p className="font-bold text-amber-900">{t.usbDebuggingNote}</p>
          <p className="text-amber-800 leading-relaxed">
            {currentLanguage === 'hi'
              ? 'ColorOS / Android सुरक्षा आर्किटेक्चर के अनुसार, फ़ैक्टरी रीसेट के उपरांत यूएसबी डिबगिंग केवल सेटिंग्स > डेवलपर विकल्प में जाकर ही चालू किया जा सकता है। कोई भी बाहरी टूल लॉक स्क्रीन अथवा एफआरपी को बायपास करके डिबगिंग सक्रिय नहीं कर सकता।'
              : 'Android security policies mandate that after a factory reset, USB debugging can only be initiated manually via Settings > Additional Settings > Developer Options after successfully unlocking the screen.'}
          </p>
        </div>
      </div>

      {/* Action Bar: Mount Local Folder / Direct Phone Storage Scan */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer transition-colors shadow-xs">
            <FolderOpen className="w-4 h-4 text-emerald-600" />
            <span>{currentLanguage === 'hi' ? '📁 फोन का फोल्डर / स्टोरेज चुनें' : t.importDeviceFolderBtn}</span>
            <input
              id="mobile-dir-input"
              type="file"
              // @ts-ignore
              webkitdirectory=""
              directory=""
              multiple
              onChange={onImportFolder}
              className="hidden"
            />
          </label>

          <button
            onClick={onTriggerWebUsb}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors shadow-xs cursor-pointer"
          >
            <Usb className="w-4 h-4 text-blue-600" />
            <span>{t.pairWebUsbBtn}</span>
          </button>
        </div>

        <button
          id="btn-scan-main"
          onClick={onScanData}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          <HardDrive className="w-4 h-4" />
          <span>{currentLanguage === 'hi' ? '🔍 फोन का स्टोरेज ऑटोमैटिक स्कैन करें' : t.btnScanAvailableData}</span>
        </button>
      </div>
    </div>
  );
};
