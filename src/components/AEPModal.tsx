import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import { launchCamera, launchImageLibrary, Asset } from "react-native-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import { theme as AITheme } from "../helpers/theam";

interface AEPModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const AEPModal: React.FC<AEPModalProps> = ({ visible, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    aepNo: "",
    validFrom: new Date(),
    validTo: new Date(),
    airports: "",
    terminals: "",
    name: "",
    desig: "",
    org: "",
    imageUri: "",
  });
  console.log("form", form);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  // Animation states for buttons and modal
  const cameraScale = useSharedValue(1);
  const galleryScale = useSharedValue(1);
  const submitScale = useSharedValue(1);
  const cancelScale = useSharedValue(1);
  const modalOpacity = useSharedValue(0);
  const modalScale = useSharedValue(0.8);

  const animatedCameraStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cameraScale.value }],
  }));

  const animatedGalleryStyle = useAnimatedStyle(() => ({
    transform: [{ scale: galleryScale.value }],
  }));

  const animatedSubmitStyle = useAnimatedStyle(() => ({
    transform: [{ scale: submitScale.value }],
  }));

  const animatedCancelStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cancelScale.value }],
  }));

  const animatedModalStyle = useAnimatedStyle(() => ({
    opacity: modalOpacity.value,
    transform: [{ scale: modalScale.value }],
  }));

  // Animate modal on open/close
  useEffect(() => {
    if (visible) {
      modalOpacity.value = withTiming(1, { duration: 300 });
      modalScale.value = withSpring(1);
    } else {
      modalOpacity.value = withTiming(0, { duration: 200 });
      modalScale.value = withSpring(0.8);
    }
  }, [visible]);

  const handleButtonPressIn = (scale: Animated.SharedValue<number>) => {
    scale.value = withSpring(0.95);
  };

  const handleButtonPressOut = (scale: Animated.SharedValue<number>) => {
    scale.value = withSpring(1);
  };

  const pickImageFromCamera = async () => {
    const result = await launchCamera({
      mediaType: "photo",
      quality: 0.7,
      cameraType: "back",
    });

    if (result.assets && result.assets.length > 0) {
      const asset: Asset = result.assets[0];
      setForm({ ...form, imageUri: asset.uri || "" });
    }
  };

  const pickImageFromGallery = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.7,
    });

    if (result.assets && result.assets.length > 0) {
      const asset: Asset = result.assets[0];
      setForm({ ...form, imageUri: asset.uri || "" });
    }
  };

  const handleSubmit = () => {
    onSubmit(form);
    onClose();
  };
  console.log('form.validFrom.toDateString()', form.validFrom.toDateString());

  return (
    <Modal visible={visible} transparent animationType="none">
      <LinearGradient
        colors={[AITheme.colors.background + 'CC', AITheme.colors.surface + 'CC']}
        style={styles.overlay}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardAvoidingView}
        >
          <Animated.View style={[styles.modalContainer, animatedModalStyle]}>
            <LinearGradient
              colors={AITheme.colors.gradient}
              style={styles.modalInner}
            >
              <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
              >
                <Text style={styles.title}>AEP DETAILS</Text>

                <View style={styles.formContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="AEP No."
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.aepNo}
                    onChangeText={(text) => setForm({ ...form, aepNo: text })}
                  />

                  <TouchableOpacity onPress={() => setShowFromPicker(true)}>
                    <TextInput
                      style={styles.input}
                      editable={false}
                      placeholder="Valid From"
                      placeholderTextColor={AITheme.colors.textSecondary}
                      value={form.validFrom.toDateString()}
                    />
                  </TouchableOpacity>

                  {showFromPicker && (
                    // <DateTimePicker
                    //   value={form.validFrom}
                    //   mode="date"
                    //   display={Platform.OS === "ios" ? "inline" : "default"}
                    //   onChange={(_, date) => {
                    //     console.log("setForm",date);

                    //     setShowFromPicker(false);
                    //     if (date) setForm({ ...form, validFrom: date });
                    //   }}
                    // />
                    <DateTimePicker
                      value={form.validFrom || new Date()} // make sure value is not undefined
                      mode="date"
                      display={Platform.OS === "ios" ? "inline" : "default"}
                      onChange={(event, selectedDate) => {
                        setShowFromPicker(false); // hide picker

                        // Android returns 'undefined' if user cancels
                        if (event.type === "dismissed") return;

                        if (selectedDate) {
                          console.log("Selected date:", JSON.stringify(selectedDate));
                          setForm({ ...form, validFrom: selectedDate });
                        }
                      }}
                    />
                  )}

                  <TouchableOpacity onPress={() => setShowToPicker(true)}>
                    <TextInput
                      style={styles.input}
                      editable={false}
                      placeholder="Valid To"
                      placeholderTextColor={AITheme.colors.textSecondary}
                      value={form.validTo.toDateString()}
                    />
                  </TouchableOpacity>

                  {showToPicker && (
                    <DateTimePicker
                      value={form.validTo}
                      mode="date"
                      display={Platform.OS === "ios" ? "inline" : "default"}
                      onChange={(_, date) => {
                        setShowToPicker(false);
                        if (date) setForm({ ...form, validTo: date });
                      }}
                    />
                  )}

                  <TextInput
                    style={styles.input}
                    placeholder="Airports"
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.airports}
                    onChangeText={(text) => setForm({ ...form, airports: text })}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Terminals"
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.terminals}
                    onChangeText={(text) => setForm({ ...form, terminals: text })}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Name"
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.name}
                    onChangeText={(text) => setForm({ ...form, name: text })}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Designation"
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.desig}
                    onChangeText={(text) => setForm({ ...form, desig: text })}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Organization"
                    placeholderTextColor={AITheme.colors.textSecondary}
                    value={form.org}
                    onChangeText={(text) => setForm({ ...form, org: text })}
                  />

                  <View style={styles.imageSection}>
                    {form.imageUri ? (
                      <Image source={{ uri: form.imageUri }} style={styles.image} />
                    ) : (
                      <LinearGradient
                        colors={[AITheme.colors.primary, AITheme.colors.secondary]}
                        style={styles.imagePlaceholder}
                      >
                        <Ionicons
                          name="image-outline"
                          size={24}
                          color={AITheme.colors.textSecondary}
                        />
                        <Text style={styles.placeholderText}>No Image</Text>
                      </LinearGradient>
                    )}

                    <View style={styles.buttonRow}>
                      <Animated.View style={animatedCameraStyle}>
                        <TouchableOpacity
                          onPressIn={() => handleButtonPressIn(cameraScale)}
                          onPressOut={() => handleButtonPressOut(cameraScale)}
                          onPress={pickImageFromCamera}
                        >
                          <LinearGradient
                            colors={[AITheme.colors.primary, AITheme.colors.secondary]}
                            style={styles.smallBtn}
                          >
                            <Ionicons
                              name="camera-outline"
                              size={18}
                              color={AITheme.colors.textPrimary}
                              style={styles.buttonIcon}
                            />
                            <Text style={styles.smallBtnText}>Camera</Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </Animated.View>

                      <Animated.View style={animatedGalleryStyle}>
                        <TouchableOpacity
                          onPressIn={() => handleButtonPressIn(galleryScale)}
                          onPressOut={() => handleButtonPressOut(galleryScale)}
                          onPress={pickImageFromGallery}
                        >
                          <LinearGradient
                            colors={[AITheme.colors.primary, AITheme.colors.secondary]}
                            style={styles.smallBtn}
                          >
                            <Ionicons
                              name="images-outline"
                              size={18}
                              color={AITheme.colors.textPrimary}
                              style={styles.buttonIcon}
                            />
                            <Text style={styles.smallBtnText}>Gallery</Text>
                          </LinearGradient>
                        </TouchableOpacity>
                      </Animated.View>
                    </View>
                  </View>

                  <View style={styles.bottomRow}>
                    <Animated.View style={animatedCancelStyle}>
                      <TouchableOpacity
                        onPressIn={() => handleButtonPressIn(cancelScale)}
                        onPressOut={() => handleButtonPressOut(cancelScale)}
                        onPress={onClose}
                      >
                        <LinearGradient
                          colors={[AITheme.colors.textSecondary, AITheme.colors.surface]}
                          style={styles.cancelBtn}
                        >
                          <Ionicons
                            name="close-outline"
                            size={18}
                            color={AITheme.colors.textPrimary}
                            style={styles.buttonIcon}
                          />
                          <Text style={styles.cancelText}>Cancel</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </Animated.View>

                    <Animated.View style={animatedSubmitStyle}>
                      <TouchableOpacity
                        onPressIn={() => handleButtonPressIn(submitScale)}
                        onPressOut={() => handleButtonPressOut(submitScale)}
                        onPress={handleSubmit}
                      >
                        <LinearGradient
                          colors={[AITheme.colors.secondary, AITheme.colors.accent]}
                          style={styles.submitBtn}
                        >
                          <Ionicons
                            name="checkmark-outline"
                            size={18}
                            color={AITheme.colors.textPrimary}
                            style={styles.buttonIcon}
                          />
                          <Text style={styles.submitText}>Submit</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </Animated.View>
                  </View>
                </View>
              </ScrollView>
            </LinearGradient>
          </Animated.View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  keyboardAvoidingView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalContainer: {
    width: "90%",
    borderRadius: 16,
    maxHeight: Platform.OS === "ios" ? "80%" : "85%", // Slightly taller for Android
  },
  modalInner: {
    padding: 12,
    backgroundColor: AITheme.colors.surface,
    shadowColor: AITheme.shadow.soft.shadowColor,
    shadowOpacity: AITheme.shadow.soft.shadowOpacity,
    shadowRadius: AITheme.shadow.soft.shadowRadius,
    elevation: AITheme.shadow.soft.elevation,
    shadowOffset: AITheme.shadow.soft.shadowOffset,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: AITheme.colors.primary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20, // Extra padding for keyboard
  },
  formContainer: {
    flexDirection: 'column',
    gap: 6,
  },
  title: {
    fontSize: 20,
    fontFamily: AITheme.fonts.bold,
    color: AITheme.colors.textPrimary,
    marginBottom: 8,
    textAlign: "center",
    textShadowColor: AITheme.colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  input: {
    backgroundColor: AITheme.colors.surface,
    borderWidth: 1,
    borderColor: AITheme.colors.primary,
    borderRadius: 10,
    padding: 8,
    fontSize: 14,
    color: AITheme.colors.textPrimary,
    fontFamily: AITheme.fonts.regular,
    textTransform: "uppercase"
  },
  imageSection: {
    marginVertical: 8,
    alignItems: "center",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: AITheme.colors.primary,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 2,
    borderColor: AITheme.colors.primary,
  },
  placeholderText: {
    color: AITheme.colors.textSecondary,
    fontSize: 12,
    fontFamily: AITheme.fonts.medium,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  smallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: AITheme.colors.primary,
    shadowColor: AITheme.shadow.soft.shadowColor,
    shadowOpacity: AITheme.shadow.soft.shadowOpacity,
    shadowRadius: AITheme.shadow.soft.shadowRadius,
    elevation: AITheme.shadow.soft.elevation,
  },
  buttonIcon: {
    marginRight: 4,
  },
  smallBtnText: {
    fontSize: 12,
    color: AITheme.colors.textPrimary,
    fontFamily: AITheme.fonts.medium,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginRight: 6,
    borderWidth: 1,
    borderColor: AITheme.colors.textSecondary,
    shadowColor: AITheme.shadow.soft.shadowColor,
    shadowOpacity: AITheme.shadow.soft.shadowOpacity,
    shadowRadius: AITheme.shadow.soft.shadowRadius,
    elevation: AITheme.shadow.soft.elevation,
  },
  submitBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginLeft: 6,
    borderWidth: 1,
    borderColor: AITheme.colors.accent,
    shadowColor: AITheme.shadow.soft.shadowColor,
    shadowOpacity: AITheme.shadow.soft.shadowOpacity,
    shadowRadius: AITheme.shadow.soft.shadowRadius,
    elevation: AITheme.shadow.soft.elevation,
  },
  cancelText: {
    textAlign: "center",
    fontFamily: AITheme.fonts.medium,
    color: AITheme.colors.textPrimary,
    fontSize: 14,
  },
  submitText: {
    textAlign: "center",
    fontFamily: AITheme.fonts.medium,
    color: AITheme.colors.textPrimary,
    fontSize: 14,
  },
});

export default AEPModal;