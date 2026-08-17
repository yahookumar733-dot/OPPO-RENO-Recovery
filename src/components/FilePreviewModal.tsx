import React from 'react';
import {
  X,
  Image,
  Video,
  Music,
  FileText,
  Archive,
  MessageSquare,
  HardDrive,
  Download,
  Calendar,
  Layers,
  MapPin,
  ShieldCheck,
  CheckSquare,
  Square
} from 'lucide-react';
import { ScannedFile, Language } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';

interface FilePreviewModalProps {
  currentLanguage: Language;
  file: ScannedFile | null;
  onClose: () => void;
  onToggleSelect: (id: string) => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({
  currentLanguage,
  file,
  onClose,
  onToggleSelect
}) => {
  const t = translations[currentLanguage];

  if (!file) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl space-y-4 p-6 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              {file.category === 'photos' && <Image className="w-4 h-4" />}
              {file.category === 'videos' && <Video className="w-4 h-4" />}
              {file.category === 'audio' && <Music className="w-4 h-4" />}
              {file.category === 'documents' && <FileText className="w-4 h-4" />}
              {file.category === 'whatsapp' && <MessageSquare className="w-4 h-4" />}
              {file.category === 'sdcard' && <HardDrive className="w-4 h-4" />}
              {file.category === 'archives' && <Archive className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 truncate max-w-md" title={file.name}>
                {file.name}
              </h3>
              <p className="text-xs text-slate-500 font-medium">{file.mimeType} • {formatBytes(file.sizeBytes)}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Preview Stage */}
        <div className="w-full h-64 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center overflow-hidden relative shadow-inner">
          {file.previewUrl ? (
            <img
              src={file.previewUrl}
              alt={file.name}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          ) : file.category === 'audio' ? (
            <div className="text-center space-y-3 p-4">
              <Music className="w-12 h-12 text-amber-600 mx-auto animate-pulse" />
              <p className="text-xs text-slate-800 font-mono font-medium">{file.name}</p>
              <audio controls className="w-64 max-w-full">
                <source src="" type={file.mimeType} />
                Your browser does not support audio playback.
              </audio>
            </div>
          ) : file.category === 'videos' ? (
            <div className="text-center space-y-2 text-slate-600">
              <Video className="w-12 h-12 text-purple-600 mx-auto" />
              <p className="text-xs font-medium">Android Hardware Video Clip (MP4/H.265)</p>
            </div>
          ) : file.category === 'whatsapp' && file.isWhatsAppBackupDb ? (
            <div className="text-center space-y-2 text-slate-600 p-4">
              <MessageSquare className="w-12 h-12 text-emerald-600 mx-auto" />
              <p className="text-xs font-mono text-emerald-700 font-bold">{file.name}</p>
              <p className="text-[11px] text-slate-500 max-w-sm font-medium">
                Encrypted WhatsApp SQLite Container. Ready for standard local migration to target phone.
              </p>
            </div>
          ) : (
            <div className="text-center space-y-2 text-slate-600">
              <FileText className="w-12 h-12 text-blue-600 mx-auto" />
              <p className="text-xs font-medium">Document File Container ({file.extension.toUpperCase()})</p>
            </div>
          )}
        </div>

        {/* Detailed Metadata Attributes */}
        <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 font-mono text-slate-700 shadow-xs">
          <div>
            <span className="text-slate-500 block text-[10px] font-sans font-semibold">Storage Partition:</span>
            <span className="font-medium text-slate-900">{file.storageLocation}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] font-sans font-semibold">Modified Timestamp:</span>
            <span className="font-medium text-slate-900">{file.modifiedDate}</span>
          </div>
          <div className="col-span-2">
            <span className="text-slate-500 block text-[10px] font-sans font-semibold">Full Device Path:</span>
            <span className="truncate block font-medium text-slate-900" title={file.devicePath}>{file.devicePath}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => onToggleSelect(file.id)}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer shadow-xs"
          >
            {file.isSelected ? (
              <CheckSquare className="w-4 h-4 text-emerald-600" />
            ) : (
              <Square className="w-4 h-4 text-slate-400" />
            )}
            <span>{file.isSelected ? 'Selected for Backup' : 'Include in Backup'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
