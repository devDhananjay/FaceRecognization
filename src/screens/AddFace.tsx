
// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     FlatList,
//     TouchableOpacity,
//     StyleSheet,
//     Image,
//     Dimensions,
//     Alert,
// } from 'react-native';
// import { useRealm, useQuery } from '@realm/react';
// import { ObjectId } from 'bson';
// import LinearGradient from 'react-native-linear-gradient';
// import Animated, {
//     useSharedValue,
//     useAnimatedStyle,
//     withSpring,
// } from 'react-native-reanimated';
// import Icon from 'react-native-vector-icons/MaterialIcons'; // For delete icon
// import AEPModal from '../components/AEPModal';
// import useFaceRecognition from '../hooks/useFaceRecognition';

// const { width } = Dimensions.get('window');

// interface AEP {
//     _id: ObjectId;
//     aepNo: string;
//     validFrom: Date;
//     validTo: Date;
//     airports: string;
//     terminals: string;
//     name: string;
//     desig: string;
//     org: string;
//     imageUri: string;
//     faceId: string;
// }

// const AEPScreen: React.FC = () => {
//     const [modalVisible, setModalVisible] = useState<boolean>(false);
//     const realm = useRealm();
//     const aeps = useQuery<AEP>('AEP');
//     const fabScale = useSharedValue(1);
//     const { storeReferenceFace, fetchStoredFaces, deleteReferenceFace, isLoading, error } = useFaceRecognition();

//     useEffect(() => {
//         fetchStoredFaces();
//     }, [fetchStoredFaces]);

//     const animatedFABStyle = useAnimatedStyle(() => ({
//         transform: [{ scale: fabScale.value }],
//         zIndex: 1000,
//     }));

//     const handleFABPressIn = () => {
//         fabScale.value = withSpring(0.95);
//     };

//     const handleFABPressOut = () => {
//         fabScale.value = withSpring(1);
//     };

//     const handleFABPress = () => {
//         setModalVisible(true);
//     };

//     const handleSubmit = async (formData: {
//         imageUri: string;
//         aepNo: string;
//         validFrom: Date;
//         validTo: Date;
//         airports: string;
//         terminals: string;
//         name: string;
//         desig: string;
//         org: string;
//         faceId: string;
//     }) => {
//         try {
//             realm.write(() => {
//                 realm.create('AEP', {
//                     _id: new ObjectId(),
//                     aepNo: formData.aepNo.trim(),
//                     validFrom: formData.validFrom,
//                     validTo: formData.validTo,
//                     airports: formData.airports.trim(),
//                     terminals: formData.terminals.trim(),
//                     name: formData.name.trim(),
//                     desig: formData.desig.trim(),
//                     org: formData.org.trim(),
//                     imageUri: formData.imageUri,
//                     faceId: formData.aepNo.trim(),
//                 });
//             });

//             await storeReferenceFace(formData.imageUri, formData.name.trim(), formData.aepNo.trim());
//             Alert.alert('Success', 'AEP and face data saved successfully');
//             setModalVisible(false);
//         } catch (err: any) {
//             console.error('Error saving AEP or face:', err.message);
//             Alert.alert('Error', `Failed to save AEP: ${err.message}`);
//         }
//     };

//     const handleDelete = (item: AEP) => {
//         Alert.alert(
//             'Confirm Delete',
//             `Are you sure you want to delete ${item.name} (${item.aepNo})?`,
//             [
//                 { text: 'Cancel', style: 'cancel' },
//                 {
//                     text: 'Delete',
//                     style: 'destructive',
//                     onPress: async () => {
//                         try {
//                             // copy necessary values before deletion
//                             const faceId = item.faceId;
//                             const itemName = item.name;

//                             realm.write(() => {
//                                 const aepToDelete = realm.objectForPrimaryKey<AEP>('AEP', item._id);
//                                 if (aepToDelete) {
//                                     realm.delete(aepToDelete);
//                                 }
//                             });

//                             // now safe to call async operations
//                             await deleteReferenceFace(faceId);

//                             Alert.alert('Success', `AEP ${itemName} and associated face data deleted`);
//                         } catch (err: any) {
//                             console.error('Error deleting AEP or face:', err.message);
//                             Alert.alert('Error', `Failed to delete AEP: ${err.message}`);
//                         }
//                     },
//                 },
//             ]
//         );
//     };


