import { NativeModules } from 'react-native';

const { FaceRecognition } = NativeModules;

if (!FaceRecognition) {
  throw new Error('FaceRecognition native module not found.');
}

export const FaceRecognitionBridge = {
  addFace: (imageUri: string, name: string, faceId: string): Promise<string> => {
    return FaceRecognition.addFace(imageUri, name, faceId);
  },

  getAllFaces: (): Promise<{ id: string; name: string }[]> => {
    return FaceRecognition.getAllFaces();
  },

  deleteFace: (faceId: string): Promise<string> => {
    return FaceRecognition.deleteFace(faceId);
  },

  checkFaceExist: (
    imageUri: string,
    threshold: number = 0.85
  ): Promise<{
    exists: boolean;
    confidence: number;
    matchedId: string;
    matchedName: string;
  }> => {
    return FaceRecognition.checkFaceExist(imageUri, threshold);
  },

  // 🚀 NEW: Quick scan folder (instant sync + background processing)
  quickScanFolder: (
    folderPath: string,
    personName: string,
    personId: string
  ): Promise<{
    totalImages: number;
    message: string;
  }> => {
    return FaceRecognition.quickScanFolder(folderPath, personName, personId);
  },

  // 📁 NEW: Regular scan folder (process all images upfront)
  scanAndUploadFolder: (
    folderPath: string,
    personName: string,
    personId: string
  ): Promise<{
    total: number;
    success: number;
    failed: number;
    skipped: number;
    successfulUris: string[];
  }> => {
    return FaceRecognition.scanAndUploadFolder(folderPath, personName, personId);
  },
};
