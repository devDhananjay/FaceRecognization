import { useState, useCallback } from 'react';
import TextRecognition from '@react-native-ml-kit/text-recognition';

/**
 * Custom hook for recognizing text from images using ML Kit
 * @returns Object containing { recognizedText, loading, error, recognizeText }
 */
const useTextRecognition = () => {
  const [recognizedText, setRecognizedText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Recognize text from an image URI using ML Kit
   * @param uri Image file URI (local path)
   * @returns The extracted text
   */
  const recognizeText = useCallback(async (uri: string): Promise<string> => {
    if (!uri) {
      setError('Invalid image URI');
      return '';
    }

    try {
      setLoading(true);
      setError(null);

      const result = await TextRecognition.recognize(uri);
      const extractedText = result.text || 'No text detected';

      setRecognizedText(extractedText);
      return extractedText;
    } catch (err: any) {
      console.error('Text recognition failed:', err);
      const message = err?.message || 'Failed to recognize text';
      setError(message);
      return '';
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    recognizedText,
    loading,
    error,
    recognizeText,
  };
};

export default useTextRecognition;
