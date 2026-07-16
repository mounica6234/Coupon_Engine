/**
 * Main App Component
 */
import React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CouponListScreen from './src/screens/CouponListScreen';
import CouponDetailScreen from './src/screens/CouponDetailScreen';
import CouponValidatorScreen from './src/screens/CouponValidatorScreen';
import AppliedCouponsScreen from './src/screens/AppliedCouponsScreen';
import { AppliedCouponsProvider } from './src/services/AppliedCouponsContext';
import { colors } from './src/theme';

/**
 * Browse Stack - Contains Coupon List and Detail screens
 */
const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

const BrowseStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 18,
          color: colors.text,
        },
      }}
    >
      <Stack.Screen
        name="CouponListScreen"
        component={CouponListScreen}
        options={{ title: 'Browse Coupons' }}
      />
      <Stack.Screen
        name="CouponDetail"
        component={CouponDetailScreen}
        options={{ title: 'Coupon Details' }}
      />
    </Stack.Navigator>
  );
};

/**
 * Main App Navigation Structure
 */
const SidebarLayout = () => {
  const SidebarButton = ({ label, icon, screen }) => (
    <TouchableOpacity
      onPress={() => navigationRef.current?.navigate(screen)}
      style={styles.sidebarButton}
      activeOpacity={0.85}
    >
      <Text style={styles.sidebarIcon}>{icon}</Text>
      <Text style={styles.sidebarLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.shell}>
      <View style={styles.sidebar}>
        <Text style={styles.sidebarTitle}>Coupons</Text>
        <SidebarButton label="Browse" icon="▤" screen="Browse" />
        <SidebarButton label="Validate" icon="✓" screen="Validate" />
        <SidebarButton label="Applied" icon="◆" screen="Applied" />
      </View>

      <View style={styles.content}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Browse" component={BrowseStack} />
          <Stack.Screen name="Validate" component={CouponValidatorScreen} />
          <Stack.Screen name="Applied" component={AppliedCouponsScreen} />
        </Stack.Navigator>
      </View>
    </View>
  );
};

const TabIcon = ({ label, color }) => (
  <Text style={{ color, fontSize: 20, fontWeight: '900' }}>{label}</Text>
);

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background,
  },
  sidebar: {
    width: 116,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingTop: 24,
    paddingHorizontal: 10,
  },
  sidebarTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 14,
    textAlign: 'center',
  },
  sidebarButton: {
    minHeight: 72,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    backgroundColor: colors.background,
  },
  sidebarIcon: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: '900',
  },
  sidebarLabel: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: '800',
    marginTop: 6,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
});

/**
 * Main App Component
 */

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppliedCouponsProvider>
        <NavigationContainer ref={navigationRef}>
          <SidebarLayout />
        </NavigationContainer>
      </AppliedCouponsProvider>
    </GestureHandlerRootView>
  );
}