//     const renderAEPItem: React.FC<{ item: AEP }> = ({ item }) => (
//         <LinearGradient colors={['#1E3A8A', '#2D4A9A']} style={styles.card}>
//             {item.imageUri ? (
//                 <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
//             ) : (
//                 <LinearGradient colors={['#3B82F6', '#6B7280']} style={styles.cardImagePlaceholder} />
//             )}
//             <View style={styles.cardContent}>
//                 <Text style={styles.cardTitle}>{item.aepNo}</Text>
//                 <Text style={styles.cardSubtitle}>{item.name}</Text>
//                 <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
//                 <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
//                 <Text style={styles.cardSubtitle}>Face ID: {item.faceId}</Text>
//             </View>
//             <TouchableOpacity
//                 style={styles.deleteButton}
//                 onPress={() => handleDelete(item)}
//                 activeOpacity={0.7}
//             >
//                 <Icon name="delete" size={24} color="#FF4D4F" />
//             </TouchableOpacity>
//         </LinearGradient>
//     );

//     return (
//         <View style={styles.container}>
//             {isLoading && <Text style={styles.loadingText}>Loading...</Text>}
//             {error && <Text style={styles.errorText}>Error: {error}</Text>}
//             <FlatList
//                 data={aeps}
//                 renderItem={renderAEPItem}
//                 keyExtractor={(item) => item._id.toString()}
//                 contentContainerStyle={styles.list}
//             />
//             <Animated.View style={[styles.fabContainer, animatedFABStyle]}>
//                 <TouchableOpacity
//                     activeOpacity={0.7}
//                     onPressIn={handleFABPressIn}
//                     onPressOut={handleFABPressOut}
//                     onPress={handleFABPress}
//                 >
//                     <LinearGradient colors={['#3B82F6', '#8B5CF6']} style={styles.floatingButton}>
//                         <Text style={styles.floatingButtonText}>+</Text>
//                     </LinearGradient>
//                 </TouchableOpacity>
//             </Animated.View>
//             <AEPModal visible={modalVisible} onClose={() => setModalVisible(false)} onSubmit={handleSubmit} />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#0A1C3A',
//     },
//     list: {
//         padding: 16,
//     },
//     card: {
//         flexDirection: 'row',
//         borderRadius: 16,
//         padding: 16,
//         marginBottom: 12,
//         borderWidth: 1,
//         borderColor: 'rgba(59, 130, 246, 0.3)',
//         alignItems: 'center',
//         shadowColor: '#3B82F6',
//         shadowOpacity: 0.3,
//         shadowRadius: 8,
//         elevation: 5,
//     },
//     cardImage: {
//         width: 60,
//         height: 60,
//         borderRadius: 10,
//         marginRight: 12,
//         borderWidth: 1,
//         borderColor: '#3B82F6',
//     },
//     cardImagePlaceholder: {
//         width: 60,
//         height: 60,
//         borderRadius: 10,
//         marginRight: 12,
//     },
//     cardContent: {
//         flex: 1,
//     },
//     cardTitle: {
//         fontSize: 18,
//         fontWeight: '600',
//         color: '#E2E8F0',
//         marginBottom: 4,
//     },
//     cardSubtitle: {
//         fontSize: 14,
//         color: '#A0B1D7',
//     },
//     deleteButton: {
//         padding: 8,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     fabContainer: {
//         position: 'absolute',
//         right: 20,
//         bottom: 20,
//         zIndex: 1000,
//         elevation: 10,
//     },
//     floatingButton: {
//         width: 56,
//         height: 56,
//         borderRadius: 28,
//         justifyContent: 'center',
//         alignItems: 'center',
//         shadowColor: '#3B82F6',
//         shadowOpacity: 0.4,
//         shadowRadius: 10,
//         elevation: 8,
//     },
//     floatingButtonText: {
//         fontSize: 24,
//         color: '#E2E8F0',
//         fontWeight: 'bold',
//     },
//     loadingText: {
//         color: '#E2E8F0',
//         textAlign: 'center',
//         marginTop: 16,
//     },
//     errorText: {
//         color: 'red',
//         textAlign: 'center',
//         marginTop: 16,
//     },
// });

// export default AEPScreen;








import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Image,
    Dimensions,
    Alert,
    Platform,
    NativeModules,
    NativeEventEmitter,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRealm, useQuery } from '@realm/react';
