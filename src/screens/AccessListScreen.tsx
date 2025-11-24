
// import React, { useEffect, useState } from 'react';
// import { Alert, Modal, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useRealm, useQuery } from '@realm/react';
// import AccessList from '../components/AccessList';
// import useFaceRecognition from '../hooks/useFaceRecognition';
// import ImagePickerModal from '../components/ImagePickerModal';
// import useTextRecognition from '../hooks/useTextRecognition';
// import { theme as AITheme } from '../helpers/theam';
// import Header from '../components/Header';
// import { validateAEPText } from '../helpers/methods';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// interface AEP {
//   _id: string;
//   aepNo: string;
//   validFrom: Date;
//   validTo: Date;
//   airports: string;
//   terminals: string;
//   name: string;
//   desig: string;
//   org: string;
//   imageUri: string;
//   faceId: string;
// }

// const AccessListScreen: React.FC = () => {
//   const realm = useRealm();
//   const aeps = useQuery<AEP>('AEP');
//   const navigation: any = useNavigation()
//   const { fetchStoredFaces, detectAndMatchFaces, isLoading, error } = useFaceRecognition();
//   const { recognizeText } = useTextRecognition();

//   const [selectedItem, setSelectedItem] = useState<AEP | null>(null);
//   const [isPickerVisible, setPickerVisible] = useState(false);
//   const [flag, setFlag] = useState('');
//   const [matchedFaces, setMatchedFaces] = useState<{ [id: string]: boolean }>({});
//   const [matchedDetails, setMatchedDetails] = useState<{ [id: string]: boolean }>({});
//   const [modalVisible, setModalVisible] = useState(false);
//   const [matchResults, setMatchResults] = useState<Record<string, boolean>>({});

//   useEffect(() => {
//     (async () => {
//       await fetchStoredFaces();
//     })();
//   }, []);

//   const handleCameraPress = (item: AEP, type: 'faceCheck' | 'detailsCheck') => {
//     setSelectedItem(item);
//     setFlag(type);
//     setPickerVisible(true);
//   };

//   const handleFaceMatch = async (imageUri: string) => {
//     if (!selectedItem) return;
//     try {
//       const matchResults = await detectAndMatchFaces(imageUri, selectedItem.faceId, 0.7);
//       if (matchResults.length === 0) {
//         Alert.alert('No Face Detected', 'No faces found in image.');
//         return;
//       }
//       const match = matchResults[0];
//       const success = match.isMatch;
//       setMatchedFaces((prev) => ({ ...prev, [selectedItem._id]: success }));
//       if (!success) {
//         Alert.alert(
//           'Face Match Result',
//           success
//             ? `✅ Face matched successfully! (Score: ${match.matchScore.toFixed(2)})`
//             : `❌ Face did not match.`
//         );
//       }

//     } catch (err: any) {
//       Alert.alert('Error', err.message);
//     }
//   };

//   const handleDetailsMatch = async (imageUri: string) => {
//     if (!selectedItem) return;
//     const text = await recognizeText(imageUri);
//     const res = validateAEPText(JSON.stringify(text), selectedItem);
//     console.log("Details Match Result:", res);

//     if (res.allMatched) {
//       setMatchedDetails((prev) => ({ ...prev, [selectedItem._id]: true }));
//       Alert.alert('✅ All Details Matched', 'All AEP fields match perfectly.');
//     } else {
//       setMatchResults(res);
//       setMatchedDetails((prev) => ({ ...prev, [selectedItem._id]: false }));
//       setModalVisible(true);
//     }
//   };

//   const handleImagePicked = async (imageUri: string) => {
//     setPickerVisible(false);
//     if (flag === 'faceCheck') handleFaceMatch(imageUri);
//     else handleDetailsMatch(imageUri);
//   };

//   const aepData = aeps.map((item) => ({
//     ...item,
//     _id: item._id.toString(),
//   }));

//   return (
//     <SafeAreaView style={styles.container} edges={['left', 'right']}>
//       <Header
//         title="Access List"
//         leftIcon="arrow-back"
//         onLeftPress={() => console.log('Back pressed')}
//         rightIcon="settings-outline"
//         onRightPress={() => console.log('Settings pressed')}
//       />
//       {isLoading && <Text style={styles.loadingText}>Loading...</Text>}
//       {error && <Text style={styles.errorText}>Error: {error}</Text>}
//       {aepData.length == 0 &&
//         <View style={[styles.container, {
//           justifyContent: 'center',
//           alignItems: 'center',
//           padding: 20,
//         }]}>
//           <Text style={styles.title}>No Data Found</Text>
//           <TouchableOpacity onPress={() => { navigation.navigate("Add Face") }} activeOpacity={0.8}>
//             <LinearGradient
//               colors={[AITheme.colors.primary, AITheme.colors.secondary]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 1 }}
//               style={styles.button}
//             >
//               <Text style={styles.buttonText}>Add Face</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>}
//       <AccessList
//         data={aepData}
//         matchedFaces={matchedFaces}
//         matchedDetails={matchedDetails}
//         onCameraPress={(item) => handleCameraPress(item, 'faceCheck')}
//         onMatchDetails={(item) => handleCameraPress(item, 'detailsCheck')}
//       />

//       <ImagePickerModal
//         visible={isPickerVisible}
//         onClose={() => setPickerVisible(false)}
//         onSelect={handleImagePicked}
//       />

//       {/* Results Modal */}
//       <Modal visible={modalVisible} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <LinearGradient
//             colors={[AITheme.colors.primary, AITheme.colors.secondary, AITheme.colors.accent]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={styles.modalCardOuter}
//           >
//             <View style={styles.modalCardInner}>
//               <Text style={styles.modalTitle}>✨ Field Match Results</Text>

