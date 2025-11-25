# 🐛 Quick Scan Debug Guide

## Kaise Test Kare (Step-by-Step)

### Step 1: Folder Setup
```
1. Android phone/emulator me file manager kholo
2. Download (ya Downloads) folder me jao
3. "FaceRecognitionImages" naam ka folder banao
4. Folder me kuch images daalo (5-10 test images)
```

### Step 2: App Open Karo
```
1. Face Recognition app kholo
2. Home screen dikhega
```

### Step 3: Quick Scan Start Karo
```
1. "Scan Folder (100k+)" button dabao
2. Alert box dikhega with 3 options:
   - Cancel
   - 🚀 Quick Scan
   - ⏱️ Regular Scan
3. "🚀 Quick Scan" dabao
```

### Step 4: Check Kya Hota Hai

#### Expected Behavior (Sahi hai):
```
✅ Alert aana chahiye: "Quick Scan Complete!"
✅ Message: "Found X images"
✅ "Background Processing Started"
✅ Top pe green progress bar dikhna chahiye
✅ App crash nahi hona chahiye
```

#### Agar Crash Ho (Problem hai):
```
❌ App suddenly close ho jata hai
❌ Alert nahi aata
❌ Black/white screen dikta hai
```

---

## Possible Crash Reasons & Fixes

### Issue 1: Permission Problem
**Symptom:** Alert aata hai "Permission Denied"

**Fix:**
```
Settings → Apps → Face Recognition → Permissions
Enable: Photos and videos / Files and media
```

### Issue 2: Folder Not Found
**Symptom:** Alert: "Folder Not Found"

**Fix:**
```
1. File manager check karo
2. Path exactly "FaceRecognitionImages" hai?
3. Capital letters sahi hai?
4. Location: Download/FaceRecognitionImages (ya Downloads/)
```

### Issue 3: Actual Crash (App Closes)
**What to Check:**

1. **Logcat Command:**
```bash
adb logcat -d | grep -i "fatal"
```

2. **Check React Native Logs:**
```bash
adb logcat -d | grep "ReactNativeJS"
```

3. **Check Face Recognition Module:**
```bash
adb logcat -d | grep "FaceRecognition"
```

---

## Debugging Steps

### If Crash Happens IMMEDIATELY After Clicking "Quick Scan":

**Possible Cause:** React Native Bridge issue

**Check:**
1. Is `FaceRecognitionBridge.quickScanFolder` properly exported?
2. Is native module loaded correctly?

**Test:**
```typescript
// Add this console log in AccessListScreen.tsx
console.log('FaceRecognitionBridge:', FaceRecognitionBridge);
console.log('quickScanFolder available:', typeof FaceRecognitionBridge.quickScanFolder);
```

### If Crash Happens AFTER Alert "Quick Scan Complete":

**Possible Cause:** Background processing issue

**Check:**
1. Kotlin background processing coroutine error
2. File access permission issue
3. Memory issue with large number of images

**Fix:**
```kotlin
// Check if startBackgroundProcessing has proper error handling
// Line ~1935 in FaceRecognitionModule.kt
```

### If Crash Happens When Updating Realm:

**Possible Cause:** Realm write error

**Check:**
1. Is realm instance available?
2. Is Realm schema correct?
3. Primary key conflict?

**Test:**
```typescript
// Add try-catch in onImageProcessed listener
useEffect(() => {
  if (!realm) {
    console.log('❌ Realm not available!');
    return;
  }
  console.log('✅ Realm available');
  // ... rest of code
}, [realm]);
```

---

## Quick Scan Flow (For Reference)

```
User clicks "Quick Scan"
    ↓
requestStoragePermission() ← Check here if fails
    ↓
FaceRecognitionBridge.quickScanFolder() ← Check here if crashes
    ↓
Kotlin: quickScanFolder() finds images ← Check here if folder error
    ↓
Return result with totalImages
    ↓
Show Alert "Quick Scan Complete" ← Check if this shows
    ↓
startBackgroundProcessing() in Kotlin ← Check here if crash after alert
    ↓
Process images in parallel (6 at a time)
    ↓
For each processed image:
  - sendImageProcessedEvent() ← Check here
    ↓
React Native listener receives event
    ↓
Realm.write() saves image ← Check here if crashes during processing
    ↓
Image appears in "Show Saved Images"
```

---

## Test Commands

### 1. Clear Logcat
```bash
adb logcat -c
```

### 2. Start Logcat Monitoring
```bash
adb logcat | grep -E "(FATAL|crash|Exception|FaceRecognition)"
```

### 3. Trigger Quick Scan in App

### 4. Check Logs
```bash
adb logcat -d > crash_log.txt
```

---

## Expected Logs (Normal Flow)

```
FaceRecognition: 🚀 Quick scanning folder: /storage/emulated/0/Download/FaceRecognitionImages
FaceRecognition: ✅ Found 10 images
FaceRecognition: ✅ Quick scan complete! Starting background processing...
FaceRecognition: 🚀 Background processing started: 10 images
ReactNativeJS: 📥 Image processed: batch_xxx_img_1
ReactNativeJS: ✅ Realm updated for: batch_xxx_img_1
FaceRecognition: ✅ Processed: batch_xxx_img_1
```

---

## Specific Things to Check

### In React Native (AccessListScreen.tsx):

1. Line ~1302: `if (!realm) return;` ← Is realm initialized?
2. Line ~1331: `FaceRecognitionBridge.quickScanFolder()` ← Does this throw error?
3. Line ~1055: `onImageProcessed` listener ← Is this triggered?

### In Kotlin (FaceRecognitionModule.kt):

1. Line ~1879: `quickScanFolder()` ← Entry point
2. Line ~1935: `startBackgroundProcessing()` ← Background job starts
3. Line ~2013: `sendImageProcessedEvent()` ← Event emission

---

## Common Crash Scenarios & Solutions

### Scenario 1: Immediate Crash
```
User clicks → Crash (no alert)

Cause: Bridge method not found
Fix: Check FaceRecognitionBridge.ts exports
```

### Scenario 2: Crash After Alert
```
Alert shows → User clicks OK → Crash

Cause: Background processing error
Fix: Check startBackgroundProcessing() error handling
```

### Scenario 3: Crash During Processing
```
Progress bar shows → Crash after few images

Cause: Realm write error or memory issue
Fix: Check onImageProcessed listener & Realm writes
```

---

## Emergency Fix (If Nothing Works)

Add more try-catch blocks:

```typescript
// In startQuickFolderScan
try {
  console.log('🔍 Step 1: Starting quick scan...');
  result = await FaceRecognitionBridge.quickScanFolder(
    folderPath,
    personName,
    personId
  );
  console.log('✅ Step 2: Quick scan returned:', result);
} catch (error: any) {
  console.error('❌ Step X failed:', error);
  Alert.alert('Debug Error', `Failed at: ${error.message}`);
}
```

---

## Next Steps

1. **Follow Step 1-4 above** to trigger quick scan
2. **Note exactly when crash happens**
3. **Run logcat command** to capture logs
4. **Share the crash log** or screenshot with me
5. I'll fix the specific issue

---

**Status:** Ready for Testing
**Last Updated:** Nov 25, 2024

