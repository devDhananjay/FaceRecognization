import { useState, useCallback } from 'react';
import { NativeModules } from 'react-native';

const { FaceRecognition } = NativeModules;

interface StoredFace {
  id: string;
  name: string;
}

interface BoundingBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface Landmark {
  type: number;
  x: number;
  y: number;
}

interface MatchResult {
  boundingBox: BoundingBox;
  headEulerAngleX: number;
  headEulerAngleY: number;
  headEulerAngleZ: number;
  landmarks: Landmark[];
  matchedFaceId: string;
  matchedName: string;
  matchScore: number;
  isMatch: boolean;
}

const useFaceRecognition = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storedFaces, setStoredFaces] = useState<StoredFace[]>([]);
  const [matchResult, setMatchResult] = useState<MatchResult[] | null>(null);

  const storeReferenceFace = useCallback(
    async (imageUri: string, name: string, faceId: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await FaceRecognition.storeReferenceFace(
          imageUri,
          name,
          faceId
        );
        return result; // returns string from native
      } catch (err: any) {
        setError(err.message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const fetchStoredFaces = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const faces: StoredFace[] = await FaceRecognition.getStoredFaces();
      setStoredFaces(faces);
      return faces;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const detectAndMatchFaces = useCallback(
    async (imageUri: string, faceId: string, threshold: number) => {
      setIsLoading(true);
      setError(null);
      try {
        const result: MatchResult = await FaceRecognition.detectAndMatchFaces(
          imageUri,
          faceId,
          threshold
        );
        console.log("result",result);
        
        setMatchResult([result]);
        return [result];
      } catch (err: any) {
        setError(err.message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const deleteReferenceFace = useCallback(
    async (faceId: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const result: string = await FaceRecognition.deleteReferenceFace(faceId);
        await fetchStoredFaces();
        return result;
      } catch (err: any) {
        setError(err.message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [fetchStoredFaces]
  );

  return {
    storeReferenceFace,
    fetchStoredFaces,
    detectAndMatchFaces,
    deleteReferenceFace,
    storedFaces,
    matchResult,
    isLoading,
    error,
  };
};

export default useFaceRecognition;
