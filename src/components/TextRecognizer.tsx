import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { launchCamera, launchImageLibrary, Asset } from 'react-native-image-picker';
import TextRecognition from '@react-native-ml-kit/text-recognition';


const TextRecognizer = ({ onTextExtracted }: { onTextExtracted?: (text: string) => void }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [recognizedText, setRecognizedText] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // 📸 Capture from camera
  const handleCapture = async () => {
    try {
      const result = await launchCamera({
        mediaType: 'photo',
        quality: 0.8,
      });

      if (result.assets && result.assets.length > 0) {
        const asset: Asset = result.assets[0];
        if (asset.uri) {
          setSelectedImage(asset.uri);
          await recognizeText(asset.uri);
        }
      }
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Unable to capture image.');
    }
  };

  // 🖼️ Pick from gallery
  const handleGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
      });

      if (result.assets && result.assets.length > 0) {
        const asset: Asset = result.assets[0];
        if (asset.uri) {
          setSelectedImage(asset.uri);
          await recognizeText(asset.uri);
        }
      }
    } catch (error) {
      console.error('Gallery error:', error);
      Alert.alert('Error', 'Unable to pick image.');
    }
  };

  // 🔍 Recognize text using ML Kit
  const recognizeText = async (uri: string) => {
    try {
      setLoading(true);
      const result = await TextRecognition.recognize(uri);
      const text = result.text || 'No text detected';
      setRecognizedText(text);
      if (onTextExtracted) onTextExtracted(text);
    } catch (error) {
      console.error('Text recognition error:', error);
      Alert.alert('Error', 'Text recognition failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Text Recognition</Text>

      <View style={styles.previewContainer}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No Image Selected</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={handleCapture}>
          <Text style={styles.buttonText}>📸 Capture</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleGallery}>
          <Text style={styles.buttonText}>🖼️ Gallery</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#0055FF" style={{ marginTop: 15 }} />}

      {recognizedText ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Extracted Text:</Text>
          <Text style={styles.resultText}>{recognizedText}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
};

export default TextRecognizer;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F9FAFB',
    flexGrow: 1,
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 16,
  },
  previewContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  imagePreview: {
    width: 220,
    height: 220,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  placeholder: {
    width: 220,
    height: 220,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#aaa',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 12,
  },
  button: {
    backgroundColor: '#0055FF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  resultTitle: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  resultText: {
    color: '#444',
    fontSize: 14,
    lineHeight: 20,
  },
});