//               {Object.entries(matchResults).map(([key, value]) => {
//                 if (key === 'allMatched') return null;
//                 return (
//                   <View key={key} style={styles.resultRow}>
//                     <Text style={styles.fieldName}>{key}</Text>
//                     <Icon
//                       name={value ? 'check-circle' : 'close-circle'}
//                       size={24}
//                       color={value ? AITheme.colors.success : AITheme.colors.error}
//                       style={styles.iconGlow}
//                     />
//                   </View>
//                 );
//               })}

//               <TouchableOpacity
//                 style={styles.closeBtn}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <LinearGradient
//                   colors={[AITheme.colors.primary, AITheme.colors.accent]}
//                   start={{ x: 0, y: 0 }}
//                   end={{ x: 1, y: 1 }}
//                   style={styles.closeBtnGradient}
//                 >
//                   <Text style={styles.closeBtnText}>Close</Text>
//                 </LinearGradient>
//               </TouchableOpacity>
//             </View>
//           </LinearGradient>
//         </View>
//       </Modal>

//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: AITheme.colors.background },
//   loadingText: {
//     color: AITheme.colors.textPrimary,
//     textAlign: 'center',
//     marginTop: 16,
//     fontFamily: AITheme.fonts.regular,
//   },
//   errorText: {
//     color: AITheme.colors.error,
//     textAlign: 'center',
//     marginTop: 16,
//     fontFamily: AITheme.fonts.regular,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: '#000000cc',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//   },
//   modalCardOuter: {
//     width: '90%',
//     borderRadius: 20,
//     padding: 2, // thin gradient border
//     shadowColor: AITheme.colors.primary,
//     shadowOpacity: 0.5,
//     shadowRadius: 20,
//     elevation: 12,
//   },
//   modalCardInner: {
//     backgroundColor: AITheme.colors.surface,
//     borderRadius: 18,
//     padding: 20,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontFamily: AITheme.fonts.bold,
//     color: AITheme.colors.textPrimary,
//     textAlign: 'center',
//     marginBottom: 14,
//     textShadowColor: AITheme.colors.accent,
//     textShadowOffset: { width: 0, height: 0 },
//     textShadowRadius: 10,
//   },
//   resultRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 8,
//     borderBottomWidth: 0.5,
//     borderColor: AITheme.colors.border,
//   },
//   fieldName: {
//     fontSize: 16,
//     fontFamily: AITheme.fonts.medium,
//     color: AITheme.colors.textSecondary,
//     textTransform: 'capitalize',
//   },
//   iconGlow: {
//     textShadowColor: '#00e0ff',
//     textShadowOffset: { width: 0, height: 0 },
//     textShadowRadius: 8,
//   },
//   closeBtn: {
//     marginTop: 20,
//     borderRadius: 12,
//     overflow: 'hidden',
//   },
//   closeBtnGradient: {
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   closeBtnText: {
//     textAlign: 'center',
//     color: AITheme.colors.textPrimary,
//     fontFamily: AITheme.fonts.medium,
//     fontSize: 16,
//     textShadowColor: AITheme.colors.accent,
//     textShadowOffset: { width: 0, height: 0 },
//     textShadowRadius: 8,
//   },
//   title: {
//     color: AITheme.colors.textPrimary,
//     fontSize: 20,
//     marginBottom: 20,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   button: {
//     paddingVertical: 15,
//     paddingHorizontal: 40,
//     borderRadius: 30,
//     ...AITheme.shadow.soft,
//   },
//   buttonText: {
//     color: AITheme.colors.textPrimary,
//     fontSize: 16,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     letterSpacing: 1,
//   },
// });

// export default AccessListScreen;






// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   Button,
//   Image,
//   Alert,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// import { FaceRecognitionBridge } from '../components/FaceRecognitionBridge';
// import uuid from 'react-native-uuid';

// export default function App() {
//   const [imageUri, setImageUri] = useState<string | null>(null);
//   const [mode, setMode] = useState<'add' | 'match' | null>(null);

//   // 🔹 Common picker for camera/gallery
//   const pickImage = async (isCamera: boolean) => {
//     try {
//       const result = isCamera
//         ? await launchCamera({ mediaType: 'photo', quality: 1 })
//         : await launchImageLibrary({ mediaType: 'photo', quality: 1 });

//       if (result.assets && result.assets.length > 0) {
//         const uri = result.assets[0].uri!;
//         setImageUri(uri);

//         if (mode === 'add') await handleAddFace(uri);
//         else if (mode === 'match') await handleMatchFace(uri);
//       }
//     } catch (e: any) {
//       Alert.alert('Error', e.message || 'Failed to select image');
//     }
//   };

//   // 🔹 Add a face to the model
//   const handleAddFace = async (uri: string) => {
//     try {
//       const faceId = uuid.v4().toString();
//       const response = await FaceRecognitionBridge.addFace(uri, `Person_${faceId.slice(0, 4)}`, faceId);
//       Alert.alert('✅ Face Added', response);
//     } catch (e: any) {
//       Alert.alert('Error', e.message || 'Failed to add face');
//     }
//   };

//   // 🔹 Match a face
//   const handleMatchFace = async (uri: string) => {
//     try {
//       const result = await FaceRecognitionBridge.checkFaceExist(uri, 0.8);
//       if (result.exists) {
//         Alert.alert(
//           '🎯 Match Found!',
//           `Matched: ${result.matchedName} (${(result.confidence * 100).toFixed(1)}%)`
//         );
//       } else {
//         Alert.alert('❌ No Match', 'No face match found in model');
//       }
//     } catch (e: any) {
//       Alert.alert('Error', e.message || 'Failed to match face');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>📸 Face Recognition Demo</Text>

//       {imageUri && (
//         <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
//       )}

//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Add Face</Text>
//         <View style={styles.buttonRow}>
//           <Button title="From Camera" onPress={() => { setMode('add'); pickImage(true); }} />
//           <View style={{ width: 12 }} />
//           <Button title="From Gallery" onPress={() => { setMode('add'); pickImage(false); }} />
//         </View>
//       </View>

//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Match Face</Text>
//         <View style={styles.buttonRow}>
//           <Button title="From Camera" onPress={() => { setMode('match'); pickImage(true); }} />
//           <View style={{ width: 12 }} />
//           <Button title="From Gallery" onPress={() => { setMode('match'); pickImage(false); }} />
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingVertical: 40,
//     paddingHorizontal: 20,
//     alignItems: 'center',
//     backgroundColor: '#F8F9FB',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     marginBottom: 20,
//   },
//   preview: {
//     width: 240,
//     height: 240,
//     borderRadius: 10,
//     marginVertical: 20,
//   },
//   section: {
//     marginTop: 20,
//     alignItems: 'center',
//     width: '100%',
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 10,
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
// });









// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   Alert,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Modal,
//   Pressable,
//   ActivityIndicator,
// } from 'react-native';
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// import { FaceRecognitionBridge } from '../components/FaceRecognitionBridge';
// import uuid from 'react-native-uuid';
// import { Camera, Image as ImageIcon, UserPlus, Search } from 'lucide-react-native';

// type ActionType = 'add' | 'match' | null;

// export default function App() {
//   // Only store the image that will be matched
//   const [matchImageUri, setMatchImageUri] = useState<string | null>(null);
//   const [action, setAction] = useState<ActionType>(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [loadingMsg, setLoadingMsg] = useState('Processing…');

//   // -------------------------------------------------
//   // 1. Open picker modal
//   // -------------------------------------------------
//   const openImagePicker = (type: ActionType) => {
//     setAction(type);
//     setModalVisible(true);
//   };

//   // -------------------------------------------------
//   // 2. Pick image(s)
//   // -------------------------------------------------
//   const selectImage = async (isCamera: boolean) => {
//     setModalVisible(false);

//     try {
//       const options: any = {
//         mediaType: 'photo' as const,
//         quality: 0.8,
//         // Multi-select only for gallery + add mode
//         selectionLimit: isCamera || action !== 'add' ? 1 : 0,
//       };

//       const result = isCamera
//         ? await launchCamera(options)
//         : await launchImageLibrary(options);

//       const assets = result.assets ?? [];
//       if (assets.length === 0) return;

//       const uris = assets.map(a => a.uri!).filter(Boolean);

//       // -------------------------------------------------
//       // ADD MODE: no preview, just bulk-add
//       // -------------------------------------------------
//       if (action === 'add') {
//         await bulkAddFaces(uris);
//         return;
//       }

//       // -------------------------------------------------
//       // MATCH MODE: show preview of first image only
//       // -------------------------------------------------
//       const firstUri = uris[0];
//       setMatchImageUri(firstUri);
//       await handleMatchFace(firstUri);
//     } catch (e: any) {
//       Alert.alert('Error', e.message || 'Failed to pick image(s)');
//     }
//   };

//   // -------------------------------------------------
//   // 3. Bulk add (no preview)
//   // -------------------------------------------------
//   const bulkAddFaces = async (uris: string[]) => {
//     if (uris.length === 0) return;

//     setLoading(true);
//     setLoadingMsg(`Adding ${uris.length} face${uris.length > 1 ? 's' : ''}…`);

//     const results = { success: 0, failed: 0, errors: [] as string[] };

//     for (let i = 0; i < uris.length; i++) {
//       const uri = uris[i];
//       setLoadingMsg(`Adding face ${i + 1}/${uris.length}…`);

//       try {
//         const faceId = uuid.v4().toString();
//         const name = `Person_${faceId.slice(0, 6)}`;
//         await FaceRecognitionBridge.addFace(uri, name, faceId);
//         results.success++;
//       } catch (err: any) {
//         results.failed++;
//         results.errors.push(err.message || 'Unknown error');
//       }
//     }

//     setLoading(false);

//     // Summary alert
//     const lines = [
//       `${results.success} face${results.success !== 1 ? 's' : ''} added`,
//     ];
//     if (results.failed) lines.push(`${results.failed} failed`);
//     Alert.alert('Bulk Add Complete', lines.join('\n'), [{ text: 'OK' }]);
//   };

//   // -------------------------------------------------
//   // 4. Match single face
//   // -------------------------------------------------
//   const handleMatchFace = async (uri: string) => {
//     try {
//       const result = await FaceRecognitionBridge.checkFaceExist(uri, 0.75);
//       if (result.exists) {
//         Alert.alert('Face recognized successfully.');
//       } else {
//         Alert.alert('No Match', 'No similar face found.');
//       }
//     } catch (e: any) {
//       Alert.alert('Error', e.message || 'Failed to match face');
//     }
//   };

//   // -------------------------------------------------
//   // 5. Clear match preview
//   // -------------------------------------------------
//   const clearMatchImage = () => setMatchImageUri(null);

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Face Recognition</Text>
//       <Text style={styles.subtitle}>Add or identify faces securely</Text>

//       {/* ---------- MATCH IMAGE PREVIEW (ONLY) ---------- */}
//       {matchImageUri ? (
//         <View style={styles.previewContainer}>
//           <Image source={{ uri: matchImageUri }} style={styles.preview} resizeMode="cover" />
//           <TouchableOpacity style={styles.clearButton} onPress={clearMatchImage}>
//             {/* <X size={20} color="#fff" /> */}
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <View style={styles.placeholder}>
//           <Search size={48} color="#ccc" />
//           <Text style={styles.placeholderText}>No image selected</Text>
//         </View>
//       )}

//       {/* ---------- ACTION BUTTONS ---------- */}
//       <View style={styles.actions}>
//         <ActionButton
//           icon={<UserPlus size={24} color="#4F46E5" />}
//           title="Add New Face(s)"
//           subtitle="Enroll one or many persons"
//           onPress={() => openImagePicker('add')}
//           color="#4F46E5"
//         />
//         <View style={styles.buttonSpacer} />
//         <ActionButton
//           icon={<Search size={24} color="#10B981" />}
//           title="Match Face"
//           subtitle="Find existing person"
//           onPress={() => openImagePicker('match')}
//           color="#10B981"
//         />
//       </View>

//       {/* ---------- SOURCE MODAL ---------- */}
//       <Modal
//         transparent
//         visible={modalVisible}
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>
//               {action === 'add' ? 'Add Face(s) From' : 'Match Face From'}
//             </Text>

//             <TouchableOpacity style={styles.modalOption} onPress={() => selectImage(true)}>
//               <Camera size={28} color="#4F46E5" />
//               <Text style={styles.modalOptionText}>Take Photo</Text>
//             </TouchableOpacity>

//             <View style={styles.divider} />

//             <TouchableOpacity style={styles.modalOption} onPress={() => selectImage(false)}>
//               <ImageIcon size={28} color="#10B981" />
//               <Text style={styles.modalOptionText}>
//                 {action === 'add' ? 'Choose Multiple from Gallery' : 'Choose from Gallery'}
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
//               <Text style={styles.cancelText}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </Pressable>
//       </Modal>

//       {/* ---------- FULL-SCREEN LOADER ---------- */}
//       <Modal transparent visible={loading} animationType="fade">
//         <View style={styles.loaderOverlay}>
//           <View style={styles.loaderBox}>
//             <ActivityIndicator size="large" color="#4F46E5" />
//             <Text style={styles.loaderText}>{loadingMsg}</Text>
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   );
// }

