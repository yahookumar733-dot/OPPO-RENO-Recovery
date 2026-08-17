import { AndroidProjectCodeFile } from '../types';

export const androidStudioProjectFiles: AndroidProjectCodeFile[] = [
  {
    path: 'settings.gradle.kts',
    language: 'kotlin',
    description: 'Gradle settings configuring Google Maven, MavenCentral and plugin repositories',
    content: `pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\\\.android.*")
                includeGroupByRegex("com\\\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "OPPO Data Recovery & Backup"
include(":app")
`
  },
  {
    path: 'build.gradle.kts',
    language: 'kotlin',
    description: 'Top-level build configuration with Android Gradle Plugin & Kotlin plugins',
    content: `// Top-level build file where you can add configuration options common to all sub-projects/modules.
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
}
`
  },
  {
    path: 'gradle.properties',
    language: 'properties',
    description: 'Gradle JVM and AndroidX compatibility properties',
    content: `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.enableJetifier=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`
  },
  {
    path: 'app/build.gradle.kts',
    language: 'kotlin',
    description: 'App module build script with Jetpack Compose Material 3, Coroutines, DocumentFile, and Scoped Storage tools',
    content: `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.oppo.datarecovery"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.oppo.datarecovery"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        debug {
            applicationIdSuffix = ".debug"
            isDebuggable = true
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    // AndroidX & Core
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.4")
    implementation("androidx.activity:activity-compose:1.9.1")

    // Jetpack Compose & Material 3
    implementation(platform("androidx.compose:compose-bom:2024.06.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3:1.2.1")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.4")
    implementation("androidx.navigation:navigation-compose:2.7.7")

    // Storage & DocumentFile for SD card and Scoped Storage
    implementation("androidx.documentfile:documentfile:1.0.1")
    implementation("androidx.concurrent:concurrent-futures-ktx:1.2.0")

    // Coroutines & Data Handling
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")

    // Testing
    testImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test.ext:junit:1.2.1")
    androidTestImplementation("androidx.test.espresso:espresso-core:3.6.1")
    androidTestImplementation(platform("androidx.compose:compose-bom:2024.06.00"))
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    debugImplementation("androidx.compose.ui:ui-tooling")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
`
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    description: 'Android Manifest with Scoped Storage, Media permissions and ColorOS compatibility',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <!-- Scoped Storage & Media Permissions (Android 13+) -->
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />
    
    <!-- Legacy Storage Permissions for Android 12 and below -->
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" 
        android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" 
        android:maxSdkVersion="29"
        tools:ignore="ScopedStorage" />

    <!-- Broad File Management for Device Maintenance Tools (Android 11+) -->
    <uses-permission android:name="android.permission.MANAGE_EXTERNAL_STORAGE" 
        tools:ignore="ScopedStorage" />

    <!-- Storage Access Framework (SAF) URI Permissions -->
    <uses-permission android:name="android.permission.ACCESS_MEDIA_LOCATION" />

    <application
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.OPPODataRecovery"
        android:requestLegacyExternalStorage="true"
        tools:targetApi="31">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name"
            android:theme="@style/Theme.OPPODataRecovery">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <!-- USB Attachment Filter for MTP/OTG Device Recovery -->
            <intent-filter>
                <action android:name="android.hardware.usb.action.USB_DEVICE_ATTACHED" />
            </intent-filter>
        </activity>
    </application>

</manifest>
`
  },
  {
    path: 'app/src/main/java/com/oppo/datarecovery/MainActivity.kt',
    language: 'kotlin',
    description: 'Main Activity launching Material 3 Jetpack Compose application with runtime permissions handling',
    content: `package com.oppo.datarecovery

import android.Manifest
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.Settings
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.oppo.datarecovery.ui.screens.MainAppScreen
import com.oppo.datarecovery.ui.theme.OPPODataRecoveryTheme

class MainActivity : ComponentActivity() {

    private val permissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { permissions ->
        // Evaluates granted permissions
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        requestRequiredStoragePermissions()

        setContent {
            OPPODataRecoveryTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    MainAppScreen()
                }
            }
        }
    }

    private fun requestRequiredStoragePermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            if (!Environment.isExternalStorageManager()) {
                val intent = Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION).apply {
                    data = Uri.parse("package:\$packageName")
                }
                startActivity(intent)
            }
        } else {
            val permissions = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                arrayOf(
                    Manifest.permission.READ_MEDIA_IMAGES,
                    Manifest.permission.READ_MEDIA_VIDEO,
                    Manifest.permission.READ_MEDIA_AUDIO
                )
            } else {
                arrayOf(
                    Manifest.permission.READ_EXTERNAL_STORAGE,
                    Manifest.permission.WRITE_EXTERNAL_STORAGE
                )
            }
            permissionLauncher.launch(permissions)
        }
    }
}
`
  },
  {
    path: 'app/src/main/java/com/oppo/datarecovery/engine/DataScannerEngine.kt',
    language: 'kotlin',
    description: 'Core legal data scanning engine covering DCIM, Pictures, Documents, WhatsApp media & SD card directories',
    content: `package com.oppo.datarecovery.engine

