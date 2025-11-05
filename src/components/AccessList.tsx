// import React from 'react';
// import { FlatList, View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withSpring,
//   withTiming,
// } from 'react-native-reanimated';
// import { theme as AITheme } from '../helpers/theam';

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

// interface AccessListProps {
//   data: AEP[];
//   matchedFaces: Record<string, boolean>;
//   matchedDetails: Record<string, boolean>;
//   onCameraPress: (item: AEP) => void;
//   onMatchDetails: (item: AEP) => void;
// }

// // Separate component for each list item to use hooks safely
// const ListItem: React.FC<{
//   item: AEP;
//   index: number;
//   faceMatched: boolean;
//   detailsMatched: boolean;
//   onCameraPress: (item: AEP) => void;
//   onMatchDetails: (item: AEP) => void;
// }> = ({ item, index, faceMatched, detailsMatched, onCameraPress, onMatchDetails }) => {
//   // Animation values
//   const scale = useSharedValue(0.9);
//   const opacity = useSharedValue(0);
//   const buttonScale = useSharedValue(1);

//   // Card entrance animation
//   React.useEffect(() => {
//     scale.value = withSpring(1, { damping: 15, stiffness: 100 });
//     opacity.value = withTiming(1, { duration: 300 + index * 100 });
//   }, [scale, opacity, index]);

//   // Button press animation
//   const handleButtonPressIn = () => {
//     buttonScale.value = withSpring(0.95);
//   };

//   const handleButtonPressOut = () => {
//     buttonScale.value = withSpring(1);
//   };

//   const cardAnimatedStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: scale.value }],
//     opacity: opacity.value,
//   }));

//   const buttonAnimatedStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: buttonScale.value }],
//   }));

//   return (
//     <Animated.View style={[styles.cardContainer, cardAnimatedStyle]}>
//       <LinearGradient
//         colors={AITheme.colors.gradient}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//         style={styles.cardBorder}
//       >
//         <View style={styles.card}>
//           <View style={styles.cardInner}>
//             <View style={styles.imageContainer}>
//               {item.imageUri ? (
//                 <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
//               ) : (
//                 <LinearGradient
//                   colors={[AITheme.colors.secondary, AITheme.colors.accent]}
//                   style={styles.cardImagePlaceholder}
//                 />
//               )}
//             </View>

//             <View style={styles.mainInfo}>
//               <Text style={styles.cardName}>{item.name}</Text>
//               <Text style={styles.cardSubtitle}>AEP No: {item.aepNo}</Text>
//               <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
//               <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
//             </View>
//           </View>

//           <View style={styles.buttonContainer}>
//             <TouchableOpacity
//               activeOpacity={0.7}
//               onPressIn={handleButtonPressIn}
//               onPressOut={handleButtonPressOut}
//               onPress={() => onCameraPress(item)}
//             >
//               <Animated.View
//                 style={[styles.matchButton, buttonAnimatedStyle, faceMatched && styles.successButton]}
//               >
//                 <LinearGradient
//                   colors={
//                     faceMatched
//                       ? [AITheme.colors.success, AITheme.colors.success]
//                       : [AITheme.colors.primary, AITheme.colors.accent]
//                   }
//                   style={styles.buttonGradient}
//                 >
//                   <Icon name="face" size={20} color={AITheme.colors.textPrimary} />
//                   <Text style={styles.buttonText}>{faceMatched ? 'Matched ✅' : 'Match Face'}</Text>
//                 </LinearGradient>
//               </Animated.View>
//             </TouchableOpacity>

