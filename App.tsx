// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Button,
//   Image,
//   StyleSheet,
//   Alert,
//   ScrollView,
//   Modal,
//   TextInput,
//   TouchableOpacity,
// } from 'react-native';
// import { launchCamera, CameraOptions, launchImageLibrary } from 'react-native-image-picker';
// import { NativeModules } from 'react-native';
// import Svg, { Rect } from 'react-native-svg';

// const { FaceRecognition } = NativeModules;

// interface Face {
//   boundingBox: {
//     left: number;
//     top: number;
//     right: number;
//     bottom: number;
//   };
//   headEulerAngleX: number;
//   headEulerAngleY: number;
//   headEulerAngleZ: number;
//   landmarks: Array<{
//     type: number;
//     x: number;
//     y: number;
//   }>;
//   matchScore: number;
//   isMatch: boolean;
//   matchedFaceId: string;
//   matchedName: string;
// }

// interface StoredFace {
//   id: string;
//   name: string;
// }

// export default function App() {
//   const [imageUri, setImageUri] = useState<string | null>(null);
//   const [faces, setFaces] = useState<Face[]>([]);
//   const [storedFaces, setStoredFaces] = useState<StoredFace[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [nameInput, setNameInput] = useState('');
//   const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
//   const MATCH_THRESHOLD = 0.8;

//   useEffect(() => {
//     fetchStoredFaces();
//   }, []);

//   const fetchStoredFaces = async () => {
//     try {
//       const result: StoredFace[] = await FaceRecognition.getStoredFaces();
//       setStoredFaces(result);
//     } catch (error: any) {
//       Alert.alert('Error', error.message || 'Failed to fetch stored faces');
//     }
//   };

//   const takePhoto = async () => {
//     setFaces([]);
//     setImageUri(null);

//     const options: CameraOptions = {
//       mediaType: 'photo',
//       saveToPhotos: true,
//     };

//     try {
//       const result = await launchCamera(options);
//       if (result.assets && result.assets.length > 0) {
//         const uri = result.assets[0].uri;
//         if (!uri) return;
//         setImageUri(uri);
//         detectAndMatchFaces(uri);
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Failed to capture photo');
//     }
//   };

//   const pickReferenceImage = async () => {
//     const options: CameraOptions = {
//       mediaType: 'photo',
//     };

//     try {
//       const result = await launchImageLibrary(options);
//       if (result.assets && result.assets.length > 0) {
//         const uri = result.assets[0].uri;
//         if (!uri) return;
//         setSelectedImageUri(uri);
//         setNameInput('');
//         setModalVisible(true); // Show modal for name input
//       }
//     } catch (error: any) {
//       Alert.alert('Error', error.message || 'Failed to select image');
//     }
//   };

//   const handleAddFace = async () => {
//     if (!nameInput.trim()) {
//       Alert.alert('Error', 'Name cannot be empty');
//       return;
//     }
//     if (!selectedImageUri) return;

//     try {
//       setLoading(true);
//       await FaceRecognition.storeReferenceFace(selectedImageUri, nameInput.trim());
//       await fetchStoredFaces();
//       setModalVisible(false);
//       Alert.alert('Success', `Reference face for ${nameInput} stored successfully`);
//     } catch (error: any) {
//       Alert.alert('Error', error.message || 'Failed to store reference face');
//     } finally {
//       setLoading(false);
//       setSelectedImageUri(null);
//     }
//   };

//   const deleteFace = async (faceId: string, name: string) => {
//     Alert.alert(
//       'Confirm Delete',
//       `Are you sure you want to delete ${name}?`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               setLoading(true);
//               await FaceRecognition.deleteReferenceFace(faceId);
//               await fetchStoredFaces();
//               Alert.alert('Success', `Face ${name} deleted`);
//             } catch (error: any) {
//               Alert.alert('Error', error.message || 'Failed to delete face');
//             } finally {
//               setLoading(false);
//             }
//           },
//         },
//       ]
//     );
//   };

//   const detectAndMatchFaces = async (uri: string) => {
//     try {
//       setLoading(true);
//       const result: Face[] = await FaceRecognition.detectAndMatchFaces(uri, MATCH_THRESHOLD);
//       setFaces(result);
//       if (result.length === 0) {
//         Alert.alert('Info', 'No faces detected');
//       }
//     } catch (error: any) {
//       Alert.alert('Error', error.message || 'Face detection failed');
//       setFaces([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const imageWidth = 300;
//   const imageHeight = 300;
//   const scaleBoundingBox = (box: Face['boundingBox']) => {
//     const scaleX = imageWidth / 1920;
//     const scaleY = imageHeight / 1080;
//     return {
//       left: box.left * scaleX,
//       top: box.top * scaleY,
//       width: (box.right - box.left) * scaleX,
//       height: (box.bottom - box.top) * scaleY,
//     };
//   };