// /* -------------------------------------------------
//    Reusable Action Button
//    ------------------------------------------------- */
// const ActionButton = ({ icon, title, subtitle, onPress, color }: any) => (
//   <TouchableOpacity style={[styles.actionButton, { borderColor: color }]} onPress={onPress}>
//     <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
//       {icon}
//     </View>
//     <View style={styles.actionText}>
//       <Text style={styles.actionTitle}>{title}</Text>
//       <Text style={styles.actionSubtitle}>{subtitle}</Text>
//     </View>
//   </TouchableOpacity>
// );

// /* -------------------------------------------------
//    Styles
//    ------------------------------------------------- */
// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     paddingVertical: 40,
//     paddingHorizontal: 24,
//     backgroundColor: '#F9FAFB',
//     alignItems: 'center',
//   },
//   title: { fontSize: 28, fontWeight: '800', color: '#1F2937', marginBottom: 6 },
//   subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 32 },

//   /* ---- PREVIEW (MATCH ONLY) ---- */
//   previewContainer: {
//     position: 'relative',
//     marginVertical: 24,
//   },
//   preview: {
//     width: 260,
//     height: 260,
//     borderRadius: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   clearButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     padding: 8,
//     borderRadius: 20,
//   },

//   placeholder: {
//     width: 260,
//     height: 260,
//     borderRadius: 16,
//     backgroundColor: '#F3F4F6',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: '#E5E7EB',
//     borderStyle: 'dashed',
//     marginVertical: 24,
//   },
//   placeholderText: { marginTop: 12, color: '#9CA3AF', fontSize: 16 },

