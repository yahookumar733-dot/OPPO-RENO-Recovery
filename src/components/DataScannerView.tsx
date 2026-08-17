import React, { useState } from 'react';
import {
  Search,
  CheckSquare,
  Square,
  Image,
  Video,
  Music,
  FileText,
  Archive,
  MessageSquare,
  HardDrive,
  Eye,
  Download,
  Filter,
  CheckCircle2,
  FolderDown,
  LayoutGrid,
  List
} from 'lucide-react';
import { ScannedFile, FileCategory, Language } from '../types';
import { translations } from '../data/translations';
import { formatBytes } from '../data/sampleDeviceData';

interface DataScannerViewProps {
  currentLanguage: Language;
  files: ScannedFile[];
  activeCategory: FileCategory;
  setActiveCategory: (cat: FileCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onToggleSelectFile: (id: string) => void;
  onToggleSelectAll: () => void;
  onPreviewFile: (file: ScannedFile) => void;
  onOpenRecoveryDestination: () => void;
  onClearFiles: () => void;
  onScanPhoneStorage: () => void;
  isScanning: boolean;
  scanProgress: number;
  currentScanningPath: string;
}

export const DataScannerView: React.FC<DataScannerViewProps> = ({
  currentLanguage,
  files,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onToggleSelectFile,
  onToggleSelectAll,
  onPreviewFile,
  onOpenRecoveryDestination,
  onClearFiles,
  onScanPhoneStorage,
  isScanning,
  scanProgress,
  currentScanningPath
}) => {
  const t = translations[currentLanguage];
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Filter files based on Category and Search Query
  const filteredFiles = files.filter((file) => {
    const matchCategory =
      activeCategory === 'all'
        ? true
        : activeCategory === 'whatsapp'
        ? file.category === 'whatsapp'
        : activeCategory === 'sdcard'
        ? file.category === 'sdcard'
        : file.category === activeCategory;

    const matchQuery =
      searchQuery.trim() === ''
        ? true
        : file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          file.devicePath.toLowerCase().includes(searchQuery.toLowerCase()) ||
          file.extension.toLowerCase().includes(searchQuery.toLowerCase());

    return matchCategory && matchQuery;
  });

  const selectedInFilter = filteredFiles.filter((f) => f.isSelected).length;
  const allSelectedInFilter = filteredFiles.length > 0 && selectedInFilter === filteredFiles.length;
  const totalSelectedGlobally = files.filter((f) => f.isSelected).length;

  const categoriesList: { id: FileCategory; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'all', label: t.catAll, icon: <Filter className="w-3.5 h-3.5" />, count: files.length },
    { id: 'photos', label: t.catPhotos, icon: <Image className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'photos').length },
    { id: 'videos', label: t.catVideos, icon: <Video className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'videos').length },
    { id: 'audio', label: t.catAudio, icon: <Music className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'audio').length },
    { id: 'documents', label: t.catDocuments, icon: <FileText className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'documents').length },
    { id: 'archives', label: t.catArchives, icon: <Archive className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'archives').length },
    { id: 'whatsapp', label: t.catWhatsApp, icon: <MessageSquare className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'whatsapp').length },
    { id: 'sdcard', label: t.catSdCard, icon: <HardDrive className="w-3.5 h-3.5" />, count: files.filter((f) => f.category === 'sdcard').length }
  ];

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-5">
      {/* Scanning Header & Animated Progress Bar */}
      {isScanning && (
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping"></span>
              <span className="font-bold text-emerald-900">{t.scanningInProgress} ({scanProgress}%)</span>
            </div>
            <span className="text-slate-600 font-mono">{currentScanningPath}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-emerald-600 h-2 rounded-full transition-all duration-300 shadow-xs"
              style={{ width: `${scanProgress}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">{t.scannedLocations}</p>
        </div>
      )}

      {/* Category Pills Navigation */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
        {categoriesList.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-slate-200/80'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeCategory === cat.id ? 'bg-emerald-800 text-white' : 'bg-slate-200/70 text-slate-600'
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search & Bulk Selection Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            id="file-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
          />
        </div>

        {/* View Switcher & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {files.length > 0 && (
            <button
              onClick={onClearFiles}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-700 transition-colors cursor-pointer"
              title="Clear current data"
            >
              <span>{currentLanguage === 'hi' ? 'डेटा साफ़ करें' : 'Clear Data'}</span>
            </button>
          )}

          <button
            onClick={onScanPhoneStorage}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span>{currentLanguage === 'hi' ? 'फोन स्टोरेज स्कैन करें' : 'Scan Phone Storage'}</span>
          </button>

          <button
            id="btn-toggle-select-all"
            onClick={onToggleSelectAll}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {allSelectedInFilter ? (
              <CheckSquare className="w-4 h-4 text-emerald-600" />
            ) : (
              <Square className="w-4 h-4 text-slate-400" />
            )}
            <span>{allSelectedInFilter ? t.deselectAll : t.selectAll}</span>
          </button>

          <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs cursor-pointer ${
                viewMode === 'list' ? 'bg-white text-emerald-600 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs cursor-pointer ${
                viewMode === 'grid' ? 'bg-white text-emerald-600 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          <button
            id="btn-recover-selected-toolbar"
            onClick={onOpenRecoveryDestination}
            disabled={totalSelectedGlobally === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              totalSelectedGlobally > 0
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
            }`}
          >
            <FolderDown className="w-4 h-4" />
            <span>{t.recoverSelected} ({totalSelectedGlobally})</span>
          </button>
        </div>
      </div>

      {/* Files Display: List vs Grid */}
      {filteredFiles.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-slate-200 rounded-2xl space-y-4 bg-slate-50/50 p-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
            <HardDrive className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 text-sm">
              {currentLanguage === 'hi' ? 'फोन का स्टोरेज कनेक्ट और स्कैन करें' : 'Phone Storage Ready for Deep Scanning'}
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              {currentLanguage === 'hi'
                ? 'पुराना डेटा हटा दिया गया है। अपने मोबाइल का स्टोरेज ऑटोमैटिक स्कैन करने के लिए नीचे दिए बटन पर टैप करें।'
                : 'Prior data cleared. Tap below to automatically scan the connected phone storage and display deleted/recoverable files.'}
            </p>
          </div>
          <button
            onClick={onScanPhoneStorage}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-transform active:scale-95 cursor-pointer"
          >
            <HardDrive className="w-4 h-4" />
            <span>{currentLanguage === 'hi' ? '🔍 अभी फोन का स्टोरेज स्कैन करें' : '🔍 Scan Phone Storage Now'}</span>
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 uppercase tracking-wider font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3 w-10 text-center">#</th>
                  <th className="p-3">{t.fileName}</th>
                  <th className="p-3 w-28">{t.fileSize}</th>
                  <th className="p-3 w-40">{t.modifiedDate}</th>
                  <th className="p-3">{t.devicePath}</th>
                  <th className="p-3 w-28">{t.statusCol}</th>
                  <th className="p-3 w-24 text-right">{t.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {filteredFiles.map((file) => (
                  <tr
                    key={file.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      file.isSelected ? 'bg-emerald-50/50' : ''
                    }`}
                  >
                    <td className="p-3 text-center">
                      <button onClick={() => onToggleSelectFile(file.id)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                        {file.isSelected ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                    <td className="p-3 font-semibold text-slate-900 flex items-center space-x-2">
                      <span className="p-1.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200/60">
                        {file.category === 'photos' && <Image className="w-3.5 h-3.5 text-blue-600" />}
                        {file.category === 'videos' && <Video className="w-3.5 h-3.5 text-purple-600" />}
                        {file.category === 'audio' && <Music className="w-3.5 h-3.5 text-amber-600" />}
                        {file.category === 'documents' && <FileText className="w-3.5 h-3.5 text-emerald-600" />}
                        {file.category === 'whatsapp' && <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />}
                        {file.category === 'sdcard' && <HardDrive className="w-3.5 h-3.5 text-amber-600" />}
                        {file.category === 'archives' && <Archive className="w-3.5 h-3.5 text-rose-600" />}
                      </span>
                      <span className="truncate max-w-[220px]" title={file.name}>
                        {file.name}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-500">{formatBytes(file.sizeBytes)}</td>
                    <td className="p-3 text-slate-500 font-mono">{file.modifiedDate}</td>
                    <td className="p-3 text-slate-500 font-mono truncate max-w-[200px]" title={file.devicePath}>
                      {file.devicePath}
                    </td>
                    <td className="p-3">
                      {file.status === 'DELETED_CANDIDATE' ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          Carved File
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
      ) : (
        /* Grid Thumbnail View */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              onClick={() => onToggleSelectFile(file.id)}
              className={`group relative p-3 rounded-xl border transition-all cursor-pointer ${
                file.isSelected
                  ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-400 shadow-xs'
                  : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300'
              }`}
            >
              {/* Checkbox badge */}
              <div className="absolute top-2 right-2 z-10">
                {file.isSelected ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                )}
              </div>

              {/* Thumbnail Container */}
              <div className="w-full aspect-square rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden mb-2 relative">
                {file.previewUrl ? (
                  <img
                    src={file.previewUrl}
                    alt={file.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-slate-400">
                    {file.category === 'photos' && <Image className="w-8 h-8 text-blue-600" />}
                    {file.category === 'videos' && <Video className="w-8 h-8 text-purple-600" />}
                    {file.category === 'audio' && <Music className="w-8 h-8 text-amber-600" />}
                    {file.category === 'documents' && <FileText className="w-8 h-8 text-emerald-600" />}
                    {file.category === 'whatsapp' && <MessageSquare className="w-8 h-8 text-emerald-600" />}
                    {file.category === 'sdcard' && <HardDrive className="w-8 h-8 text-amber-600" />}
                    {file.category === 'archives' && <Archive className="w-8 h-8 text-rose-600" />}
                  </div>
                )}

                {/* Preview Trigger on Hover */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreviewFile(file);
                  }}
                  className="absolute bottom-1 right-1 p-1 rounded-md bg-white/90 shadow-xs text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border border-slate-200"
                  title="Inspect"
                >
                  <Eye className="w-3 h-3" />
                </button>
              </div>

              {/* Title & Size */}
              <p className="text-xs font-bold text-slate-800 truncate" title={file.name}>
                {file.name}
              </p>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-medium mt-1">
                <span>{formatBytes(file.sizeBytes)}</span>
                <span className="uppercase font-mono">{file.extension}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