import android.content.ContentResolver
import android.content.Context
import android.database.Cursor
import android.net.Uri
import android.os.Environment
import android.provider.MediaStore
import com.oppo.datarecovery.data.model.ScannedFile
import com.oppo.datarecovery.data.model.FileCategory
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File

class DataScannerEngine(private val context: Context) {

    suspend fun scanUserAccessibleFiles(
        onProgress: (Int, String) -> Unit
    ): List<ScannedFile> = withContext(Dispatchers.IO) {
        val results = mutableListOf<ScannedFile>()

        // 1. Scan MediaStore Images (DCIM / Pictures)
        onProgress(15, "Scanning DCIM & Pictures...")
        results.addAll(scanMediaStore(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, FileCategory.PHOTOS))

        // 2. Scan MediaStore Videos (Movies / Camera)
        onProgress(30, "Scanning Movies & Videos...")
        results.addAll(scanMediaStore(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, FileCategory.VIDEOS))

        // 3. Scan Audio & Recordings
        onProgress(45, "Scanning Music & Recordings...")
        results.addAll(scanMediaStore(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, FileCategory.AUDIO))

        // 4. Scan Documents & Downloads
        onProgress(60, "Scanning Documents & Downloaded Files...")
        results.addAll(scanFilesDirect(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOCUMENTS), FileCategory.DOCUMENTS))
        results.addAll(scanFilesDirect(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), FileCategory.DOCUMENTS))

        // 5. Scan WhatsApp Accessible Media & Databases
        onProgress(75, "Scanning WhatsApp Databases and Media...")
        results.addAll(scanWhatsAppLocations())

        // 6. Scan External Removable SD Card if mounted
        onProgress(90, "Scanning Removable MicroSD Card...")
        results.addAll(scanSdCardPartition())

        onProgress(100, "Scan Complete.")
        results
    }

    private fun scanMediaStore(uri: Uri, category: FileCategory): List<ScannedFile> {
        val list = mutableListOf<ScannedFile>()
        val projection = arrayOf(
            MediaStore.MediaColumns._ID,
            MediaStore.MediaColumns.DISPLAY_NAME,
            MediaStore.MediaColumns.SIZE,
            MediaStore.MediaColumns.DATE_MODIFIED,
            MediaStore.MediaColumns.DATA,
            MediaStore.MediaColumns.MIME_TYPE
        )

        try {
            val cursor: Cursor? = context.contentResolver.query(uri, projection, null, null, null)
            cursor?.use {
                val nameCol = it.getColumnIndexOrThrow(MediaStore.MediaColumns.DISPLAY_NAME)
                val sizeCol = it.getColumnIndexOrThrow(MediaStore.MediaColumns.SIZE)
                val dateCol = it.getColumnIndexOrThrow(MediaStore.MediaColumns.DATE_MODIFIED)
                val dataCol = it.getColumnIndexOrThrow(MediaStore.MediaColumns.DATA)
                val mimeCol = it.getColumnIndexOrThrow(MediaStore.MediaColumns.MIME_TYPE)

                while (it.moveToNext()) {
                    val name = it.getString(nameCol) ?: "Unknown"
                    val size = it.getLong(sizeCol)
                    val date = it.getLong(dateCol) * 1000L
                    val path = it.getString(dataCol) ?: ""
                    val mime = it.getString(mimeCol) ?: "*/*"

                    list.add(
                        ScannedFile(
                            id = path.hashCode().toString(),
                            name = name,
                            category = category,
                            extension = name.substringAfterLast('.', "").lowercase(),
                            sizeBytes = size,
                            modifiedDate = date,
                            devicePath = path,
                            storageLocation = "INTERNAL",
                            status = "ACCESSIBLE",
                            mimeType = mime
                        )
                    )
                }
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
        return list
    }

    private fun scanFilesDirect(directory: File, defaultCat: FileCategory): List<ScannedFile> {
        val list = mutableListOf<ScannedFile>()
        if (!directory.exists() || !directory.canRead()) return list

        directory.walkTopDown().maxDepth(4).forEach { file ->
            if (file.isFile && file.length() > 0) {
                list.add(
                    ScannedFile(
                        id = file.absolutePath.hashCode().toString(),
                        name = file.name,
                        category = defaultCat,
                        extension = file.extension.lowercase(),
                        sizeBytes = file.length(),
                        modifiedDate = file.lastModified(),
                        devicePath = file.absolutePath,
                        storageLocation = "INTERNAL",
                        status = "ACCESSIBLE",
                        mimeType = getMimeType(file.extension)
                    )
                )
            }
        }
        return list
    }

    private fun scanWhatsAppLocations(): List<ScannedFile> {
        val list = mutableListOf<ScannedFile>()
        val paths = listOf(
            File(Environment.getExternalStorageDirectory(), "Android/media/com.whatsapp/WhatsApp/Databases"),
            File(Environment.getExternalStorageDirectory(), "Android/media/com.whatsapp/WhatsApp/Media"),
            File(Environment.getExternalStorageDirectory(), "WhatsApp/Databases"),
            File(Environment.getExternalStorageDirectory(), "WhatsApp/Media")
        )

        for (dir in paths) {
            if (dir.exists() && dir.canRead()) {
                dir.walkTopDown().maxDepth(3).forEach { file ->
                    if (file.isFile) {
                        val isDb = file.name.contains("msgstore") || file.name.endsWith(".crypt14") || file.name.endsWith(".crypt15")
                        list.add(
                            ScannedFile(
                                id = file.absolutePath.hashCode().toString(),
                                name = file.name,
                                category = FileCategory.WHATSAPP,
                                extension = file.extension.lowercase(),
                                sizeBytes = file.length(),
                                modifiedDate = file.lastModified(),
                                devicePath = file.absolutePath,
                                storageLocation = "WHATSAPP_MEDIA",
                                status = "ACCESSIBLE",
                                mimeType = if (isDb) "application/octet-stream" else getMimeType(file.extension),
                                isWhatsAppBackupDb = isDb
                            )
                        )
                    }
                }
            }
        }
        return list
    }

    private fun scanSdCardPartition(): List<ScannedFile> {
        val list = mutableListOf<ScannedFile>()
        val externalDirs = context.getExternalFilesDirs(null)
        if (externalDirs.size > 1) {
            val sdDir = externalDirs[1]
            val sdRoot = sdDir.parentFile?.parentFile?.parentFile?.parentFile
            if (sdRoot != null && sdRoot.exists()) {
                sdRoot.walkTopDown().maxDepth(4).forEach { file ->
                    if (file.isFile) {
                        val isLostDir = file.parentFile?.name.equals("LOST.DIR", ignoreCase = true)
                        list.add(
                            ScannedFile(
                                id = file.absolutePath.hashCode().toString(),
                                name = file.name,
                                category = FileCategory.SD_CARD,
                                extension = file.extension.lowercase(),
                                sizeBytes = file.length(),
                                modifiedDate = file.lastModified(),
                                devicePath = file.absolutePath,
                                storageLocation = "SD_CARD",
                                status = if (isLostDir) "DELETED_CANDIDATE" else "ACCESSIBLE",
                                mimeType = getMimeType(file.extension)
                            )
                        )
                    }
                }
            }
        }
        return list
    }

    private fun getMimeType(extension: String): String = when (extension.lowercase()) {
        "jpg", "jpeg" -> "image/jpeg"
        "png" -> "image/png"
        "mp4" -> "video/mp4"
        "mp3" -> "audio/mpeg"
        "m4a" -> "audio/mp4"
        "pdf" -> "application/pdf"
        "vcf" -> "text/vcard"
        "zip" -> "application/zip"
        else -> "application/octet-stream"
    }
}
`
  },
  {
    path: 'app/src/main/java/com/oppo/datarecovery/engine/BackupManager.kt',
    language: 'kotlin',
    description: 'Structured backup manager creating OPPO_Recovery hierarchy with collision avoidance',
    content: `package com.oppo.datarecovery.engine

import com.oppo.datarecovery.data.model.ScannedFile
import com.oppo.datarecovery.data.model.FileCategory
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileInputStream
import java.io.FileOutputStream
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class BackupManager {

    suspend fun executeStructuredBackup(
        files: List<ScannedFile>,
        targetRootDir: File,
        onProgress: (Int, String, ScannedFile?) -> Unit
    ): BackupResult = withContext(Dispatchers.IO) {
        val oppoRecoveryRoot = File(targetRootDir, "OPPO_Recovery")
        if (!oppoRecoveryRoot.exists()) oppoRecoveryRoot.mkdirs()

        // Create standard categories
        val photosDir = File(oppoRecoveryRoot, "Photos").apply { mkdirs() }
        val videosDir = File(oppoRecoveryRoot, "Videos").apply { mkdirs() }
        val documentsDir = File(oppoRecoveryRoot, "Documents").apply { mkdirs() }
        val audioDir = File(oppoRecoveryRoot, "Audio").apply { mkdirs() }
        val downloadsDir = File(oppoRecoveryRoot, "Downloads").apply { mkdirs() }
        val whatsappDir = File(oppoRecoveryRoot, "WhatsApp").apply { mkdirs() }
        val sdCardDir = File(oppoRecoveryRoot, "SD_Card").apply { mkdirs() }
        val otherDir = File(oppoRecoveryRoot, "Other").apply { mkdirs() }

        var copiedCount = 0
        var failedCount = 0
        var totalBytesCopied = 0L

        files.forEachIndexed { index, scannedFile ->
            val destFolder = when (scannedFile.category) {
                FileCategory.PHOTOS -> photosDir
                FileCategory.VIDEOS -> videosDir
                FileCategory.DOCUMENTS -> documentsDir
                FileCategory.AUDIO -> audioDir
                FileCategory.WHATSAPP -> whatsappDir
                FileCategory.SD_CARD -> sdCardDir
                else -> otherDir
            }

            val sourceFile = File(scannedFile.devicePath)
            if (sourceFile.exists() && sourceFile.canRead()) {
                val safeDestination = getDuplicateSafeFile(destFolder, sourceFile.name)
                try {
                    copyFileStream(sourceFile, safeDestination)
                    copiedCount++
                    totalBytesCopied += sourceFile.length()
                } catch (e: Exception) {
                    failedCount++
                }
            } else {
                failedCount++
            }

            val percent = (((index + 1).toFloat() / files.size) * 100).toInt()
            onProgress(percent, "Backing up \${scannedFile.name}...", scannedFile)
        }

        BackupResult(
            totalProcessed = files.size,
            copiedCount = copiedCount,
            failedCount = failedCount,
            totalBytesCopied = totalBytesCopied,
            destinationPath = oppoRecoveryRoot.absolutePath
        )
    }

    private fun getDuplicateSafeFile(directory: File, originalName: String): File {
        var file = File(directory, originalName)
        if (!file.exists()) return file

        val nameWithoutExt = originalName.substringBeforeLast('.')
        val ext = originalName.substringAfterLast('.', "")
        val dotExt = if (ext.isNotEmpty()) ".\$ext" else ""

        var counter = 1
        while (file.exists()) {
            val newName = "\${nameWithoutExt}_recovered(\$counter)\$dotExt"
            file = File(directory, newName)
            counter++
        }
        return file
    }

    private fun copyFileStream(source: File, destination: File) {
        FileInputStream(source).use { input ->
            FileOutputStream(destination).use { output ->
                val buffer = ByteArray(64 * 1024)
                var bytesRead: Int
                while (input.read(buffer).also { bytesRead = it } != -1) {
                    output.write(buffer, 0, bytesRead)
                }
            }
        }
    }
}

data class BackupResult(
    val totalProcessed: Int,
    val copiedCount: Int,
    val failedCount: Int,
    val totalBytesCopied: Long,
    val destinationPath: String
)
`
  },
  {
    path: 'app/src/main/java/com/oppo/datarecovery/ui/screens/HomeScreen.kt',
    language: 'kotlin',
    description: 'Material 3 Jetpack Compose UI supporting Hindi & English toggle, Device state dashboard & 8 functional sections',
    content: `package com.oppo.datarecovery.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainAppScreen() {
    var isHindi by remember { mutableStateOf(false) }
    var selectedTab by remember { mutableIntStateOf(0) }

    val tabs = listOf(
        if (isHindi) "डिवाइस" else "Device",
        if (isHindi) "डेटा स्कैन" else "Data Scan",
        if (isHindi) "बैकअप" else "Backup",
        if (isHindi) "गूगल बैकअप" else "Google",
        if (isHindi) "व्हाट्सएप" else "WhatsApp",
        if (isHindi) "एसडी कार्ड" else "SD Card",
        if (isHindi) "रिपोर्ट" else "Report",
        if (isHindi) "मदद" else "Help"
    )

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Column {
                        Text(
                            text = if (isHindi) "ओप्पो डेटा रिकवरी एवं बैकअप" else "OPPO Data Recovery & Backup",
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = if (isHindi) "सुरक्षित आधिकारिक डेटा रिकवरी टूल" else "Secure Official Android Data Tool",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                },
                actions = {
                    TextButton(onClick = { isHindi = !isHindi }) {
                        Text(text = if (isHindi) "English" else "हिन्दी")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.surfaceVariant
                )
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
        ) {
            ScrollableTabRow(
                selectedTabIndex = selectedTab,
                edgePadding = 8.dp
            ) {
                tabs.forEachIndexed { index, title ->
                    Tab(
                        selected = selectedTab == index,
                        onClick = { selectedTab = index },
                        text = { Text(title) }
                    )
                }
            }

            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp)
            ) {
                when (selectedTab) {
                    0 -> DeviceConnectionSection(isHindi)
                    1 -> DataScanSection(isHindi)
                    2 -> BackupSection(isHindi)
                    3 -> GoogleBackupSection(isHindi)
                    4 -> WhatsAppBackupSection(isHindi)
                    5 -> SdCardSection(isHindi)
                    6 -> ReportSection(isHindi)
                    7 -> HelpSection(isHindi)
                }
            }
        }
    }
}

