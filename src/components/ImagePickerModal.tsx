import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface ImagePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (uri: string) => void;
}

const ImagePickerModal: React.FC<ImagePickerModalProps> = ({ visible, onClose, onSelect }) => {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [visible]);

  const handleCamera = async () => {
    try {
      const result: ImagePickerResponse = await launchCamera({
        mediaType: 'photo',
        includeBase64: false,
        quality: 0.8,
      });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        onSelect(result.assets[0].uri);
      }
    } catch (error) {
      console.warn('Camera Error:', error);
    } finally {
      onClose();
    }
  };

  const handleGallery = async () => {
    try {
      const result: ImagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
        quality: 0.8,
      });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        onSelect(result.assets[0].uri);
      }
    } catch (error) {
      console.warn('Gallery Error:', error);
    } finally {
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.animatedContainer, { opacity: fadeAnim }]}>
          <LinearGradient
            colors={['#3a0ca3', '#7209b7', '#4361ee', '#4cc9f0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalContainer}
          >
            <Text style={styles.title}>Select Image Source</Text>

            <TouchableOpacity style={styles.option} onPress={handleCamera}>
              <Icon name="camera-outline" size={28} color="#fff" />
              <Text style={styles.optionText}>Take a Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option} onPress={handleGallery}>
              <Icon name="image-outline" size={28} color="#fff" />
              <Text style={styles.optionText}>Choose from Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default ImagePickerModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animatedContainer: {
    width: '80%',
  },
  modalContainer: {
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 15,
    borderRadius: 14,
    marginVertical: 6,
    justifyContent: 'center',
  },
  optionText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500',
    marginLeft: 10,
  },
  cancelButton: {
    marginTop: 15,
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingVertical: 10,
    borderRadius: 12,
  },
  cancelText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
