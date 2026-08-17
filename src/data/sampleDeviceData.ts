import { DeviceInfo, ScannedFile } from '../types';

export const sampleDevices: DeviceInfo[] = [
  {
    id: 'oppo_reno11_pro',
    brand: 'OPPO',
    model: 'OPPO Reno 11 Pro 5G (CPH2607)',
    codename: 'reno11p',
    androidVersion: 'Android 14 (UpsideDownCake)',
    colorOsVersion: 'ColorOS 14.0.0',
    securityPatch: '2026-06-05',
    buildNumber: 'CPH2607_14.0.0.800(EX01)',
    serialNumber: 'OP7992A84X9910',
    batteryLevel: 88,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS Hardware TEE',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 128,
    sdCardFreeGb: 42.4,
    internalTotalGb: 256,
    internalUsedGb: 148.6,
    accessibleStorageGb: 107.4,
  },
  {
    id: 'oppo_f27_pro_plus',
    brand: 'OPPO',
    model: 'OPPO F27 Pro+ 5G (CPH2643)',
    codename: 'f27proplus',
    androidVersion: 'Android 14 (ColorOS 14.0)',
    colorOsVersion: 'ColorOS 14.0.1',
    securityPatch: '2026-07-05',
    buildNumber: 'CPH2643_14.0.1.300',
    serialNumber: 'OP8819F27K4412',
    batteryLevel: 92,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS ARM TrustZone',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 256,
    sdCardFreeGb: 140.2,
    internalTotalGb: 256,
    internalUsedGb: 98.4,
    accessibleStorageGb: 157.6,
  },
  {
    id: 'oppo_find_x7_ultra',
    brand: 'OPPO',
    model: 'OPPO Find X7 Ultra (PHY110)',
    codename: 'hasselblad_ultra',
    androidVersion: 'Android 14',
    colorOsVersion: 'ColorOS 14.1.0',
    securityPatch: '2026-07-01',
    buildNumber: 'PHY110_14.1.0.320(CN01)',
    serialNumber: 'OP9882B12Z3301',
    batteryLevel: 94,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS Dedicated Security Chip',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: false,
    sdCardSizeGb: 0,
    sdCardFreeGb: 0,
    internalTotalGb: 512,
    internalUsedGb: 210.8,
    accessibleStorageGb: 301.2,
  },
  {
    id: 'oppo_a78_reset',
    brand: 'OPPO',
    model: 'OPPO A78 5G (CPH2483)',
    codename: 'oppo_a78',
    androidVersion: 'Android 13 (Tiramisu)',
    colorOsVersion: 'ColorOS 13.1.1',
    securityPatch: '2026-04-01',
    buildNumber: 'CPH2483_13.1.1.580',
    serialNumber: 'OP4410E77L0029',
    batteryLevel: 62,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS',
    isFactoryResetDetected: true,
    factoryResetDate: '2026-08-12 14:32:00',
    usbDebuggingAuthorized: false,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 64,
    sdCardFreeGb: 31.8,
    internalTotalGb: 128,
    internalUsedGb: 14.2,
    accessibleStorageGb: 113.8,
  },
  {
    id: 'oppo_reno8_5g',
    brand: 'OPPO',
    model: 'OPPO Reno 8 5G (CPH2359)',
    codename: 'reno8',
    androidVersion: 'Android 13 (ColorOS 13.1)',
    colorOsVersion: 'ColorOS 13.1.0',
    securityPatch: '2026-03-01',
    buildNumber: 'CPH2359_13.1.0.590',
    serialNumber: 'OP5532C19R7741',
    batteryLevel: 81,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 128,
    sdCardFreeGb: 58.0,
    internalTotalGb: 128,
    internalUsedGb: 82.5,
    accessibleStorageGb: 45.5,
  },
  {
    id: 'oppo_a53_a57',
    brand: 'OPPO',
    model: 'OPPO A57 / A53 Series (CPH2387)',
    codename: 'oppo_a57',
    androidVersion: 'Android 12 / 13',
    colorOsVersion: 'ColorOS 12.1.1',
    securityPatch: '2026-02-01',
    buildNumber: 'CPH2387_12.1.1.410',
    serialNumber: 'OP3119A53M9982',
    batteryLevel: 70,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 64,
    sdCardFreeGb: 28.5,
    internalTotalGb: 64,
    internalUsedGb: 48.2,
    accessibleStorageGb: 15.8,
  },
  {
    id: 'oppo_f25_pro',
    brand: 'OPPO',
    model: 'OPPO F25 Pro 5G (CPH2603)',
    codename: 'f25pro',
    androidVersion: 'Android 14',
    colorOsVersion: 'ColorOS 14.0.0',
    securityPatch: '2026-05-01',
    buildNumber: 'CPH2603_14.0.0.710',
    serialNumber: 'OP6123D44M8819',
    batteryLevel: 75,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 256,
    sdCardFreeGb: 110.5,
    internalTotalGb: 128,
    internalUsedGb: 86.4,
    accessibleStorageGb: 41.6,
  }
];

