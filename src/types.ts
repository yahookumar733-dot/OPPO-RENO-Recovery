export type Language = 'en' | 'hi';

export type ConnectionMode = 'DISCONNECTED' | 'MTP_CONNECTING' | 'MTP_CONNECTED' | 'ADB_AUTHORIZED' | 'CHARGING_ONLY' | 'LOCKED_DEVICE';

export type FileCategory = 'all' | 'photos' | 'videos' | 'audio' | 'documents' | 'archives' | 'whatsapp' | 'sdcard' | 'other';

export interface DeviceInfo {
  id: string;
  brand: string;
  model: string;
  codename: string;
  androidVersion: string;
  colorOsVersion: string;
  securityPatch: string;
  buildNumber: string;
  serialNumber: string;
  batteryLevel: number;
  isEncrypted: boolean;
  encryptionType: string; // e.g. "File-Based Encryption (FBE) - AES-256-XTS"
  isFactoryResetDetected: boolean;
  factoryResetDate?: string;
  usbDebuggingAuthorized: boolean;
  mtpActive: boolean;
  sdCardPresent: boolean;
  sdCardSizeGb: number;
  sdCardFreeGb: number;
  internalTotalGb: number;
  internalUsedGb: number;
  accessibleStorageGb: number;
}

export interface ScannedFile {
  id: string;
  name: string;
  category: FileCategory;
  extension: string;
  sizeBytes: number;
  modifiedDate: string;
  deletedDate?: string;
  devicePath: string;
  storageLocation: 'INTERNAL' | 'SD_CARD' | 'WHATSAPP_MEDIA' | 'APP_CACHE';
  status: 'ACCESSIBLE' | 'RECOVERABLE' | 'DELETED_CANDIDATE' | 'ENCRYPTED_LOCKED' | 'CORRUPTED';
  isSelected: boolean;
  previewUrl?: string;
  mimeType: string;
  thumbnailIcon?: string;
  isWhatsAppBackupDb?: boolean;
}

export type FolderOrganizationMode = 'by_date' | 'by_category' | 'by_year_month';

export interface BackupDestinationConfig {
  basePath: string;
  folderOrganization: FolderOrganizationMode;
  createSubfolders: boolean;
  preventOverwrite: boolean;
  duplicateSuffixFormat: 'timestamp' | 'counter';
  exportToZip: boolean;
}

export interface RecoveryReportData {
  deviceModel: string;
  androidVersion: string;
  colorOsVersion: string;
  scanTimestamp: string;
  totalStorageInspected: string;
  totalFilesFound: number;
  totalSizeFound: string;
  filesByCategory: Record<string, { count: number; size: string }>;
  filesSuccessfullyCopied: number;
  sizeSuccessfullyCopied: string;
  failedInaccessibleFiles: number;
  backupSourcesDetected: string[];
  sdCardScanned: boolean;
  factoryResetStatus: string;
  complianceCertified: boolean;
}

export interface AndroidProjectCodeFile {
  path: string;
  language: 'kotlin' | 'groovy' | 'xml' | 'json' | 'properties' | 'markdown';
  description: string;
  content: string;
}