//   actions: { width: '100%', gap: 16 },
//   buttonSpacer: { height: 16 },

//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     padding: 20,
//     borderRadius: 16,
//     borderWidth: 1.5,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   iconCircle: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 16,
//   },
//   actionText: { flex: 1 },
//   actionTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937' },
//   actionSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 2 },

//   /* ---- MODAL ---- */
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 24,
//     width: '85%',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.25,
//     shadowRadius: 20,
//     elevation: 10,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#1F2937',
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   modalOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 16,
//   },
//   modalOptionText: {
//     fontSize: 18,
//     color: '#1F2937',
//     marginLeft: 16,
//     fontWeight: '500',
//   },
//   divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 8 },
//   cancelButton: { marginTop: 16, paddingVertical: 12 },
//   cancelText: { textAlign: 'center', color: '#EF4444', fontSize: 16, fontWeight: '600' },

//   /* ---- LOADER ---- */
//   loaderOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loaderBox: {
//     backgroundColor: '#fff',
//     padding: 32,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   loaderText: {
//     marginTop: 16,
//     fontSize: 16,
//     color: '#4F46E5',
//     fontWeight: '600',
//   },
// });







import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Pressable,
  ActivityIndicator,
  FlatList,
  NativeModules,
  NativeEventEmitter,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { FaceRecognitionBridge } from '../components/FaceRecognitionBridge';
import uuid from 'react-native-uuid';
import Realm from 'realm';
import { Camera, Image as ImageIcon, UserPlus, Search, Image as ImageListIcon, FolderOpen } from 'lucide-react-native';
import { SavedImage } from '../db/realmConfig';
import FaceMatchModal from '../components/FaceMatchModal';

const { FaceRecognition } = NativeModules; 

// Android 13+ permission (may not be in older RN types)
const READ_MEDIA_IMAGES = 'android.permission.READ_MEDIA_IMAGES';

type ActionType = 'add' | 'match' | null;