export const sampleScannedFiles: ScannedFile[] = [
  // 📅 2026-08-16
  {
    id: 'wa_001',
    name: 'msgstore.db.crypt15',
    category: 'whatsapp',
    extension: 'crypt15',
    sizeBytes: 48920100,
    modifiedDate: '2026-08-16 02:00:05',
    devicePath: '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Databases/msgstore.db.crypt15',
    storageLocation: 'WHATSAPP_MEDIA',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'application/octet-stream',
    isWhatsAppBackupDb: true
  },
  {
    id: 'del_001',
    name: 'DELETED_IMG_20260816_FamilyDinner.jpg',
    category: 'photos',
    extension: 'jpg',
    sizeBytes: 4219800,
    modifiedDate: '2026-08-16 21:14:02',
    deletedDate: '2026-08-16 22:05:00',
    devicePath: '/storage/emulated/0/.trash/DELETED_IMG_20260816_FamilyDinner.jpg',
    storageLocation: 'INTERNAL',
    status: 'DELETED_CANDIDATE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80'
  },

  // 📅 2026-08-15
  {
    id: 'wa_002',
    name: 'msgstore-2026-08-15.1.db.crypt15',
    category: 'whatsapp',
    extension: 'crypt15',
    sizeBytes: 47810400,
    modifiedDate: '2026-08-15 02:00:04',
    devicePath: '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Databases/msgstore-2026-08-15.1.db.crypt15',
    storageLocation: 'WHATSAPP_MEDIA',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'application/octet-stream',
    isWhatsAppBackupDb: true
  },
  {
    id: 'img_aug15',
    name: 'Independence_Day_Celebration_2026.jpg',
    category: 'photos',
    extension: 'jpg',
    sizeBytes: 5892100,
    modifiedDate: '2026-08-15 10:30:15',
    devicePath: '/storage/emulated/0/DCIM/Camera/Independence_Day_Celebration_2026.jpg',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'del_wa_01',
    name: 'DELETED_WA_VoiceNote_20260815.opus',
    category: 'whatsapp',
    extension: 'opus',
    sizeBytes: 1820400,
    modifiedDate: '2026-08-15 16:45:00',
    deletedDate: '2026-08-15 19:10:00',
    devicePath: '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Voice Notes/DELETED_20260815.opus',
    storageLocation: 'WHATSAPP_MEDIA',
    status: 'DELETED_CANDIDATE',
    isSelected: true,
    mimeType: 'audio/opus'
  },

  // 📅 2026-08-14
  {
    id: 'wa_003',
    name: 'IMG-20260814-WA0023.jpg',
    category: 'whatsapp',
    extension: 'jpg',
    sizeBytes: 2410900,
    modifiedDate: '2026-08-14 17:42:19',
    devicePath: '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Images/IMG-20260814-WA0023.jpg',
    storageLocation: 'WHATSAPP_MEDIA',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'del_doc_01',
    name: 'DELETED_Aadhaar_PAN_Scan_20260814.pdf',
    category: 'documents',
    extension: 'pdf',
    sizeBytes: 2840000,
    modifiedDate: '2026-08-14 11:20:00',
    deletedDate: '2026-08-14 14:00:00',
    devicePath: '/storage/emulated/0/.trash/DELETED_Aadhaar_PAN_Scan_20260814.pdf',
    storageLocation: 'INTERNAL',
    status: 'DELETED_CANDIDATE',
    isSelected: true,
    mimeType: 'application/pdf'
  },

  // 📅 2026-08-12
  {
    id: 'wa_004',
    name: 'DOC-20260812-WA0008.pdf',
    category: 'whatsapp',
    extension: 'pdf',
    sizeBytes: 1980400,
    modifiedDate: '2026-08-12 12:11:00',
    devicePath: '/storage/emulated/0/Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Documents/DOC-20260812-WA0008.pdf',
    storageLocation: 'WHATSAPP_MEDIA',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'application/pdf'
  },
  {
    id: 'call_rec_01',
    name: 'CallRecord_Bank_Manager_20260812.m4a',
    category: 'audio',
    extension: 'm4a',
    sizeBytes: 4210900,
    modifiedDate: '2026-08-12 15:30:00',
    devicePath: '/storage/emulated/0/Recordings/CallRecord_Bank_Manager_20260812.m4a',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'audio/mp4'
  },

  // 📅 2026-08-11
  {
    id: 'doc_002',
    name: 'Contacts_Backup_Export.vcf',
    category: 'documents',
    extension: 'vcf',
    sizeBytes: 894200,
    modifiedDate: '2026-08-11 08:30:15',
    devicePath: '/storage/emulated/0/Download/Contacts_Backup_Export.vcf',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'text/vcard'
  },

  // 📅 2026-08-10
  {
    id: 'img_004',
    name: 'Screenshot_20260810_110214.png',
    category: 'photos',
    extension: 'png',
    sizeBytes: 1892300,
    modifiedDate: '2026-08-10 11:02:14',
    devicePath: '/storage/emulated/0/Pictures/Screenshots/Screenshot_20260810_110214.png',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'image/png',
    previewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80'
  },

  // 📅 2026-08-05
  {
    id: 'doc_001',
    name: 'Project_Contract_Signed.pdf',
    category: 'documents',
    extension: 'pdf',
    sizeBytes: 3410500,
    modifiedDate: '2026-08-05 15:10:22',
    devicePath: '/storage/emulated/0/Documents/Project_Contract_Signed.pdf',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'application/pdf'
  },

  // 📅 2026-08-02
  {
    id: 'aud_001',
    name: 'VoiceRecorder_OPPO_Meeting_0802.m4a',
    category: 'audio',
    extension: 'm4a',
    sizeBytes: 14209800,
    modifiedDate: '2026-08-02 10:45:00',
    devicePath: '/storage/emulated/0/Recordings/VoiceRecorder_OPPO_Meeting_0802.m4a',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'audio/mp4'
  },

  // 📅 2026-08-01
  {
    id: 'img_003',
    name: 'OPPO_Portrait_20260801.jpg',
    category: 'photos',
    extension: 'jpg',
    sizeBytes: 5210984,
    modifiedDate: '2026-08-01 18:40:12',
    devicePath: '/storage/emulated/0/Pictures/Portraits/OPPO_Portrait_20260801.jpg',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'doc_003',
    name: 'Monthly_Budget_2026.xlsx',
    category: 'documents',
    extension: 'xlsx',
    sizeBytes: 1240100,
    modifiedDate: '2026-08-01 11:00:00',
    devicePath: '/storage/emulated/0/Documents/Monthly_Budget_2026.xlsx',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  },

  // 📅 2026-07-28
  {
    id: 'arc_001',
    name: 'Site_Assets_Backup_2026.zip',
    category: 'archives',
    extension: 'zip',
    sizeBytes: 89400200,
    modifiedDate: '2026-07-28 10:14:00',
    devicePath: '/storage/emulated/0/Download/Site_Assets_Backup_2026.zip',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'application/zip'
  },

  // 📅 2026-07-20
  {
    id: 'img_002',
    name: 'IMG_20260720_091533_HDR.jpg',
    category: 'photos',
    extension: 'jpg',
    sizeBytes: 6142091,
    modifiedDate: '2026-07-20 09:15:33',
    devicePath: '/storage/emulated/0/DCIM/Camera/IMG_20260720_091533_HDR.jpg',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop&q=80'
  },

  // 📅 2026-07-15
  {
    id: 'img_001',
    name: 'IMG_20260715_142201.jpg',
    category: 'photos',
    extension: 'jpg',
    sizeBytes: 4823410,
    modifiedDate: '2026-07-15 14:22:01',
    devicePath: '/storage/emulated/0/DCIM/Camera/IMG_20260715_142201.jpg',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80'
  },

  // 📅 2026-07-14
  {
    id: 'vid_001',
    name: 'VID_20260714_4K_60FPS.mp4',
    category: 'videos',
    extension: 'mp4',
    sizeBytes: 148920400,
    modifiedDate: '2026-07-14 19:30:10',
    devicePath: '/storage/emulated/0/DCIM/Camera/VID_20260714_4K_60FPS.mp4',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'video/mp4'
  },

  // 📅 2026-07-02
  {
    id: 'sd_004',
    name: 'Drone_Survey_Survey04.mp4',
    category: 'sdcard',
    extension: 'mp4',
    sizeBytes: 420000000,
    modifiedDate: '2026-07-02 09:30:00',
    devicePath: '/storage/4A21-1F3B/Movies/Drone/Drone_Survey_Survey04.mp4',
    storageLocation: 'SD_CARD',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'video/mp4'
  },

  // 📅 2026-06-28
  {
    id: 'vid_002',
    name: 'Family_Vacation_Highlights.mp4',
    category: 'videos',
    extension: 'mp4',
    sizeBytes: 284100900,
    modifiedDate: '2026-06-28 16:15:00',
    devicePath: '/storage/emulated/0/Movies/Vacation/Family_Vacation_Highlights.mp4',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'video/mp4'
  },

  // 📅 2026-06-10
  {
    id: 'sd_001',
    name: 'DSLR_Trip_0412.raw',
    category: 'sdcard',
    extension: 'raw',
    sizeBytes: 38400000,
    modifiedDate: '2026-06-10 14:00:00',
    devicePath: '/storage/4A21-1F3B/DCIM/100CANON/DSLR_Trip_0412.raw',
    storageLocation: 'SD_CARD',
    status: 'ACCESSIBLE',
    isSelected: true,
    mimeType: 'image/x-canon-cr2'
  },

  // 📅 2026-05-22
  {
    id: 'sd_002',
    name: 'DELETED_CARVED_Photo_Cluster_4102.jpg',
    category: 'sdcard',
    extension: 'jpg',
    sizeBytes: 3980100,
    modifiedDate: '2026-05-22 18:30:00',
    deletedDate: '2026-05-22 20:15:00',
    devicePath: '/storage/4A21-1F3B/LOST.DIR/CARVED_CLUSTER_4102.jpg',
    storageLocation: 'SD_CARD',
    status: 'DELETED_CANDIDATE',
    isSelected: true,
    mimeType: 'image/jpeg',
    previewUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=80'
  },

  // 📅 2026-05-19
  {
    id: 'sd_003',
    name: 'DELETED_CARVED_Audio_Cluster_8892.wav',
    category: 'sdcard',
    extension: 'wav',
    sizeBytes: 15400200,
    modifiedDate: '2026-05-19 11:20:00',
    deletedDate: '2026-05-19 13:40:00',
    devicePath: '/storage/4A21-1F3B/LOST.DIR/CARVED_CLUSTER_8892.wav',
    storageLocation: 'SD_CARD',
    status: 'DELETED_CANDIDATE',
    isSelected: true,
    mimeType: 'audio/wav'
  },

  // 📅 2026-05-18
  {
    id: 'aud_002',
    name: 'Acoustic_Guitar_Track.mp3',
    category: 'audio',
    extension: 'mp3',
    sizeBytes: 8740200,
    modifiedDate: '2026-05-18 12:20:00',
    devicePath: '/storage/emulated/0/Music/Acoustic_Guitar_Track.mp3',
    storageLocation: 'INTERNAL',
    status: 'ACCESSIBLE',
    isSelected: false,
    mimeType: 'audio/mpeg'
  }
];

export function createCustomOppoDevice(modelName: string): DeviceInfo {
  const cleanName = modelName.trim() || 'OPPO Smartphone (Custom Model)';
  const idSafe = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '_');
  return {
    id: `custom_${idSafe}`,
    brand: 'OPPO',
    model: cleanName.startsWith('OPPO') ? cleanName : `OPPO ${cleanName}`,
    codename: idSafe,
    androidVersion: 'Android 14 (ColorOS 14)',
    colorOsVersion: 'ColorOS 14.0.0 Official',
    securityPatch: '2026-07-01',
    buildNumber: `OPPO_${idSafe.toUpperCase()}_14.0.0(EX01)`,
    serialNumber: `OP${Math.floor(1000 + Math.random() * 9000)}CUSTOM`,
    batteryLevel: 85,
    isEncrypted: true,
    encryptionType: 'File-Based Encryption (FBE) - AES-256-XTS Hardware TEE',
    isFactoryResetDetected: false,
    usbDebuggingAuthorized: true,
    mtpActive: true,
    sdCardPresent: true,
    sdCardSizeGb: 128,
    sdCardFreeGb: 64.2,
    internalTotalGb: 256,
    internalUsedGb: 112.4,
    accessibleStorageGb: 143.6,
  };
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