import { ObjectId } from 'bson';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import AEPModal from '../components/AEPModal';
import useFaceRecognition from '../hooks/useFaceRecognition';
import { theme as AITheme } from '../helpers/theam';
import Header from '../components/Header'; // Import the Header component

const { FaceRecognition } = NativeModules;

const { width } = Dimensions.get('window');

interface AEP {
    _id: ObjectId;
    aepNo: string;
    validFrom: Date;
    validTo: Date;
    airports: string;
    terminals: string;
    name: string;
    desig: string;
    org: string;
    imageUri: string;
    faceId: string;
}

const AEPScreen: React.FC = () => {
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [batchUploading, setBatchUploading] = useState<boolean>(false);
    const [uploadProgress, setUploadProgress] = useState<number>(0);
    const [uploadMessage, setUploadMessage] = useState<string>('');
    const realm = useRealm();
    const aeps = useQuery<AEP>('AEP');
    const { storeReferenceFace, fetchStoredFaces, deleteReferenceFace, isLoading, error } = useFaceRecognition();

    useEffect(() => {
        fetchStoredFaces();
    }, [fetchStoredFaces]);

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

    const handleFABPress = () => {
        setModalVisible(true);
    };

    const handleSubmit = async (formData: {
        imageUri: string;
        aepNo: string;
        validFrom: Date;
        validTo: Date;
        airports: string;
        terminals: string;
        name: string;
        desig: string;
        org: string;
        faceId: string;
    }) => {
        console.log(" formData.validFrom", formData.validFrom.toDateString());
        console.log(" formData.validTo", formData.validTo.toDateString());

        try {
            realm.write(() => {
                realm.create('AEP', {
                    _id: new ObjectId(),
                    aepNo: formData.aepNo.trim(),
                    validFrom: formData.validFrom.toDateString(),
                    validTo: formData.validTo.toDateString(),
                    airports: formData.airports.trim(),
                    terminals: formData.terminals.trim(),
                    name: formData.name.trim(),
                    desig: formData.desig.trim(),
                    org: formData.org.trim(),
                    imageUri: formData.imageUri,
                    faceId: formData.aepNo.trim(),
                });
            });

            await storeReferenceFace(formData.imageUri, formData.name.trim(), formData.aepNo.trim());
            Alert.alert('Success', 'AEP and face data saved successfully');
            setModalVisible(false);
        } catch (err: any) {
            console.error('Error saving AEP or face:', err.message);
            Alert.alert('Error', `Failed to save AEP: ${err.message}`);
        }
    };

    const handleDelete = (item: AEP) => {
        Alert.alert(
            'Confirm Delete',
            `Are you sure you want to delete ${item.name} (${item.aepNo})?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const faceId = item.faceId;
                            const itemName = item.name;

                            realm.write(() => {
                                const aepToDelete = realm.objectForPrimaryKey<AEP>('AEP', item._id);
                                if (aepToDelete) {
                                    realm.delete(aepToDelete);
                                }
                            });

                            await deleteReferenceFace(faceId);
                            Alert.alert('Success', `AEP ${itemName} and associated face data deleted`);
                        } catch (err: any) {
                            console.error('Error deleting AEP or face:', err.message);
                            Alert.alert('Error', `Failed to delete AEP: ${err.message}`);
                        }
                    },
                },
            ]
        );
    };

    // Batch upload handler
    const handleBatchUpload = async () => {
        try {
            // Launch image picker with multiple selection
            const result = await launchImageLibrary({
                mediaType: 'photo',
                selectionLimit: 0, // 0 = no limit (10k+ images)
                quality: 1,
            });

            if (result.didCancel) {
                console.log('User cancelled image picker');
                return;
            }

            if (result.errorCode) {
                Alert.alert('Error', result.errorMessage || 'Failed to pick images');
                return;
            }

            const assets = result.assets;
            if (!assets || assets.length === 0) {
                Alert.alert('No Images', 'No images selected');
                return;
            }

            // Confirm upload
            Alert.alert(
                'Batch Upload',
                `Upload ${assets.length} images?\n\nPerson Name: Default User\n(You can edit names later)`,
                [
                    { text: 'Cancel', style: 'cancel' },
                    {
                        text: 'Upload',
                        onPress: () => startBatchUpload(assets),
                    },
                ]
            );

        } catch (error: any) {
            console.error('Error picking images:', error);
            Alert.alert('Error', error.message || 'Failed to pick images');
        }
    };

    const startBatchUpload = async (assets: any[]) => {
        try {
            setBatchUploading(true);
            setUploadProgress(0);
            setUploadMessage('Starting upload...');

            const imageUris = assets.map(asset => asset.uri);
            const personName = 'Default User'; // You can add input dialog here
            const personId = 'person_' + Date.now();

            console.log(`🚀 Starting batch upload: ${imageUris.length} images`);

            const result = await FaceRecognition.addMultipleFaces(
                imageUris,
                personName,
                personId
            );

            console.log('✅ Upload complete:', result);

            Alert.alert(
                '✅ Upload Complete',
                `Total: ${result.total}\n` +
                `Success: ${result.success}\n` +
                `Skipped: ${result.skipped}\n` +
                `Failed: ${result.failed}`,
                [{ text: 'OK' }]
            );

            // Refresh face list
            await fetchStoredFaces();

        } catch (error: any) {
            console.error('❌ Batch upload error:', error);
            Alert.alert('Upload Failed', error.message || 'Failed to upload images');
        } finally {
            setBatchUploading(false);
            setUploadProgress(0);
            setUploadMessage('');
        }
    };

    // const renderAEPItem: React.FC<{ item: AEP }> = ({ item }) => (
    //     <LinearGradient colors={AITheme.colors.gradient} style={styles.card}>
    //         {item.imageUri ? (
    //             <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
    //         ) : (
    //             <LinearGradient colors={[AITheme.colors.primary, AITheme.colors.secondary]} style={styles.cardImagePlaceholder} />
    //         )}
    //         <View style={styles.cardContent}>
    //             <Text style={styles.cardTitle}>{item.aepNo}</Text>
    //             <Text style={styles.cardSubtitle}>{item.name}</Text>
    //             <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
    //             <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
    //             <Text style={styles.cardSubtitle}>Face ID: {item.faceId}</Text>
    //         </View>
    //         <TouchableOpacity
    //             style={styles.deleteButton}
    //             onPress={() => handleDelete(item)}
    //             activeOpacity={0.7}
    //         >
    //             <Icon name="delete" size={24} color={AITheme.colors.accent} />
    //         </TouchableOpacity>
    //     </LinearGradient>
    // );


    const renderAEPItem = ({ item }: { item: AEP }) => (
        <LinearGradient colors={AITheme.colors.gradient} style={styles.card}>
            {item.imageUri ? (
                <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
            ) : (
                <LinearGradient colors={[AITheme.colors.primary, AITheme.colors.secondary]} style={styles.cardImagePlaceholder} />
            )}

            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.aepNo}</Text>
                <Text style={styles.cardSubtitle}>{item.name}</Text>
                <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
                <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
                <Text style={styles.cardSubtitle}>Face ID: {item.faceId}</Text>
            </View>

            <TouchableOpacity
                style={styles.deleteButtonTopRight}
                onPress={() => handleDelete(item)}
                activeOpacity={0.7}
            >
                <Icon name="delete" size={24} color={AITheme.colors.textSecondary} />
            </TouchableOpacity>
        </LinearGradient>
    );

    return (
        <SafeAreaView style={styles.container} edges={['left', 'right']}>
            <Header
                title="Add Face"
                leftIcon="arrow-back"
                onLeftPress={() => console.log('Back pressed')} // Replace with navigation.goBack()
                rightIcon="settings-outline"
                onRightPress={() => console.log('Settings pressed')}
            />
            
            {/* Action Buttons at Top */}
            <View style={styles.actionButtonsContainer}>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleBatchUpload}
                    disabled={batchUploading}
                    activeOpacity={0.8}
                >
                    <LinearGradient 
                        colors={batchUploading ? ['#666', '#888'] : ['#10B981', '#059669']}
                        style={styles.actionButtonGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Icon name="photo-library" size={24} color="white" />
                        <Text style={styles.actionButtonText}>
                            {batchUploading ? 'Uploading...' : 'Batch Upload (10k+)'}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleFABPress}
                    disabled={batchUploading}
                    activeOpacity={0.8}
                >
                    <LinearGradient 
                        colors={batchUploading ? ['#666', '#888'] : [AITheme.colors.primary, AITheme.colors.secondary]}
                        style={styles.actionButtonGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Icon name="person-add" size={24} color="white" />
                        <Text style={styles.actionButtonText}>Add Single Face</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {isLoading && <Text style={styles.loadingText}>Loading...</Text>}
            {error && <Text style={styles.errorText}>Error: {error}</Text>}
            
            {/* Batch Upload Progress */}
            {batchUploading && (
                <View style={styles.progressContainer}>
                    <LinearGradient colors={[AITheme.colors.primary, AITheme.colors.secondary]} style={styles.progressBox}>
                        <Text style={styles.progressTitle}>📤 Uploading Images...</Text>
                        <View style={styles.progressBarContainer}>
                            <View style={[styles.progressBar, { width: `${uploadProgress}%` }]} />
                        </View>
                        <Text style={styles.progressText}>{uploadProgress.toFixed(1)}%</Text>
                        <Text style={styles.progressMessage}>{uploadMessage}</Text>
                        <ActivityIndicator size="large" color={AITheme.colors.textPrimary} style={styles.loader} />
                    </LinearGradient>
                </View>
            )}

            <FlatList
                data={aeps}
                renderItem={renderAEPItem}
                keyExtractor={(item) => item._id.toString()}
                contentContainerStyle={styles.list}
            />

            <AEPModal visible={modalVisible} onClose={() => setModalVisible(false)} onSubmit={handleSubmit} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AITheme.colors.background,
    },
    list: {
        padding: 16,
        paddingBottom: Platform.OS === 'ios' ? 90 : 80, // Extra padding to avoid tab bar overlap
    },
    card: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: AITheme.colors.primary, // 30% opacity
        alignItems: 'center',
        shadowColor: AITheme.shadow.soft.shadowColor,
        shadowOpacity: AITheme.shadow.soft.shadowOpacity,
        shadowRadius: AITheme.shadow.soft.shadowRadius,
        elevation: AITheme.shadow.soft.elevation,
        shadowOffset: AITheme.shadow.soft.shadowOffset,
        backgroundColor: AITheme.colors.surface, // Fallback background
    },
    cardImage: {
        width: 60,
        height: 60,
        borderRadius: 10,
        marginRight: 12,
        borderWidth: 1,
        borderColor: AITheme.colors.primary,
    },
    cardImagePlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 10,
        marginRight: 12,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontFamily: AITheme.fonts.bold,
        color: AITheme.colors.textPrimary,
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 14,
        fontFamily: AITheme.fonts.regular,
        color: AITheme.colors.textSecondary,
    },
    deleteButton: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: AITheme.colors.textPrimary,
        textAlign: 'center',
        marginTop: 16,
        fontFamily: AITheme.fonts.regular,
        fontSize: 16,
    },
    errorText: {
        color: AITheme.colors.accent,
        textAlign: 'center',
        marginTop: 16,
        fontFamily: AITheme.fonts.regular,
        fontSize: 16,
    },
    deleteButtonTopRight: {
        position: 'absolute',
        top: 8,
        right: 8,
        padding: 4,
        zIndex: 10,
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
    },
    actionButton: {
        flex: 1,
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    actionButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        gap: 8,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 14,
        fontFamily: AITheme.fonts.bold,
    },
    progressContainer: {
        marginHorizontal: 16,
        marginBottom: 12,
        zIndex: 999,
    },
    progressBox: {
        borderRadius: 16,
        padding: 20,
        shadowColor: AITheme.shadow.soft.shadowColor,
        shadowOpacity: AITheme.shadow.soft.shadowOpacity,
        shadowRadius: AITheme.shadow.soft.shadowRadius,
        elevation: 10,
    },
    progressTitle: {
        fontSize: 18,
        fontFamily: AITheme.fonts.bold,
        color: AITheme.colors.textPrimary,
        textAlign: 'center',
        marginBottom: 15,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 10,
    },
    progressBar: {
        height: '100%',
        backgroundColor: AITheme.colors.textPrimary,
        borderRadius: 4,
    },
    progressText: {
        fontSize: 24,
        fontFamily: AITheme.fonts.bold,
        color: AITheme.colors.textPrimary,
        textAlign: 'center',
        marginBottom: 10,
    },
    progressMessage: {
        fontSize: 14,
        fontFamily: AITheme.fonts.regular,
        color: AITheme.colors.textPrimary,
        textAlign: 'center',
        opacity: 0.9,
        marginBottom: 15,
    },
    loader: {
        marginTop: 10,
    },

});

export default AEPScreen;