//             <TouchableOpacity
//               activeOpacity={0.7}
//               onPressIn={handleButtonPressIn}
//               onPressOut={handleButtonPressOut}
//               onPress={() => onMatchDetails(item)}
//             >
//               <Animated.View
//                 style={[styles.matchDetailsButton, buttonAnimatedStyle, detailsMatched && styles.successButton]}
//               >
//                 <LinearGradient
//                   colors={
//                     detailsMatched
//                       ? [AITheme.colors.success, AITheme.colors.success]
//                       : [AITheme.colors.secondary, AITheme.colors.accent]
//                   }
//                   style={styles.buttonGradient}
//                 >
//                   <Icon name="info" size={20} color={AITheme.colors.textPrimary} />
//                   <Text style={styles.buttonText}>
//                     {detailsMatched ? 'Matched ✅' : 'Match Details'}
//                   </Text>
//                 </LinearGradient>
//               </Animated.View>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </LinearGradient>
//     </Animated.View>
//   );
// };

// const AccessList: React.FC<AccessListProps> = ({
//   data,
//   matchedFaces,
//   matchedDetails,
//   onCameraPress,
//   onMatchDetails,
// }) => {
//   const renderItem = ({ item, index }: { item: AEP; index: number }) => {
//     const faceMatched = matchedFaces[item._id];
//     const detailsMatched = matchedDetails[item._id];

//     return (
//       <ListItem
//         item={item}
//         index={index}
//         faceMatched={faceMatched}
//         detailsMatched={detailsMatched}
//         onCameraPress={onCameraPress}
//         onMatchDetails={onMatchDetails}
//       />
//     );
//   };

//   return (
//     <FlatList
//       data={data}
//       renderItem={renderItem}
//       keyExtractor={(item) => item._id}
//       contentContainerStyle={styles.list}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   list: {
//     padding: 16,
//     backgroundColor: AITheme.colors.background,
//   },
//   cardContainer: {
//     marginBottom: 12,
//   },
//   cardBorder: {
//     borderRadius: 18,
//     padding: 2, // Creates gradient border effect
//   },
//   card: {
//     borderRadius: 16,
//     padding: 16,
//     backgroundColor: AITheme.colors.surface,
//     ...AITheme.shadow.soft,
//   },
//   cardInner: {
//     flexDirection: 'row',
//   },
//   imageContainer: {
//     marginRight: 12,
//   },
//   cardImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: AITheme.colors.accent,
//   },
//   cardImagePlaceholder: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: AITheme.colors.accent,
//   },
//   mainInfo: {
//     flex: 1,
//   },
//   cardName: {
//     fontSize: 18,
//     fontFamily: AITheme.fonts.bold,
//     color: AITheme.colors.textPrimary,
//     marginBottom: 4,
//   },
//   cardSubtitle: {
//     fontSize: 14,
//     color: AITheme.colors.textSecondary,
//     marginBottom: 2,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginTop: 12,
//   },
//   matchButton: {
//     marginRight: 8,
//     borderRadius: 10,
//     overflow: 'hidden',
//   },
//   matchDetailsButton: {
//     borderRadius: 10,
//     overflow: 'hidden',
//   },
//   successButton: {
//     backgroundColor: AITheme.colors.success,
//   },
//   buttonGradient: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//   },
//   buttonText: {
//     fontSize: 14,
//     color: AITheme.colors.textPrimary,
//     marginLeft: 6,
//     fontFamily: AITheme.fonts.medium,
//   },
// });

// export default AccessList;








// import React from 'react';
// import { FlatList, View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withSpring,
//   withTiming,
//   Easing,
// } from 'react-native-reanimated';
// import Svg, { Circle } from 'react-native-svg';
// import { theme as AITheme } from '../helpers/theam';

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

// interface AccessListProps {
//   data: AEP[];
//   matchedFaces: Record<string, boolean>;
//   matchedDetails: Record<string, boolean>;
//   onCameraPress: (item: AEP) => void;
//   onMatchDetails: (item: AEP) => void;
// }

// const ListItem: React.FC<{
//   item: AEP;
//   index: number;
//   faceMatched: boolean;
//   detailsMatched: boolean;
//   onCameraPress: (item: AEP) => void;
//   onMatchDetails: (item: AEP) => void;
// }> = ({ item, index, faceMatched, detailsMatched, onCameraPress, onMatchDetails }) => {
//   const scale = useSharedValue(0.9);
//   const opacity = useSharedValue(0);
//   const buttonScale = useSharedValue(1);
//   const borderProgress = useSharedValue(0);

