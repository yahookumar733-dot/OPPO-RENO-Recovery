import React, { useState } from 'react';
import {
  Code2,
  X,
  Download,
  Copy,
  Check,
  FolderTree,
  FileCode,
  Sparkles,
  Smartphone,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { AndroidProjectCodeFile, Language } from '../types';
import { androidStudioProjectFiles } from '../data/androidStudioCodebase';
import { exportAndroidStudioZip } from '../utils/zipExporter';

interface AndroidProjectViewerProps {
  currentLanguage: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidProjectViewer: React.FC<AndroidProjectViewerProps> = ({
  currentLanguage,
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'code' | 'install_guide'>('install_guide');
  const [selectedFile, setSelectedFile] = useState<AndroidProjectCodeFile>(androidStudioProjectFiles[3]); // app/build.gradle.kts or MainActivity
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsExporting(true);
    try {
      await exportAndroidStudioZip(androidStudioProjectFiles);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-6xl h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                {currentLanguage === 'hi' ? 'मोबाइल ऐप इंस्टालेशन एवं एंड्रॉइड स्टूडियो प्रोजेक्ट' : 'Android App Installation & Studio Project'}
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                  Kotlin 2.0 • Compose • SDK 35
                </span>
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {currentLanguage === 'hi'
                  ? 'अपने फोन में APK इंस्टॉल करने की विधि और सम्पूर्ण रेडी-टू-बिल्ड Kotlin कोडबेस'
                  : 'Steps to build/install APK on mobile and compilable Kotlin project source (.ZIP)'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="btn-download-studio-zip"
              onClick={handleDownloadZip}
              disabled={isExporting}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? (currentLanguage === 'hi' ? 'ZIP तैयार हो रही है...' : 'Packaging ZIP...') : (currentLanguage === 'hi' ? 'प्रोजेक्ट डाउनलोड करें (.ZIP)' : 'Download Project (.ZIP)')}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-2 px-6 pt-2 pb-2 bg-slate-50/70 border-b border-slate-200 shrink-0">
          <button
            onClick={() => setActiveTab('install_guide')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'install_guide'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{currentLanguage === 'hi' ? '📱 मोबाइल में कैसे इंस्टॉल करें (APK Build Guide)' : '📱 How to Install APK on Mobile'}</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'code'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{currentLanguage === 'hi' ? '💻 सोर्स कोड एक्सप्लोरर (Gradle & Kotlin)' : '💻 Source Code Explorer'}</span>
          </button>
        </div>

        {/* Tab Content 1: Mobile Installation Guide */}
        {activeTab === 'install_guide' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {/* Direct Web App vs Android Native App Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-5 shadow-xs space-y-3">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  <span>{currentLanguage === 'hi' ? 'विकल्प 1: सीधे मोबाइल ब्राउज़र में ऐप के रूप में चलाएं (PWA - 10 सेकंड)' : 'Option 1: Install Instant Web App on Mobile (10 Seconds)'}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLanguage === 'hi'
                    ? 'आपको किसी कंप्यूटर की आवश्यकता नहीं है! आप इस ऐप को अपने फोन में सीधे एक देशी ऐप की तरह इंस्टॉल कर सकते हैं:'
                    : 'You can install this right now onto your Android phone home screen without any coding:'}
                </p>
                <ol className="space-y-2 text-xs text-slate-700 list-decimal pl-4 font-medium">
                  <li>
                    {currentLanguage === 'hi'
                      ? 'अपने OPPO मोबाइल में Chrome ब्राउज़र खोलें और इस ऐप का लिंक खोलें।'
                      : 'Open Chrome browser on your OPPO phone and open this app URL.'}
                  </li>
                  <li>
                    {currentLanguage === 'hi'
                      ? 'ऊपर दाईं ओर 3-डॉट्स (⋮) मेनू पर टैप करें।'
                      : 'Tap the top-right 3-dots (⋮) menu in Chrome.'}
                  </li>
                  <li>
                    {currentLanguage === 'hi'
                      ? '“Add to Home screen” या “Install app” (होम स्क्रीन पर जोड़ें) पर क्लिक करें।'
                      : 'Tap "Add to Home screen" or "Install App".'}
                  </li>
                  <li>
                    {currentLanguage === 'hi'
                      ? 'अब यह ऐप आपके फोन में अन्य ऐप्स की तरह सीधे आइकन बनकर आ जाएगी और सीधे काम करेगी।'
                      : 'The app icon will appear on your phone home screen and launch in full-screen mode.'}
                  </li>
                </ol>
              </div>

              <div className="bg-white border border-blue-200 rounded-2xl p-5 shadow-xs space-y-3">
                <div className="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                  <Cpu className="w-5 h-5 text-blue-600" />
                  <span>{currentLanguage === 'hi' ? 'विकल्प 2: APK फाइल बनाकर मोबाइल में डालना (Android Studio)' : 'Option 2: Build Native .APK via Android Studio'}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLanguage === 'hi'
                    ? 'यदि आप अपनी खुद की आधिकारिक .APK फाइल बनाकर फोन में इंस्टॉल करना चाहते हैं, तो हमने सम्पूर्ण प्रोजेक्ट तैयार कर दिया है:'
                    : 'If you wish to compile a standalone .APK binary file for local sideloading:'}
                </p>
                <div className="flex items-center space-x-2 pt-1">
                  <button
                    onClick={handleDownloadZip}
                    disabled={isExporting}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{currentLanguage === 'hi' ? 'पूरा एंड्रॉइड कोड ZIP डाउनलोड करें' : 'Download Complete Android Code ZIP'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Step-by-Step Android Studio Build Guide */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h4 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{currentLanguage === 'hi' ? 'APK बनाने और फोन में इंस्टॉल करने के स्टेप्स:' : 'Steps to Generate .APK and Install on Phone:'}</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">1</span>
                  <p className="font-bold text-slate-800">{currentLanguage === 'hi' ? 'ZIP अनज़िप करें' : 'Unzip Source'}</p>
                  <p className="text-slate-600 leading-relaxed">
                    {currentLanguage === 'hi'
                      ? 'ऊपर दिए बटन से डाउनलोड की गई ZIP फाइल को अपने कंप्यूटर में एक्सट्रैक्ट (Unzip) करें।'
                      : 'Extract the downloaded ZIP project onto your computer.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs">2</span>
                  <p className="font-bold text-slate-800">{currentLanguage === 'hi' ? 'Android Studio में खोलें' : 'Open in Android Studio'}</p>
                  <p className="text-slate-600 leading-relaxed">
                    {currentLanguage === 'hi'
                      ? 'Android Studio खोलें और "Open" पर क्लिक करके निकाले गए फोल्डर को चुनें।'
                      : 'Open Android Studio, select Open, and choose the extracted folder.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-xs">3</span>
                  <p className="font-bold text-slate-800">{currentLanguage === 'hi' ? 'Build APK पर क्लिक करें' : 'Build APK'}</p>
                  <p className="text-slate-600 leading-relaxed">
                    {currentLanguage === 'hi'
                      ? 'ऊपर मेनू में Build > Build Bundle(s) / APK(s) > Build APK(s) पर क्लिक करें।'
                      : 'Click Menu > Build > Build Bundle(s) / APK(s) > Build APK(s).'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-xs">4</span>
                  <p className="font-bold text-slate-800">{currentLanguage === 'hi' ? 'मोबाइल में इंस्टॉल करें' : 'Transfer & Install'}</p>
                  <p className="text-slate-600 leading-relaxed">
                    {currentLanguage === 'hi'
                      ? 'जनरेट हुई app-debug.apk को फोन में भेजें और "Install" पर टैप करें।'
                      : 'Transfer the output app-debug.apk to your OPPO phone and tap Install.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: Source Code Explorer */}
        {activeTab === 'code' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Left Sidebar: File Tree */}
            <div className="w-72 bg-slate-50/80 border-r border-slate-200 overflow-y-auto p-3 space-y-1 text-xs shrink-0">
              <div className="px-3 py-2 text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center space-x-2">
                <FolderTree className="w-3.5 h-3.5 text-emerald-600" />
                <span>Project Files</span>
              </div>

              {androidStudioProjectFiles.map((file) => (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left px-3 py-2 rounded-xl flex items-center space-x-2 transition-colors cursor-pointer ${
                    selectedFile.path === file.path
                      ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900 font-medium'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate" title={file.path}>
                    {file.path}
                  </span>
                </button>
              ))}
            </div>

            {/* Right Editor Area */}
            <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
              {/* Active File Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-xs shrink-0">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-emerald-400 font-bold">{selectedFile.path}</span>
                  <span className="text-slate-400 hidden sm:inline">• {selectedFile.description}</span>
                </div>

                <button
                  onClick={handleCopyCode}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              {/* Code Content */}
              <div className="flex-1 overflow-auto p-4 bg-slate-950 font-mono text-xs text-slate-200 leading-relaxed">
                <pre className="whitespace-pre font-mono">
                  <code>{selectedFile.content}</code>
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

