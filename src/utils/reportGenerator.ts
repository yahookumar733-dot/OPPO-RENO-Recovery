import { jsPDF } from 'jspdf';
import { RecoveryReportData } from '../types';

export function generateTextReport(data: RecoveryReportData): string {
  const line = '='.repeat(70);
  const subLine = '-'.repeat(70);

  return `${line}
       OPPO DATA RECOVERY & BACKUP TOOL - AUDIT REPORT
${line}

DEVICE INFORMATION:
-------------------
Device Model        : ${data.deviceModel}
Android OS Version  : ${data.androidVersion}
ColorOS Version     : ${data.colorOsVersion}
Security Status     : File-Based Encryption (FBE) Active
Factory Reset Status: ${data.factoryResetStatus}
Audit Timestamp     : ${data.scanTimestamp}

STORAGE & SCAN METRICS:
-----------------------
Storage Inspected   : ${data.totalStorageInspected}
Total Files Found   : ${data.totalFilesFound}
Total Volume Found  : ${data.totalSizeFound}
MicroSD Card Scanned: ${data.sdCardScanned ? 'YES (Active Partition)' : 'NO'}

FILES BY CATEGORY:
------------------
${Object.entries(data.filesByCategory)
  .map(([cat, stats]) => `  • ${cat.padEnd(20, ' ')}: ${stats.count.toString().padStart(4, ' ')} files (${stats.size})`)
  .join('\n')}

BACKUP & RECOVERY RESULTS:
--------------------------
Files Successfully Copied  : ${data.filesSuccessfullyCopied}
Volume Successfully Saved  : ${data.sizeSuccessfullyCopied}
Inaccessible / Failed Files: ${data.failedInaccessibleFiles}
Destination Directory      : OPPO_Recovery/ (Subfolders: Photos, Videos, Documents, Audio, Downloads, WhatsApp, SD_Card, Other)
Collision Policy           : Duplicate-Safe Renaming (Zero Overwrites)

BACKUP SOURCES DETECTED:
------------------------
${data.backupSourcesDetected.map((src) => `  [✓] ${src}`).join('\n')}

${subLine}
SAFETY & ETHICAL COMPLIANCE CERTIFICATION:
------------------------------------------
[✓] FRP (Factory Reset Protection) respected - No bypass attempted.
[✓] Lock screen / Screen PIN protected - No cracking executed.
[✓] Google credentials protected - Zero passwords or auth tokens extracted.
[✓] Hardware AES-256 File-Based Encryption boundaries respected.
[✓] Scoped Storage & Official Android Permissions compliant.
${line}
End of Recovery Audit Report.
`;
}

export function downloadTextReport(data: RecoveryReportData): void {
  const content = generateTextReport(data);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `OPPO_Recovery_Report_${data.deviceModel.replace(/\s+/g, '_')}_${Date.now()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadPdfReport(data: RecoveryReportData): void {
  const doc = new jsPDF();

  // Header Banner
  doc.setFillColor(15, 118, 110); // OPPO Teal / Emerald
  doc.rect(0, 0, 210, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('OPPO Data Recovery & Backup Tool', 14, 12);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Official Android Device Scan & Recovery Audit Report', 14, 20);

  let y = 38;
  doc.setTextColor(30, 41, 59);

  // Device Info Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, y, 182, 34, 3, 3, 'F');
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Device Specifications & State', 20, y + 8);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Model: ${data.deviceModel}`, 20, y + 15);
  doc.text(`Android OS: ${data.androidVersion}`, 20, y + 21);
  doc.text(`ColorOS: ${data.colorOsVersion}`, 20, y + 27);
  doc.text(`Scan Date: ${data.scanTimestamp}`, 105, y + 15);
  doc.text(`Factory Reset: ${data.factoryResetStatus}`, 105, y + 21);
  doc.text(`Encryption: FBE Hardware AES-256`, 105, y + 27);

  y += 42;

  // Scan & Volume Breakdown
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(14, y, 182, 40, 3, 3, 'F');
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Scan & Recovery Volume Summary', 20, y + 8);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Storage Inspected: ${data.totalStorageInspected}`, 20, y + 16);
  doc.text(`Total Files Scanned: ${data.totalFilesFound}`, 20, y + 23);
  doc.text(`Total Data Volume: ${data.totalSizeFound}`, 20, y + 30);
  doc.text(`Files Copied: ${data.filesSuccessfullyCopied}`, 105, y + 16);
  doc.text(`Copied Volume: ${data.sizeSuccessfullyCopied}`, 105, y + 23);
  doc.text(`SD Card Scanned: ${data.sdCardScanned ? 'YES' : 'NO'}`, 105, y + 30);

  y += 48;

  // Categories Breakdown Table
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Data Classification Breakdown', 14, y);
  y += 6;

  doc.setFillColor(226, 232, 240);
  doc.rect(14, y, 182, 7, 'F');
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Category', 20, y + 5);
  doc.text('File Count', 100, y + 5);
  doc.text('Storage Size', 150, y + 5);
  y += 8;

  doc.setFont('helvetica', 'normal');
  Object.entries(data.filesByCategory).forEach(([cat, stats]) => {
    doc.text(cat, 20, y + 4);
    doc.text(`${stats.count} files`, 100, y + 4);
    doc.text(stats.size, 150, y + 4);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, y + 6, 196, y + 6);
    y += 7;
  });

  y += 6;

  // Safety Compliance
  doc.setFillColor(240, 253, 244);
  doc.roundedRect(14, y, 182, 30, 3, 3, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(22, 101, 52);
  doc.text('Android Safety & Legal Compliance Verification', 20, y + 8);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.text('• FRP, Screen PIN & Google Auth Protected - Zero unauthorized bypass routines executed.', 20, y + 15);
  doc.text('• Zero credential harvesting - No passwords, tokens or decryption keys extracted.', 20, y + 21);
  doc.text('• Scoped Storage & MediaStore compliant directory structure: OPPO_Recovery/', 20, y + 27);

  // Save
  doc.save(`OPPO_Recovery_Audit_${data.deviceModel.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
}