//   React.useEffect(() => {
//     scale.value = withSpring(1, { damping: 15, stiffness: 100 });
//     opacity.value = withTiming(1, { duration: 300 + index * 100 });
//     if (faceMatched) {
//       borderProgress.value = withTiming(1, {
//         duration: 1500,
//         easing: Easing.linear,
//       });
//     } else {
//       borderProgress.value = withTiming(0, { duration: 300 });
//     }
//   }, [scale, opacity, borderProgress, index, faceMatched]);

//   const handleButtonPressIn = () => {
//     buttonScale.value = withSpring(0.95);
//   };

//   const handleButtonPressOut = () => {
//     buttonScale.value = withSpring(1);
//   };

//   const cardAnimatedStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: scale.value }],
//     opacity: opacity.value,
//   }));

//   const buttonAnimatedStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: buttonScale.value }],
//   }));

//   const topBorderStyle = useAnimatedStyle(() => ({
//     width: borderProgress.value * 80,
//     height: 4,
//     backgroundColor: AITheme.colors.success,
//     position: 'absolute',
//     top: -2,
//     left: -2,
//     borderTopLeftRadius: 12,
//     borderTopRightRadius: borderProgress.value >= 0.25 ? 12 : 0,
//   }));

//   const rightBorderStyle = useAnimatedStyle(() => ({
//     width: 4,
//     height: borderProgress.value * 80,
//     backgroundColor: AITheme.colors.success,
//     position: 'absolute',
//     top: -2,
//     right: -2,
//     borderTopRightRadius: 12,
//     borderBottomRightRadius: borderProgress.value >= 0.5 ? 12 : 0,
//     opacity: borderProgress.value >= 0.25 ? 1 : 0,
//   }));

//   const bottomBorderStyle = useAnimatedStyle(() => ({
//     width: borderProgress.value * 80,
//     height: 4,
//     backgroundColor: AITheme.colors.success,
//     position: 'absolute',
//     bottom: -2,
//     right: -2,
//     borderBottomRightRadius: 12,
//     borderBottomLeftRadius: borderProgress.value >= 0.75 ? 12 : 0,
//     opacity: borderProgress.value >= 0.5 ? 1 : 0,
//   }));

//   const leftBorderStyle = useAnimatedStyle(() => ({
//     width: 4,
//     height: borderProgress.value * 80,
//     backgroundColor: AITheme.colors.success,
//     position: 'absolute',
//     bottom: -2,
//     left: -2,
//     borderBottomLeftRadius: 12,
//     borderTopLeftRadius: borderProgress.value >= 1 ? 12 : 0,
//     opacity: borderProgress.value >= 0.75 ? 1 : 0,
//   }));

//   return (
//     <Animated.View style={[styles.cardContainer, cardAnimatedStyle]}>
//       <LinearGradient
//         colors={AITheme.colors.gradient}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 1 }}
//         style={styles.cardBorder}
//       >
//         <View style={styles.card}>
//           <View style={styles.cardInner}>
//             <View style={styles.imageContainer}>
//               <View style={styles.imageWrapper}>
//                 {item.imageUri ? (
//                   <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
//                 ) : (
//                   <LinearGradient
//                     colors={[AITheme.colors.secondary, AITheme.colors.accent]}
//                     style={styles.cardImagePlaceholder}
//                   />
//                 )}
//                 {faceMatched && (
//                   <>
//                     <Animated.View style={topBorderStyle} />
//                     <Animated.View style={rightBorderStyle} />
//                     <Animated.View style={bottomBorderStyle} />
//                     <Animated.View style={leftBorderStyle} />
//                     <View style={styles.tickContainer}>
//                       <Icon name="check-circle" size={24} color={AITheme.colors.success} />
//                     </View>
//                   </>
//                 )}
//                 {!faceMatched && (
//                   <View style={styles.defaultBorder} />
//                 )}
//               </View>
//             </View>