//   return (
//     <View style={styles.fullContainer}>
//       <ScrollView contentContainerStyle={styles.container}>
//         <Text style={styles.title}>Face Recognition App</Text>
//         <View style={styles.buttonContainer}>
//           <Button title="Add Reference Face" onPress={pickReferenceImage} disabled={loading} />
//           <Button
//             title="Take Photo & Match"
//             onPress={takePhoto}
//             disabled={loading || storedFaces.length === 0}
//           />
//         </View>
//         {storedFaces.length > 0 && (
//           <View style={styles.faceList}>
//             <Text style={styles.sectionTitle}>Stored Faces</Text>
//             {storedFaces.map((face) => (
//               <View key={face.id} style={styles.faceItem}>
//                 <Text style={styles.faceName}>{face.name}</Text>
//                 <Button
//                   title="Delete"
//                   color="red"
//                   onPress={() => deleteFace(face.id, face.name)}
//                   disabled={loading}
//                 />
//               </View>
//             ))}
//           </View>
//         )}
//         {imageUri && (
//           <View style={styles.imageContainer}>
//             <Image source={{ uri: imageUri }} style={styles.image} resizeMode="contain" />
//             <Svg style={StyleSheet.absoluteFill} width={imageWidth} height={imageHeight}>
//               {faces.map((face, index) => {
//                 const { left, top, width, height } = scaleBoundingBox(face.boundingBox);
//                 return (
//                   <Rect
//                     key={index}
//                     x={left}
//                     y={top}
//                     width={width}
//                     height={height}
//                     stroke={face.isMatch ? 'green' : 'red'}
//                     strokeWidth={2}
//                     fill="none"
//                   />
//                 );
//               })}
//             </Svg>
//           </View>
//         )}
//         {loading && <Text style={styles.info}>Processing...</Text>}
//         {faces.length > 0 && !loading && (
//           <View style={styles.results}>
//             <Text style={styles.sectionTitle}>Detected Faces: {faces.length}</Text>
//             {faces.map((face, index) => (
//               <Text key={index} style={styles.info}>
//                 Face {index + 1}: {face.isMatch ? `Match (${face.matchedName})` : 'No Match'} (Score: {face.matchScore.toFixed(2)})
//               </Text>
//             ))}
//           </View>
//         )}
//         {!loading && faces.length === 0 && imageUri && (
//           <Text style={styles.info}>No faces detected</Text>
//         )}
//       </ScrollView>
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={modalVisible}
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalContainer}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Enter Name</Text>
//             <TextInput
//               style={styles.textInput}
//               placeholder="Enter name for this face"
//               value={nameInput}
//               onChangeText={setNameInput}
//               autoFocus
//             />
//             <View style={styles.modalButtonContainer}>
//               <TouchableOpacity
//                 style={[styles.modalButton, styles.cancelButton]}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <Text style={styles.modalButtonText}>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.modalButton, styles.submitButton]}
//                 onPress={handleAddFace}
//                 disabled={loading}
//               >
//                 <Text style={styles.modalButtonText}>Add Face</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   fullContainer: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//   },
//   container: {
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '600',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     width: '100%',
//     marginBottom: 20,
//   },
//   faceList: {
//     width: '100%',
//     marginBottom: 20,
//   },
//   faceItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   faceName: {
//     fontSize: 16,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '500',
//     marginVertical: 10,
//   },
//   imageContainer: {
//     position: 'relative',
//     width: 300,
//     height: 300,
//     marginVertical: 20,
//   },
//   image: {
//     width: 300,
//     height: 300,
//     borderRadius: 8,
//     backgroundColor: '#ddd',
//   },
//   results: {
//     alignItems: 'center',
//   },
//   info: {
//     fontSize: 16,
//     marginTop: 10,
//   },
//   modalContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     padding: 20,
//     borderRadius: 10,
//     width: '80%',
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 15,
//   },
//   textInput: {
//     width: '100%',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 5,
//     padding: 10,
//     marginBottom: 15,
//     fontSize: 16,
//   },
//   modalButtonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//   },
//   modalButton: {
//     flex: 1,
//     padding: 10,
//     borderRadius: 5,
//     marginHorizontal: 5,
//     alignItems: 'center',
//   },
//   cancelButton: {
//     backgroundColor: '#ff4444',
//   },
//   submitButton: {
//     backgroundColor: '#007AFF',
//   },
//   modalButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });










import { Text } from 'react-native'
import Main from './src/navigation/mainNav'
import { Realm, RealmProvider, useRealm, useQuery } from '@realm/react'
import { AEP_SCHEMA, SavedImage } from './src/db/realmConfig'
import { useEffect } from 'react'
import SplashScreen from 'react-native-splash-screen'

const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  return (
    <RealmProvider schema={[SavedImage]}>
      <Main />
    </RealmProvider>
  )
}

export default App;