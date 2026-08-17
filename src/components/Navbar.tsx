import React from 'react';
import { ShieldCheck, Smartphone, Globe, Code2, DownloadCloud, AlertTriangle } from 'lucide-react';
import { DeviceInfo, Language } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  currentLanguage: Language;
  onToggleLanguage: () => void;
  selectedDevice: DeviceInfo;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAndroidCode: () => void;
  onOpenFactoryResetAlert: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLanguage,
  onToggleLanguage,
  selectedDevice,
  activeTab,
  setActiveTab,
  onOpenAndroidCode,
  onOpenFactoryResetAlert
}) => {
  const t = translations[currentLanguage];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('connection')}>
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">OPPO</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  Data Recovery & Backup
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                {currentLanguage === 'hi' ? 'आधिकारिक एंड्रॉइड एवं कलरओएस डेटा टूल' : 'Official ColorOS & Android Data Companion'}
              </p>
            </div>
          </div>

          {/* Center Badges & Status */}
          <div className="hidden md:flex items-center space-x-2">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              <span className="truncate max-w-[180px]">{selectedDevice.model}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            {selectedDevice.isFactoryResetDetected && (
              <button
                onClick={onOpenFactoryResetAlert}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>{currentLanguage === 'hi' ? 'फ़ैक्टरी रीसेट संज्ञान' : 'Factory Reset Notice'}</span>
              </button>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Switch */}
            <button
              id="lang-toggle-btn"
              onClick={onToggleLanguage}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              title="Toggle Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{currentLanguage === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            {/* Android Studio Project Explorer */}
            <button
              id="android-codebase-btn"
              onClick={onOpenAndroidCode}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span className="hidden sm:inline">{currentLanguage === 'hi' ? 'एंड्रॉइड कोड (.ZIP)' : 'Android Project'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