//             <View style={styles.mainInfo}>
//               <Text style={styles.cardName}>{item.name}</Text>
//               <Text style={styles.cardSubtitle}>AEP No: {item.aepNo}</Text>
//               <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
//               <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
//             </View>
//           </View>

//           <View style={styles.buttonContainer}>
//             <TouchableOpacity
//               activeOpacity={0.7}
//               onPressIn={handleButtonPressIn}
//               onPressOut={handleButtonPressOut}
//               onPress={() => onCameraPress(item)}
//             >
//               <Animated.View
//                 style={[styles.matchButton, buttonAnimatedStyle, faceMatched && styles.successButton]}
//               >
//                 <LinearGradient
//                   colors={
//                     faceMatched
//                       ? [AITheme.colors.success, AITheme.colors.success]
//                       : [AITheme.colors.primary, AITheme.colors.accent]
//                   }
//                   style={styles.buttonGradient}
//                 >
//                   <Icon name="face" size={20} color={AITheme.colors.textPrimary} />
//                   <Text style={styles.buttonText}>{faceMatched ? 'Matched ✅' : 'Match Face'}</Text>
//                 </LinearGradient>
//               </Animated.View>
//             </TouchableOpacity>

//             <TouchableOpacity
//               activeOpacity={0.7}
//               onPressIn={handleButtonPressIn}
//               onPressOut={handleButtonPressOut}
//               onPress={() => onMatchDetails(item)}
//             >
//               <Animated.View
//                 style={[styles.matchDetailsButton, buttonAnimatedStyle, detailsMatched && styles.successButton]}
//               >
//                 <LinearGradient
//                   colors={
//                     detailsMatched
//                       ? [AITheme.colors.success, AITheme.colors.success]
//                       : [AITheme.colors.secondary, AITheme.colors.accent]
//                   }
//                   style={styles.buttonGradient}
//                 >
//                   <Icon name="info" size={20} color={AITheme.colors.textPrimary} />
//                   <Text style={styles.buttonText}>
//                     {detailsMatched ? 'Matched ✅' : 'Match Details'}
//                   </Text>
//                 </LinearGradient>
//               </Animated.View>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </LinearGradient>
//     </Animated.View>
//   );
// };

// const AccessList: React.FC<AccessListProps> = ({
//   data,
//   matchedFaces,
//   matchedDetails,
//   onCameraPress,
//   onMatchDetails,
// }) => {
//   const renderItem = ({ item, index }: { item: AEP; index: number }) => {
//     const faceMatched = matchedFaces[item._id];
//     const detailsMatched = matchedDetails[item._id];

//     return (
//       <ListItem
//         item={item}
//         index={index}
//         faceMatched={faceMatched}
//         detailsMatched={detailsMatched}
//         onCameraPress={onCameraPress}
//         onMatchDetails={onMatchDetails}
//       />
//     );
//   };

