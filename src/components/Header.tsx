import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme as AITheme } from '../helpers/theam';


interface HeaderProps {
  title: string;
  leftIcon?: string; // Icon name from Ionicons (e.g., 'arrow-back')
  rightIcon?: string; // Icon name from Ionicons (e.g., 'settings-outline')
  onLeftPress?: () => void; // Callback for left button
  onRightPress?: () => void; // Callback for right button
  leftIconColor?: string; // Optional override for left icon color
  rightIconColor?: string; // Optional override for right icon color
}

const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  leftIconColor = AITheme.colors.primary,
  rightIconColor = AITheme.colors.primary,
}) => {
  return (
    <LinearGradient
      colors={AITheme.colors.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.innerContainer}>
          {leftIcon && (
            <TouchableOpacity
              style={styles.button}
              onPress={onLeftPress}
              activeOpacity={0.7}
            >
              <Ionicons name={leftIcon} size={28} color={leftIconColor} />
            </TouchableOpacity>
          )}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {rightIcon && (
            <TouchableOpacity
              style={styles.button}
              onPress={onRightPress}
              activeOpacity={0.7}
            >
              <Ionicons name={rightIcon} size={28} color={rightIconColor} />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'transparent', // Ensure no background color adds padding
  },
  container: {
    backgroundColor: AITheme.colors.surface, // Fallback for gradient
    paddingTop: 0, // Remove top padding to minimize gap
    paddingBottom: Platform.OS === 'ios' ? 8 : 12, // Reduced padding for tighter look
    paddingHorizontal: 16,
    shadowColor: AITheme.shadow.soft.shadowColor,
    shadowOpacity: AITheme.shadow.soft.shadowOpacity,
    shadowRadius: AITheme.shadow.soft.shadowRadius,
    shadowOffset: AITheme.shadow.soft.shadowOffset,
    elevation: AITheme.shadow.soft.elevation,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48, // Ensure consistent height
  },
  title: {
    fontSize: 20,
    fontFamily: AITheme.fonts.bold,
    color: AITheme.colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  button: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: AITheme.colors.surface + '33', // 20% opacity
  },
});

export default Header;