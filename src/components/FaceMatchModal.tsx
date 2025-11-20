import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

interface FaceMatchModalProps {
  visible: boolean;
  onClose: () => void;
  uploadedImage: string | null;
  matchedUserImage: string | null;
  confidence: number;
}

const FaceMatchModal: React.FC<FaceMatchModalProps> = ({
  visible,
  onClose,
  uploadedImage,
  matchedUserImage,
  confidence,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#10B981', '#059669', '#047857']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientBorder}
          >
            <View style={styles.contentContainer}>
              {/* Success Icon */}
              <View style={styles.iconContainer}>
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  style={styles.iconGradient}
                >
                  <Icon name="check-circle" size={60} color="#fff" />
                </LinearGradient>
              </View>

              {/* Title */}
              <Text style={styles.title}>✅ Face Recognized!</Text>

              {/* Images Comparison */}
              <View style={styles.imagesComparisonContainer}>
                {/* Uploaded Image */}
                <View style={styles.imageColumn}>
                  <Text style={styles.imageLabel}>Uploaded Image</Text>
                  {uploadedImage ? (
                    <View style={styles.imageContainer}>
                      <Image
                        source={{ uri: uploadedImage }}
                        style={styles.userImage}
                        resizeMode="cover"
                      />
                      <LinearGradient
                        colors={['rgba(16, 185, 129, 0.6)', 'transparent']}
                        style={styles.imageGlow}
                      />
                    </View>
                  ) : (
                    <View style={styles.placeholderContainer}>
                      <Icon name="account-circle" size={80} color="#E5E7EB" />
                    </View>
                  )}
                </View>

                {/* Match Arrow */}
                <View style={styles.arrowContainer}>
                  <Icon name="arrow-right-bold" size={32} color="#10B981" />
                </View>

                {/* Matched User Image */}
                <View style={styles.imageColumn}>
                  <Text style={styles.imageLabel}>Matched With</Text>
                  {matchedUserImage ? (
                    <View style={styles.imageContainer}>
                      <Image
                        source={{ uri: matchedUserImage }}
                        style={styles.userImage}
                        resizeMode="cover"
                      />
                      <LinearGradient
                        colors={['rgba(16, 185, 129, 0.6)', 'transparent']}
                        style={styles.imageGlow}
                      />
                    </View>
                  ) : (
                    <View style={styles.placeholderContainer}>
                      <Icon name="account-circle" size={80} color="#E5E7EB" />
                    </View>
                  )}
                </View>
              </View>

              {/* Confidence Bar */}
              <View style={styles.confidenceContainer}>
                <View style={styles.confidenceHeader}>
                  <Text style={styles.label}>Confidence:</Text>
                  <Text style={styles.confidenceText}>
                    {confidence.toFixed(1)}%
                  </Text>
                </View>
                <View style={styles.progressBarBg}>
                  <LinearGradient
                    colors={['#10B981', '#34D399', '#6EE7B7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                      styles.progressBarFill,
                      { width: `${confidence}%` },
                    ]}
                  />
                </View>
              </View>

              {/* Close Button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#10B981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.closeButtonGradient}
                >
                  <Text style={styles.closeButtonText}>OK</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContainer: {
    width: width - 40,
    maxWidth: 400,
  },
  gradientBorder: {
    borderRadius: 24,
    padding: 3,
  },
  contentContainer: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 16,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  imagesComparisonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  imageColumn: {
    alignItems: 'center',
    flex: 1,
  },
  imageLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  arrowContainer: {
    marginHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    position: 'relative',
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  userImage: {
    width: '100%',
    height: '100%',
  },
  imageGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '30%',
  },
  placeholderContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  infoContainer: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 4,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  confidenceContainer: {
    width: '100%',
    marginBottom: 24,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  confidenceText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
  },
  progressBarBg: {
    width: '100%',
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
  },
  closeButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  closeButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default FaceMatchModal;