//   return (
//     <FlatList
//       data={data}
//       renderItem={renderItem}
//       keyExtractor={(item) => item._id}
//       contentContainerStyle={styles.list}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   list: {
//     padding: 16,
//     backgroundColor: AITheme.colors.background,
//   },
//   cardContainer: {
//     marginBottom: 12,
//   },
//   cardBorder: {
//     borderRadius: 18,
//     padding: 2,
//   },
//   card: {
//     borderRadius: 16,
//     padding: 16,
//     backgroundColor: AITheme.colors.surface,
//     ...AITheme.shadow.soft,
//   },
//   cardInner: {
//     flexDirection: 'row',
//   },
//   imageContainer: {
//     marginRight: 12,
//   },
//   imageWrapper: {
//     position: 'relative',
//   },
//   cardImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//   },
//   cardImagePlaceholder: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//   },
//   defaultBorder: {
//     position: 'absolute',
//     top: -2,
//     left: -2,
//     right: -2,
//     bottom: -2,
//     borderWidth: 2,
//     borderColor: AITheme.colors.accent,
//     borderRadius: 12,
//   },
//   tickContainer: {
//     position: 'absolute',
//     top: -8,
//     right: -8,
//     backgroundColor: AITheme.colors.surface,
//     borderRadius: 12,
//     padding: 2,
//   },
//   mainInfo: {
//     flex: 1,
//   },
//   cardName: {
//     fontSize: 18,
//     fontFamily: AITheme.fonts.bold,
//     color: AITheme.colors.textPrimary,
//     marginBottom: 4,
//   },
//   cardSubtitle: {
//     fontSize: 14,
//     color: AITheme.colors.textSecondary,
//     marginBottom: 2,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginTop: 12,
//   },
//   matchButton: {
//     marginRight: 8,
//     borderRadius: 10,
//     overflow: 'hidden',
//   },
//   matchDetailsButton: {
//     borderRadius: 10,
//     overflow: 'hidden',
//   },
//   successButton: {
//     backgroundColor: AITheme.colors.success,
//   },
//   buttonGradient: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//   },
//   buttonText: {
//     fontSize: 14,
//     color: AITheme.colors.textPrimary,
//     marginLeft: 6,
//     fontFamily: AITheme.fonts.medium,
//   },
// });

// export default AccessList;