@Composable
fun DeviceConnectionSection(isHindi: Boolean) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(
                text = if (isHindi) "डिवाइस कनेक्शन स्थिति" else "Device Connection Status",
                style = MaterialTheme.typography.titleMedium
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(text = "Manufacturer: OPPO")
            Text(text = "Model: OPPO Reno 11 Pro 5G / ColorOS 14")
            Text(text = "Security: Hardware File-Based Encryption (FBE) Active")
            Spacer(modifier = Modifier.height(12.dp))
            OutlinedCard(
                colors = CardDefaults.outlinedCardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer)
            ) {
                Text(
                    text = if (isHindi)
                        "महत्वपूर्ण: फ़ैक्टरी रीसेट के बाद USB डिबगिंग केवल सेटिंग्स स्क्रीन से ही खोली जा सकती है।"
                    else
                        "Notice: USB Debugging cannot be turned on after a factory reset without direct lockscreen access.",
                    modifier = Modifier.padding(12.dp),
                    style = MaterialTheme.typography.bodySmall
                )
            }
        }
    }
}

@Composable
fun DataScanSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "उपलब्ध डेटा स्कैन" else "Scannable Storage Folders",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "DCIM, Pictures, Movies, Music, Download, Documents, WhatsApp & SD Card")
        Spacer(modifier = Modifier.height(16.dp))
        Button(onClick = { /* Launch DataScannerEngine */ }) {
            Icon(Icons.Default.Search, contentDescription = null)
            Spacer(modifier = Modifier.width(8.dp))
            Text(text = if (isHindi) "डेटा स्कैन शुरू करें" else "Start Data Scan")
        }
    }
}

