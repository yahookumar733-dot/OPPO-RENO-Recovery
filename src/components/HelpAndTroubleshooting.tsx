import React, { useState } from 'react';
import {
  HelpCircle,
  Smartphone,
  Usb,
  AlertTriangle,
  Lock,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HelpAndTroubleshootingProps {
  currentLanguage: Language;
}

export const HelpAndTroubleshooting: React.FC<HelpAndTroubleshootingProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const errorScenarios = [
    {
      titleEn: '1. USB Not Connected / Phone Not Detected',
      titleHi: '1. USB कनेक्ट नहीं है / फोन की पहचान नहीं हो पा रही',
      solutionEn: 'Check the physical USB-C cable. Ensure it supports data sync (not charging-only). Connect directly to computer USB 3.0 port without hubs.',
      solutionHi: 'मूल USB-C डेटा केबल की जांच करें। सुनिश्चित करें कि केबल डेटा सिंक को सपोर्ट करती है। कंप्यूटर के सीधे USB पोर्ट से कनेक्ट करें।'
    },
    {
      titleEn: '2. MTP File Transfer Mode Unavailable',
      titleHi: '2. MTP फाइल ट्रांसफर मोड दिखाई नहीं दे रहा',
      solutionEn: 'Unlock phone screen, swipe down notification shade, tap "USB Charging This Device", and select "Transfer Files / Android Auto".',
      solutionHi: 'फोन स्क्रीन अनलॉक करें, नोटिफिकेशन नीचे खींचे, "USB द्वारा चार्जिंग" पर टैप करें और "फाइल ट्रांसफर" चुनें।'
    },
    {
      titleEn: '3. USB Debugging Unavailable After Factory Reset',
      titleHi: '3. फ़ैक्टरी रीसेट के बाद USB डिबगिंग अनुपलब्ध है',
      solutionEn: 'Post-reset Android security locks down ADB. You MUST first finish device setup, open Settings > About Device > Version, tap Build Number 7 times, then enable USB Debugging.',
      solutionHi: 'फ़ैक्टरी रीसेट के बाद सुरक्षा कारणों से ADB बंद हो जाता है। आपको पहले फोन सेटअप पूरा करना होगा और सेटिंग्स में जाकर डेवलपर विकल्प चालू करना होगा।'
    },
    {
      titleEn: '4. Permission Denied (Scoped Storage Restrictions)',
      titleHi: '4. अनुमति अस्वीकृत (Scoped Storage प्रतिबंध)',
      solutionEn: 'On Android 11-14, grant "All Files Access" under Settings > Apps > Special App Access > All Files Access.',
      solutionHi: 'Android 11-14 में, सेटिंग्स > विशेष ऐप एक्सेस > सभी फाइलों तक पहुंच में जाकर अनुमति प्रदान करें।'
    },
    {
      titleEn: '5. Device Locked / Screen Password Required',
      titleHi: '5. डिवाइस लॉक है / पासवर्ड आवश्यक है',
      solutionEn: 'Android blocks storage access over USB while screen is locked. Enter your PIN, pattern, or fingerprint to authorize data transfer.',
      solutionHi: 'स्क्रीन लॉक रहने पर एंड्रॉइड USB स्टोरेज एक्सेस को ब्लॉक रखता है। डेटा ट्रांसफर की अनुमति देने के लिए अपना पिन या फिंगरप्रिंट दर्ज करें।'
    },
    {
      titleEn: '6. Factory Reset Detected (Encrypted Storage Wipe)',
      titleHi: '6. फ़ैक्टरी रीसेट का पता चला (एन्क्रिप्टेड स्टोरेज वाइप)',
      solutionEn: 'Hardware File-Based Encryption keys are irrevocably wiped. Do not pay for fake recovery tools. Check Google Photos, Google Drive, and MicroSD card backups.',
      solutionHi: 'हार्डवेयर एन्क्रिप्शन कुंजियां मिट चुकी हैं। नकली टूल्स को पैसे न दें। गूगल फोटोज, गूगल ड्राइव और माइक्रोएसडी कार्ड की जांच करें।'
    }
  ];

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{t.helpTitle}</h3>
          <p className="text-xs text-slate-500 font-medium">
            {currentLanguage === 'hi' ? 'ColorOS USB कनेक्शन एवं समस्या निवारण गाइड' : 'ColorOS MTP, Developer Options & Troubleshooting Guide'}
          </p>
        </div>
      </div>

      {/* Step-by-Step ColorOS Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* MTP Guide */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5 space-y-3">
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            <Usb className="w-4 h-4 text-emerald-600" />
            <span>{t.helpMtpGuide}</span>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpMtpStep1}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpMtpStep2}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpMtpStep3}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpMtpStep4}</p>
          </div>
        </div>

        {/* Developer Guide */}
        <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-5 space-y-3">
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>{t.helpDeveloperGuide}</span>
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpDevStep1}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpDevStep2}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpDevStep3}</p>
            <p className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs font-medium">{t.helpDevStep4}</p>
          </div>
        </div>
      </div>

      {/* Comprehensive Error Handling & Solutions Accordion */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
          {currentLanguage === 'hi' ? 'त्रुटि निवारण एवं त्वरित समाधान (Error Troubleshooting)' : 'Error Handling & Quick Fixes'}
        </h4>

        <div className="space-y-2">
          {errorScenarios.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50/70 border border-slate-200/80 rounded-xl overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-3.5 text-left text-xs font-bold text-slate-800 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <span>{currentLanguage === 'hi' ? item.titleHi : item.titleEn}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-600" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-1 text-xs text-slate-600 border-t border-slate-200/80 leading-relaxed font-medium bg-white">
                    <p>{currentLanguage === 'hi' ? item.solutionHi : item.solutionEn}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