import React from 'react';
import { FlatList, View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { theme as AITheme } from '../helpers/theam';

interface AEP {
  _id: string;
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

interface AccessListProps {
  data: AEP[];
  matchedFaces: Record<string, boolean>;
  matchedDetails: Record<string, boolean>;
  onCameraPress: (item: AEP) => void;
  onMatchDetails: (item: AEP) => void;
}

const ListItem: React.FC<{
  item: AEP;
  index: number;
  faceMatched: boolean;
  detailsMatched: boolean;
  onCameraPress: (item: AEP) => void;
  onMatchDetails: (item: AEP) => void;
}> = ({ item, index, faceMatched, detailsMatched, onCameraPress, onMatchDetails }) => {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const borderProgress = useSharedValue(0);

  React.useEffect(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 300 + index * 100 });
    if (faceMatched) {
      borderProgress.value = withTiming(1, {
        duration: 1500,
        easing: Easing.linear,
      });
    } else {
      borderProgress.value = withTiming(0, { duration: 300 });
    }
  }, [scale, opacity, borderProgress, index, faceMatched]);

  const handleButtonPressIn = () => {
    buttonScale.value = withSpring(0.95);
  };

  const handleButtonPressOut = () => {
    buttonScale.value = withSpring(1);
  };

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const circleAnimatedStyle:any = useAnimatedStyle(() => {
    const circumference = 2 * Math.PI * 40; // Radius is 40
    const strokeDashoffset = circumference * (1 - borderProgress.value);
    return {
      strokeDashoffset,
      opacity: borderProgress.value > 0 ? 1 : 0,
    };
  });

  return (
    <Animated.View style={[styles.cardContainer, cardAnimatedStyle]}>
      <LinearGradient
        colors={AITheme.colors.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardBorder}
      >
        <View style={styles.card}>
          <View style={styles.cardInner}>
            <View style={styles.imageContainer}>
              <View style={styles.imageWrapper}>
                {item.imageUri ? (
                  <Image source={{ uri: item.imageUri }} style={styles.cardImage} />
                ) : (
                  <LinearGradient
                    colors={[AITheme.colors.secondary, AITheme.colors.accent]}
                    style={styles.cardImagePlaceholder}
                  />
                )}
                {faceMatched && (
                  <>
                    <Svg
                      width={84}
                      height={84}
                      style={styles.circleSvg}
                    >
                      <AnimatedCircle
                        cx={42}
                        cy={42}
                        r={40}
                        stroke={AITheme.colors.success}
                        strokeWidth={4}
                        fill="none"
                        strokeDasharray={2 * Math.PI * 40}
                        style={circleAnimatedStyle}
                      />
                    </Svg>
                    <View style={styles.tickContainer}>
                      <Icon name="check-circle" size={24} color={AITheme.colors.success} />
                    </View>
                  </>
                )}
                {!faceMatched && (
                  <View style={styles.defaultBorder} />
                )}
              </View>
            </View>

            <View style={styles.mainInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>AEP No: {item.aepNo}</Text>
              <Text style={styles.cardSubtitle}>Designation: {item.desig}</Text>
              <Text style={styles.cardSubtitle}>Organization: {item.org}</Text>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPressIn={handleButtonPressIn}
              onPressOut={handleButtonPressOut}
              onPress={() => onCameraPress(item)}
            >
              <Animated.View
                style={[styles.matchButton, buttonAnimatedStyle, faceMatched && styles.successButton]}
              >
                <LinearGradient
                  colors={
                    faceMatched
                      ? [AITheme.colors.success, AITheme.colors.success]
                      : [AITheme.colors.primary, AITheme.colors.accent]
                  }
                  style={styles.buttonGradient}
                >
                  <Icon name="face" size={20} color={AITheme.colors.textPrimary} />
                  <Text style={styles.buttonText}>{faceMatched ? 'Matched ✅' : 'Match Face'}</Text>
                </LinearGradient>
              </Animated.View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPressIn={handleButtonPressIn}
              onPressOut={handleButtonPressOut}
              onPress={() => onMatchDetails(item)}
            >
              <Animated.View
                style={[styles.matchDetailsButton, buttonAnimatedStyle, detailsMatched && styles.successButton]}
              >
                <LinearGradient
                  colors={
                    detailsMatched
                      ? [AITheme.colors.success, AITheme.colors.success]
                      : [AITheme.colors.secondary, AITheme.colors.accent]
                  }
                  style={styles.buttonGradient}
                >
                  <Icon name="info" size={20} color={AITheme.colors.textPrimary} />
                  <Text style={styles.buttonText}>
                    {detailsMatched ? 'Matched ✅' : 'Match Details'}
                  </Text>
                </LinearGradient>
              </Animated.View>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const AccessList: React.FC<AccessListProps> = ({
  data,
  matchedFaces,
  matchedDetails,
  onCameraPress,
  onMatchDetails,
}) => {
  const renderItem = ({ item, index }: { item: AEP; index: number }) => {
    const faceMatched = matchedFaces[item._id];
    const detailsMatched = matchedDetails[item._id];

    return (
      <ListItem
        item={item}
        index={index}
        faceMatched={faceMatched}
        detailsMatched={detailsMatched}
        onCameraPress={onCameraPress}
        onMatchDetails={onMatchDetails}
      />
    );
  };

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item._id}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: AITheme.colors.background,
  },
  cardContainer: {
    marginBottom: 12,
  },
  cardBorder: {
    borderRadius: 18,
    padding: 2,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: AITheme.colors.surface,
    ...AITheme.shadow.soft,
  },
  cardInner: {
    flexDirection: 'row',
  },
  imageContainer: {
    marginRight: 12,
  },
  imageWrapper: {
    position: 'relative',
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 100,
  },
  cardImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  defaultBorder: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: AITheme.colors.accent,
    borderRadius: 100,
  },
  circleSvg: {
    position: 'absolute',
    top: -2,
    left: -2,
  },
  tickContainer: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: AITheme.colors.surface,
    borderRadius: 12,
    padding: 2,
  },
  mainInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 18,
    fontFamily: AITheme.fonts.bold,
    color: AITheme.colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: AITheme.colors.textSecondary,
    marginBottom: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  matchButton: {
    marginRight: 8,
    borderRadius: 10,
    overflow: 'hidden',
  },
  matchDetailsButton: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  successButton: {
    backgroundColor: AITheme.colors.success,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 14,
    color: AITheme.colors.textPrimary,
    marginLeft: 6,
    fontFamily: AITheme.fonts.medium,
  },
});

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default AccessList;