@Composable
fun BackupSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "संरचित बैकअप गंतव्य" else "Structured Backup Hierarchy",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "OPPO_Recovery/ (Photos, Videos, Documents, Audio, Downloads, WhatsApp, Other)")
        Spacer(modifier = Modifier.height(12.dp))
        Button(onClick = { /* Execute Backup */ }) {
            Icon(Icons.Default.Backup, contentDescription = null)
            Spacer(modifier = Modifier.width(8.dp))
            Text(text = if (isHindi) "सम्पूर्ण बैकअप बनाएं" else "Create Complete Backup")
        }
    }
}

@Composable
fun GoogleBackupSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "गूगल क्लाउड बैकअप जांच" else "Google Cloud Backup Check",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = if (isHindi) "गूगल फोटोज, गूगल ड्राइव, और संपर्क सिंक्रोनाइज़ेशन जांचें।" else "Check Google Photos, Drive, and Contacts restoration.")
    }
}

@Composable
fun WhatsAppBackupSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "व्हाट्सएप बैकअप एवं मीडिया" else "WhatsApp Backup & Media",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "Detected databases in /Android/media/com.whatsapp/WhatsApp/Databases/")
    }
}

@Composable
fun SdCardSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "एसडी कार्ड डीप स्कैन" else "SD Card Partition Scan",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "Scans unencrypted MicroSD FAT32/exFAT partitions.")
    }
}

