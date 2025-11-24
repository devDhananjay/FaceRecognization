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
};