export default function App() {
  // Existing state
  const [matchImageUri, setMatchImageUri] = useState<string | null>(null);
  const [action, setAction] = useState<ActionType>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('Processing…');

  // New state for Realm and saved images
  const [realm, setRealm] = useState<Realm | null>(null);
  const [savedImages, setSavedImages] = useState<SavedImage[]>([]);
  const [imageModalVisible, setImageModalVisible] = useState(false);

  // State for Face Match Modal
  const [faceMatchModalVisible, setFaceMatchModalVisible] = useState(false);
  const [uploadedImageUri, setUploadedImageUri] = useState<string | null>(null);
  const [matchedUserImage, setMatchedUserImage] = useState<string | null>(null);
  const [matchedConfidence, setMatchedConfidence] = useState(0);

  // State for Batch Upload Progress
  const [batchUploading, setBatchUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadMessage, setUploadMessage] = useState('');

  // Initialize Realm
  useEffect(() => {
    const initRealm = async () => {
      try {
        const newRealm = await Realm.open({
          schema: [SavedImage],
          path: 'savedImages.realm',
        });
        setRealm(newRealm);
        
        // Load existing images
        const images = newRealm.objects<SavedImage>('SavedImage').sorted('createdAt', true);
        setSavedImages(Array.from(images));
        
        // Listen for changes
        images.addListener((images, changes) => {
          setSavedImages(Array.from(images));
        });
        
        return () => {
          images.removeAllListeners();
          newRealm.close();
        };
      } catch (error) {
        console.error('Failed to open Realm:', error);
        Alert.alert('Error', 'Failed to initialize local database');
      }
    };

    initRealm();
  }, []);

  // Listen for batch upload progress
  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(FaceRecognition);
    const subscription = eventEmitter.addListener('onFaceUploadProgress', (event) => {
      setUploadProgress(event.progress);
      setUploadMessage(event.message);
      console.log(`Progress: ${event.progress}% - ${event.message}`);
    });
    return () => subscription.remove();
  }, []);

  // -------------------------------------------------
  // FOLDER SCAN (10k+ Images) - NEW EASY METHOD!
  // -------------------------------------------------
  
  // Request storage permission (for Android - handles both old and new versions)
  const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;

    try {
      // Check Android version
      const androidVersion = Platform.Version;
      console.log(`📱 Android Version: ${androidVersion}`);

      let permissionToRequest: string;
      let permissionName: string;

      if (androidVersion >= 33) {
        // Android 13+ (API 33+) - Use READ_MEDIA_IMAGES
        permissionToRequest = READ_MEDIA_IMAGES;
        permissionName = 'READ_MEDIA_IMAGES';
      } else {
        // Android 12 and below - Use READ_EXTERNAL_STORAGE
        permissionToRequest = PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
        permissionName = 'READ_EXTERNAL_STORAGE';
      }

      console.log(`🔐 Requesting permission: ${permissionName}`);

      // First check if we already have permission
      const checkResult = await PermissionsAndroid.check(permissionToRequest);
      if (checkResult) {
        console.log(`✅ Permission ${permissionName} already granted`);
        return true;
      }

      // Request permission
      const granted = await PermissionsAndroid.request(
        permissionToRequest,
        {
          title: '📁 Storage Permission Required',
          message: 'App needs access to read images from your device storage to upload faces.\n\nYour privacy is important - images are processed locally only.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'Allow',
        }
      );
      
      console.log(`🔐 Permission result: ${granted}`);

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log(`✅ Storage permission ${permissionName} granted`);
        Alert.alert(
          '✅ Permission Granted',
          'You can now scan folders for images!',
          [{ text: 'OK' }]
        );
        return true;
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        console.log('❌ Permission permanently denied');
        Alert.alert(
          '⚠️ Permission Denied',
          'Storage permission is permanently denied. Please enable it manually:\n\n' +
          '1. Go to Settings\n' +
          '2. Apps → Face Recognition\n' +
          '3. Permissions\n' +
          '4. Enable "Files and media" or "Photos and videos"',
          [{ text: 'OK' }]
        );
        return false;
      } else {
        console.log('❌ Storage permission denied');
        Alert.alert(
          '❌ Permission Required',
          'Storage permission is required to scan folders and upload images.',
          [{ text: 'OK' }]
        );
        return false;
      }
    } catch (err) {
      console.error('❌ Permission error:', err);
      Alert.alert(
        'Permission Error',
        `Failed to request permission: ${err}`
      );
      return false;
    }
  };

  const handleFolderScan = async () => {
    Alert.alert(
      'Folder Scan - Easy 100k+ Upload!',
      'Supported paths:\n' +
      '• /Download/FaceRecognitionImages\n' +
      '• /Downloads/FaceRecognitionImages\n' +
      '• /DCIM/FaceRecognitionImages',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Scan', onPress: startFolderScan },
      ]
    );
  };

  const startFolderScan = async () => {
    if (!realm) return;

    try {
      // Request permission first
      const hasPermission = await requestStoragePermission();
      if (!hasPermission) {
        return;
      }

      setBatchUploading(true);
      setUploadProgress(0);
      setUploadMessage('Requesting permission...');

      // Try multiple possible paths
      const possiblePaths = [
        '/storage/emulated/0/Download/FaceRecognitionImages',
        '/storage/emulated/0/Downloads/FaceRecognitionImages',
        '/storage/emulated/0/DCIM/FaceRecognitionImages',
      ];

      const personName = 'Batch User';
      const personId = 'batch_' + Date.now();
      let result = null;
      let successPath = '';

      setUploadMessage('Scanning folders...');

      // Try each path until one works
      for (const folderPath of possiblePaths) {
        try {
          console.log(`📁 Trying path: ${folderPath}`);
          setUploadMessage(`Checking: ${folderPath.split('/').pop()}...`);
          
          result = await FaceRecognition.scanAndUploadFolder(
            folderPath,
            personName,
            personId
          );
          
          successPath = folderPath;
          console.log(`✅ Found images at: ${folderPath}`);
          break; // Success! Exit loop
        } catch (error: any) {
          console.log(`❌ Path failed: ${folderPath}`, error.message);
          continue; // Try next path
        }
      }

      if (!result) {
        // None of the paths worked
        Alert.alert(
          '❌ Folder Not Found',
          '📁 Folder "FaceRecognitionImages" नहीं मिला!\n\n' +
          'Please create folder in one of these locations:\n\n' +
          '✅ Download/FaceRecognitionImages\n' +
          '✅ Downloads/FaceRecognitionImages\n' +
          '✅ DCIM/FaceRecognitionImages\n\n' +
          'और उसमें images डालो।'
        );
        return;
      }

      console.log('✅ Folder scan complete:', result);

      // Save successful images to Realm database
      if (result.successfulUris && result.successfulUris.length > 0) {
        try {
          realm.write(() => {
            result.successfulUris.forEach((uri: string, index: number) => {
              const imageId = `${personId}_img_${index + 1}`;
              realm.create('SavedImage', {
                _id: imageId,
                uri: uri,
                name: personName,
                createdAt: new Date(),
              });
            });
          });
          console.log(`✅ Saved ${result.successfulUris.length} images to Realm database`);
        } catch (error) {
          console.error('❌ Failed to save images to Realm:', error);
        }
      }

      Alert.alert(
        '✅ Upload Complete!',
        `📂 Path: ${successPath.split('/').slice(-2).join('/')}\n\n` +
        `Total: ${result.total}\n` +
        `Success: ${result.success} ✅\n` +
        `Skipped: ${result.skipped} ⏭️\n` +
        `Failed: ${result.failed} ❌\n\n` +
        `💾 Saved ${result.success} images to gallery!`,
        [{ text: 'OK' }]
      );

    } catch (error: any) {
      console.error('❌ Folder scan error:', error);
      Alert.alert(
        'Upload Failed',
        error.message || 'Failed to scan folder'
      );
    } finally {
      setBatchUploading(false);
      setUploadProgress(0);
      setUploadMessage('');
    }
  };

  // -------------------------------------------------
  // BATCH UPLOAD (Manual Selection - Legacy)
  // -------------------------------------------------
  const handleBatchUpload = async () => {
    // Show instructions modal first
    Alert.alert(
      '📁 Batch Upload - How to Select Multiple',
      '✅ Easy Way (Recommended):\n\n' +
      '1. Manual select karke test karo\n' +
      '2. Long press → tap tap to select\n' +
      '3. Start with 50-100 images\n' +
      '4. Then upload more batches\n\n' +
      '⚠️ Note: "Select All" device pe depend karta hai\n' +
      'Kuch phones me Files option milta hai picker me',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Select Images', onPress: openGalleryForBatch },
      ]
    );
  };

  const openGalleryForBatch = async () => {
    try {
      // Open with includeExtra to trigger file manager instead of gallery
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 0, // Unlimited selection
        quality: 0.8,
        presentationStyle: 'fullScreen',
        includeExtra: true, // This helps open file manager on some devices
      });

      if (result.didCancel) {
        Alert.alert('Cancelled', 'No images selected');
        return;
      }

      if (result.errorCode) {
        Alert.alert('Error', result.errorMessage || 'Failed to pick images');
        return;
      }

      const assets = result.assets;
      if (!assets || assets.length === 0) {
        Alert.alert('No Images', 'No images selected. Try again.');
        return;
      }

      Alert.alert(
        'Confirm Upload',
        `Selected ${assets.length} images\n\n` +
        `This will upload all ${assets.length} images.\n\n` +
        `Continue?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Upload',
            onPress: () => startBatchUpload(assets.map(a => a.uri!)),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to pick images');
    }
  };

  const startBatchUpload = async (imageUris: string[]) => {
    if (!realm) return;

    try {
      setBatchUploading(true);
      setUploadProgress(0);
      setUploadMessage('Starting upload...');

      const personName = 'Default User';
      const personId = 'person_' + Date.now();

      console.log(`🚀 Starting batch upload: ${imageUris.length} images`);

      const result = await FaceRecognition.addMultipleFaces(
        imageUris,
        personName,
        personId
      );

      console.log('✅ Upload complete:', result);

      // Save successful images to Realm
      realm.write(() => {
        imageUris.forEach((uri, index) => {
          const imageId = `${personId}_img_${index + 1}`;
          realm.create('SavedImage', {
            _id: imageId,
            uri: uri,
            name: personName,
            createdAt: new Date(),
          });
        });
      });

      Alert.alert(
        '✅ Upload Complete',
        `Total: ${result.total}\n` +
        `Success: ${result.success}\n` +
        `Skipped: ${result.skipped}\n` +
        `Failed: ${result.failed}`,
        [{ text: 'OK' }]
      );

    } catch (error: any) {
      console.error('❌ Batch upload error:', error);
      Alert.alert('Upload Failed', error.message || 'Failed to upload images');
    } finally {
      setBatchUploading(false);
      setUploadProgress(0);
      setUploadMessage('');
    }
  };

  // -------------------------------------------------
  // 1. Open picker modal
  // -------------------------------------------------
  const openImagePicker = (type: ActionType) => {
    setAction(type);
    setModalVisible(true);
  };

  // -------------------------------------------------
  // 2. Pick image(s)
  // -------------------------------------------------
  const selectImage = async (isCamera: boolean) => {
    setModalVisible(false);

    try {
      const options: any = {
        mediaType: 'photo' as const,
        quality: 0.8,
        // Multi-select only for gallery + add mode
        selectionLimit: isCamera || action !== 'add' ? 1 : 0,
      };

      const result = isCamera
        ? await launchCamera(options)
        : await launchImageLibrary(options);

      const assets = result.assets ?? [];
      if (assets.length === 0) return;

      const uris = assets.map(a => a.uri!).filter(Boolean);

      // -------------------------------------------------
      // ADD MODE: no preview, just bulk-add
      // -------------------------------------------------
      if (action === 'add') {
        await bulkAddFaces(uris);
        return;
      }

      // -------------------------------------------------
      // MATCH MODE: show preview of first image only
      // -------------------------------------------------
      const firstUri = uris[0];
      setMatchImageUri(firstUri);
      await handleMatchFace(firstUri);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to pick image(s)');
    }
  };

  // -------------------------------------------------
  // 3. Bulk add (no preview) - UPDATED TO SAVE TO REALM
  // -------------------------------------------------
  const bulkAddFaces = async (uris: string[]) => {
    if (uris.length === 0 || !realm) return;

    setLoading(true);
    setLoadingMsg(`Adding ${uris.length} face${uris.length > 1 ? 's' : ''}…`);

    const results = { success: 0, failed: 0, errors: [] as string[] };

    realm.write(() => {
      for (let i = 0; i < uris.length; i++) {
        const uri = uris[i];
        try {
          // Save image to Realm
          const imageId = uuid.v4().toString();
          const name = `Person_${imageId.slice(0, 6)}`;
          
          // Create and save the image record
          realm.create('SavedImage', {
            _id: imageId,
            uri: uri,
            name: name,
            createdAt: new Date(),
          });

          // Add to face recognition
          FaceRecognitionBridge.addFace(uri, name, imageId);
          results.success++;
        } catch (err: any) {
          results.failed++;
          results.errors.push(err.message || 'Unknown error');
        }
      }
    });

    setLoading(false);

    // Summary alert
    const lines = [
      `${results.success} face${results.success !== 1 ? 's' : ''} added`,
    ];
    if (results.failed) lines.push(`${results.failed} failed`);
    Alert.alert('Bulk Add Complete', lines.join('\n'), [{ text: 'OK' }]);
  };

  // -------------------------------------------------
  // 4. Match single face
  // -------------------------------------------------
  const handleMatchFace = async (uri: string) => {
    try {
      const result = await FaceRecognitionBridge.checkFaceExist(uri, 0.85);
      if (result.exists && realm) {
        // Find the matched user's image from Realm
        const matchedImage = realm.objectForPrimaryKey<SavedImage>('SavedImage', result.matchedId);
        
        // Set modal data
        setUploadedImageUri(uri); // Store uploaded image
        setMatchedConfidence(result.confidence * 100);
        setMatchedUserImage(matchedImage?.uri || null);
        
        // Show custom modal
        setFaceMatchModalVisible(true);
      } else {
        Alert.alert('No Match', 'No similar face found.');
      }
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to match face');
    }
  };

  // -------------------------------------------------
  // 5. Clear match preview
  // -------------------------------------------------
  const clearMatchImage = () => setMatchImageUri(null);

  // -------------------------------------------------
  // 6. Delete image from Realm
  // -------------------------------------------------
  const deleteImage = (imageId: string) => {
    if (!realm) return;
    
    Alert.alert(
      'Delete Image',
      'Are you sure you want to delete this image?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            realm.write(() => {
              const image = realm.objectForPrimaryKey<SavedImage>('SavedImage', imageId);
              if (image) {
                realm.delete(image);
                FaceRecognitionBridge.deleteFace(imageId)
              }
            });
          },
        },
      ]
    );
  };

  // -------------------------------------------------
  // 6.5. Delete all images
  // -------------------------------------------------
  const deleteAllImages = () => {
    if (!realm) return;
    
    if (savedImages.length === 0) {
      Alert.alert('No Images', 'There are no images to delete.');
      return;
    }
    
    Alert.alert(
      '🗑️ Delete All Images',
      `Are you sure you want to delete ALL ${savedImages.length} saved images?\n\nThis action cannot be undone!`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              // Delete all from Realm
              realm.write(() => {
                const allImages = realm.objects<SavedImage>('SavedImage');
                realm.delete(allImages);
              });

              // Clear all faces from native module
              await FaceRecognition.clearAllFaces();
              
              Alert.alert(
                '✅ Deleted',
                `Successfully deleted all ${savedImages.length} images!`,
                [{ text: 'OK' }]
              );
            } catch (error: any) {
              console.error('❌ Error deleting all images:', error);
              Alert.alert('Error', error.message || 'Failed to delete all images');
            }
          },
        },
      ]
    );
  };

  // -------------------------------------------------
  // 7. Render saved image item
  // -------------------------------------------------
  const renderSavedImage = ({ item }: { item: SavedImage }) => (
    <View style={styles.imageItem}>
      <Image source={{ uri: item.uri }} style={styles.savedImage} resizeMode="cover" />
      <View style={styles.imageInfo}>
        <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.imageDate}>
          {item.createdAt.toLocaleDateString()}
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => deleteImage(item._id)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  // -------------------------------------------------
  // 8. Open saved images modal
  // -------------------------------------------------
  const openSavedImages = () => {
    setImageModalVisible(true);
  };


  
  return (
    <ScrollView  contentContainerStyle={styles.container}>
      <Text style={styles.title}>Face Recognition</Text>
      <Text style={styles.subtitle}>Add or identify faces securely</Text>

      {/* ---------- MATCH IMAGE PREVIEW (ONLY) ---------- */}
      {matchImageUri ? (
        <View style={styles.previewContainer}>
          <Image source={{ uri: matchImageUri }} style={styles.preview} resizeMode="cover" />
          <TouchableOpacity style={styles.clearButton} onPress={clearMatchImage}>
            {/* <X size={20} color="#fff" /> */}
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.placeholder}>
          <Search size={48} color="#ccc" />
          <Text style={styles.placeholderText}>No image selected</Text>
        </View>
      )}

      {/* ---------- BATCH UPLOAD PROGRESS ---------- */}
      {batchUploading && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBox}>
            <Text style={styles.progressTitle}>📤 Uploading {uploadMessage}</Text>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: `${uploadProgress}%` }]} />
            </View>
            <Text style={styles.progressText}>{uploadProgress.toFixed(1)}%</Text>
            <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 10 }} />
          </View>
        </View>
      )}

      {/* ---------- ACTION BUTTONS ---------- */}
      <View style={styles.actions}>
        <ActionButton
          icon={<FolderOpen size={24} color="#8B5CF6" />}
          title="Scan Folder (100k+)"
          subtitle="Upload entire folder instantly"
          onPress={handleFolderScan}
          color="#8B5CF6"
          disabled={batchUploading}
        />
        <View style={styles.buttonSpacer} />
        <ActionButton
          icon={<UserPlus size={24} color="#4F46E5" />}
          title="Add New Face(s)"
          subtitle="Enroll one or many persons"
          onPress={() => openImagePicker('add')}
          color="#4F46E5"
          disabled={batchUploading}
        />
        <View style={styles.buttonSpacer} />
        <ActionButton
          icon={<Search size={24} color="#10B981" />}
          title="Match Face"
          subtitle="Find existing person"
          onPress={() => openImagePicker('match')}
          color="#10B981"
          disabled={batchUploading}
        />
        <View style={styles.buttonSpacer} />
        <ActionButton
          icon={<ImageListIcon size={24} color="#F59E0B" />}
          title="Show Saved Images"
          subtitle={`View ${savedImages.length} saved face${savedImages.length !== 1 ? 's' : ''}`}
          onPress={openSavedImages}
          color="#F59E0B"
          disabled={batchUploading}
        />
        <View style={{height:50}}></View>
      </View>

      {/* ---------- SOURCE MODAL ---------- */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {action === 'add' ? 'Add Face(s) From' : 'Match Face From'}
            </Text>

            <TouchableOpacity style={styles.modalOption} onPress={() => selectImage(true)}>
              <Camera size={28} color="#4F46E5" />
              <Text style={styles.modalOptionText}>Take Photo</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.modalOption} onPress={() => selectImage(false)}>
              <ImageIcon size={28} color="#10B981" />
              <Text style={styles.modalOptionText}>
                {action === 'add' ? 'Choose Multiple from Gallery' : 'Choose from Gallery'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      {/* ---------- SAVED IMAGES MODAL ---------- */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={imageModalVisible}
        onRequestClose={() => setImageModalVisible(false)}
      >
        <View style={styles.imageModalContainer}>
          <View style={styles.imageModalHeader}>
            <Text style={styles.imageModalTitle}>Saved Faces ({savedImages.length})</Text>
            <View style={styles.headerButtonsContainer}>
              {savedImages.length > 0 && (
                <TouchableOpacity 
                  style={styles.deleteAllButton} 
                  onPress={deleteAllImages}
                >
                  <Text style={styles.deleteAllText}>Delete All</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity 
                style={styles.closeModalButton} 
                onPress={() => setImageModalVisible(false)}
              >
                <Text style={styles.closeModalText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {savedImages.length === 0 ? (
            <View style={styles.emptyState}>
              <ImageListIcon size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateText}>No saved images yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Add faces using the "Add New Face(s)" button
              </Text>
            </View>
          ) : (
            <FlatList
              data={savedImages}
              renderItem={renderSavedImage}
              keyExtractor={(item) => item._id}
              contentContainerStyle={styles.imageList}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </Modal>

      {/* ---------- FULL-SCREEN LOADER ---------- */}
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loaderOverlay}>
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color="#4F46E5" />
            <Text style={styles.loaderText}>{loadingMsg}</Text>
          </View>
        </View>
      </Modal>

      {/* ---------- FACE MATCH MODAL ---------- */}
      <FaceMatchModal
        visible={faceMatchModalVisible}
        onClose={() => setFaceMatchModalVisible(false)}
        uploadedImage={uploadedImageUri}
        matchedUserImage={matchedUserImage}
        confidence={matchedConfidence}
      />
    </ScrollView>
  );
}

/* -------------------------------------------------
   Reusable Action Button
   ------------------------------------------------- */
const ActionButton = ({ icon, title, subtitle, onPress, color, disabled }: any) => (
  <TouchableOpacity 
    style={[
      styles.actionButton, 
      { borderColor: color },
      disabled && styles.disabledButton
    ]} 
    onPress={onPress}
    disabled={disabled}
    activeOpacity={disabled ? 1 : 0.7}
  >
    <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
      {icon}
    </View>
    <View style={styles.actionText}>
      <Text style={[styles.actionTitle, disabled && styles.disabledText]}>{title}</Text>
      <Text style={[styles.actionSubtitle, disabled && styles.disabledText]}>{subtitle}</Text>
    </View>
  </TouchableOpacity>
);

/* -------------------------------------------------
   Styles
   ------------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingVertical: 40,
    paddingHorizontal: 24,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
   
  },
  title: { fontSize: 28, fontWeight: '800', color: '#1F2937', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 32 },

  /* ---- PREVIEW (MATCH ONLY) ---- */
  previewContainer: {
    position: 'relative',
    marginVertical: 24,
  },
  preview: {
    width: 260,
    height: 260,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  clearButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
    borderRadius: 20,
  },

  placeholder: {
    width: 260,
    height: 260,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    marginVertical: 24,
  },
  placeholderText: { marginTop: 12, color: '#9CA3AF', fontSize: 16 },

  actions: { width: '100%', gap: 16 },
  buttonSpacer: { height: 16 },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionText: { flex: 1 },
  actionTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937' },
  actionSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 2 },

  /* ---- MODAL ---- */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  modalOptionText: {
    fontSize: 18,
    color: '#1F2937',
    marginLeft: 16,
    fontWeight: '500',
  },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 8 },
  cancelButton: { marginTop: 16, paddingVertical: 12 },
  cancelText: { textAlign: 'center', color: '#EF4444', fontSize: 16, fontWeight: '600' },

  /* ---- IMAGE MODAL ---- */
  imageModalContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  imageModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  imageModalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deleteAllButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#EF4444',
    borderRadius: 8,
  },
  deleteAllText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  closeModalButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  closeModalText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  imageList: {
    padding: 16,
  },
  imageItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  savedImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  imageInfo: {
    flex: 1,
  },
  imageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  imageDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  /* ---- EMPTY STATE ---- */
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 32,
  },

  /* ---- LOADER ---- */
  loaderOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBox: {
    backgroundColor: '#fff',
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  loaderText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4F46E5',
    fontWeight: '600',
  },

  /* ---- BATCH UPLOAD PROGRESS ---- */
  progressContainer: {
    width: '100%',
    marginBottom: 20,
  },
  progressBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 15,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#8B5CF6',
    textAlign: 'center',
  },

  /* ---- DISABLED STATES ---- */
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: '#9CA3AF',
  },
});