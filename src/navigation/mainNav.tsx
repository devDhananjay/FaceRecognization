import React from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AccessListScreen from '../screens/AccessListScreen';
import AddFace from '../screens/AddFace';
import { theme } from '../helpers/theam';

// Define navigation types
type RootTabParamList = {
  Home: undefined;
  ["Add Face"]: undefined;
};

// Create tab navigator
const Tab = createBottomTabNavigator<RootTabParamList>();

// Custom Animated Gradient Tab Bar
const AnimatedGradientTabBar = ({ state, descriptors, navigation }: any) => {
  return (
    <LinearGradient
      colors={theme.colors.gradient} // Use theme gradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientContainer}
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const iconName =
          route.name === 'Home'
            ? 'home-outline'
            : 'person-add-outline';

        const color = isFocused ? theme.colors.primary : theme.colors.textSecondary;
        const scale = new Animated.Value(isFocused ? 1.2 : 1);

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }

          Animated.spring(scale, {
            toValue: 1.2,
            useNativeDriver: true,
          }).start(() =>
            Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
          );
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.tabItem}
          >
            <Animated.View style={{ transform: [{ scale }] }}>
              <Ionicons name={iconName} size={26} color={color} />
            </Animated.View>
            <Text style={[styles.label, { color }]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </LinearGradient>
  );
};

// App Navigation
export default function Main() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
        }}
        tabBar={(props) => <AnimatedGradientTabBar {...props} />}
      >
        <Tab.Screen name="Home" component={AccessListScreen} />
        {/* <Tab.Screen name="Add Face" component={AddFace} /> */}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  gradientContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'ios' ? 18 : 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: theme.shadow.soft.elevation,
    shadowColor: theme.shadow.soft.shadowColor,
    shadowOpacity: theme.shadow.soft.shadowOpacity,
    shadowOffset: theme.shadow.soft.shadowOffset,
    shadowRadius: theme.shadow.soft.shadowRadius,
    backgroundColor: theme.colors.surface, // Fallback background
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    marginTop: 3,
    fontFamily: theme.fonts.medium,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: theme.colors.textSecondary, // Default color, overridden by focused state
  },
});