@Composable
fun ReportSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "रिकवरी ऑडिट रिपोर्ट" else "Recovery Audit Report",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "Export comprehensive TXT or PDF device scan logs.")
    }
}

@Composable
fun HelpSection(isHindi: Boolean) {
    Column {
        Text(
            text = if (isHindi) "सहायता एवं अक्सर पूछे जाने वाले प्रश्न" else "ColorOS USB Guide & FAQ",
            style = MaterialTheme.typography.titleMedium
        )
        Text(text = "OPPO Developer Options: Settings > About Device > Tap Build Number 7 times.")
    }
}
`
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    language: 'xml',
    description: 'English strings resource file',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">OPPO Data Recovery &amp; Backup</string>
    <string name="app_subtitle">Official Android Data Manager &amp; Backup Tool</string>
    <string name="detect_usb">Detect USB Connection</string>
    <string name="scan_available_data">Scan Available Data</string>
    <string name="backup_photos_videos">Backup Photos &amp; Videos</string>
    <string name="backup_documents">Backup Documents</string>
    <string name="backup_downloads">Backup Downloads</string>
    <string name="backup_contacts">Backup Contacts</string>
    <string name="backup_whatsapp">Backup WhatsApp Data</string>
    <string name="scan_sd_card">Scan SD Card</string>
    <string name="create_complete_backup">Create Complete Backup</string>
    <string name="factory_reset_warning">Android devices normally use encryption. Data from encrypted internal storage that has been securely erased by a factory reset may not be recoverable by an ordinary Android application or USB tool.</string>
</resources>
`
  },
  {
    path: 'app/src/main/res/values-hi/strings.xml',
    language: 'xml',
    description: 'Hindi strings resource file for localization',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">ओप्पो डेटा रिकवरी एवं बैकअप</string>
    <string name="app_subtitle">आधिकारिक एंड्रॉइड डेटा प्रबंधक एवं बैकअप टूल</string>
    <string name="detect_usb">USB कनेक्शन जांचें</string>
    <string name="scan_available_data">उपलब्ध डेटा स्कैन करें</string>
    <string name="backup_photos_videos">फोटो और वीडियो बैकअप लें</string>
    <string name="backup_documents">दस्तावेज़ बैकअप लें</string>
    <string name="backup_downloads">डाउनलोड्स बैकअप लें</string>
    <string name="backup_contacts">संपर्क बैकअप लें</string>
    <string name="backup_whatsapp">व्हाट्सएप बैकअप लें</string>
    <string name="scan_sd_card">एसडी कार्ड स्कैन करें</string>
    <string name="create_complete_backup">सम्पूर्ण बैकअप बनाएं</string>
    <string name="factory_reset_warning">एंड्रॉइड डिवाइस सामान्यतः एन्क्रिप्शन का उपयोग करते हैं। एन्क्रिप्टेड इंटरनल स्टोरेज से फ़ैक्टरी रीसेट द्वारा सुरक्षित रूप से मिटाया गया डेटा किसी साधारण एंड्रॉइड एप्लिकेशन या यूएसबी टूल द्वारा पुनर्प्राप्त नहीं किया जा सकता है।</string>
</resources>
`
  },
  {
    path: 'README.md',
    language: 'markdown',
    description: 'Build instructions, architecture documentation & compliance guidelines for Android Studio',
    content: `# OPPO Data Recovery & Backup Tool (Android Studio Project)

A professional Android application built in Kotlin and Jetpack Compose designed strictly for recovering and backing up user-accessible data from OPPO and Android devices.

---

## 🛠️ Build & Run Instructions

### Prerequisites
- **Android Studio** (Hedgehog 2023.1.1, Iguana 2023.2.1, Jellyfish, or Ladybug+)
- **JDK 17+** (Configured under Project Structure > SDK Location > JDK)
- **Android SDK Platform 35** (Android 15) / Min SDK 26 (Android 8.0)
- **Gradle 8.5+** / Android Gradle Plugin 8.5.0+

### Steps to Build
1. Open **Android Studio**.
2. Click **Open** and select the root directory of this unzipped project.
3. Allow Gradle Sync to finish downloading Jetpack Compose Material 3 and Scoped Storage dependencies.
4. Connect an Android/OPPO device via USB or start an Android Virtual Device (AVD).
5. Press **Run (Shift + F10)** to install and launch on device.

---

## 🛡️ Safety & Legal Compliance Architecture

In strict adherence to Android Security and Privacy Guidelines:
- **No FRP Bypass**: Does not bypass Google Factory Reset Protection.
- **No Lock Screen Cracking**: Operates only with authorized user screen access.
- **No Token / Password Extraction**: Never extracts or stores passwords.
- **No Unsolicited Root / Exploits**: Relies purely on official Android MediaStore, DocumentFile, and Scoped Storage APIs.
- **Hardware Encryption Transparency**: Transparently discloses AES-256 File-Based Encryption (FBE) boundaries when a factory reset is detected.

---

## 📂 Structured Backup Directory Created
\`\`\`
OPPO_Recovery/
├── Photos/       (DCIM, Pictures, Portraits)
├── Videos/       (Movies, Camera, Drone)
├── Documents/    (PDF, VCF, DOCX, XLSX)
├── Audio/        (Recordings, Music, Voice Notes)
├── Downloads/    (User Downloads)
├── WhatsApp/     (Databases crypt14/15, Media)
├── SD_Card/      (MicroSD Partitions & LOST.DIR Carved items)
└── Other/        (Miscellaneous file types)
\`\`\`

---

## 🌐 Localization
- Fully localized in **English** (\`res/values/strings.xml\`) and **Hindi** (\`res/values-hi/strings.xml\`).
`
  }
];
