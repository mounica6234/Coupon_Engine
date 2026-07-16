/**
 * Navigation Setup using React Navigation
 */
import React from 'react';
import { Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CouponListScreen from '../screens/CouponListScreen';
import CouponDetailScreen from '../screens/CouponDetailScreen';
import CouponValidatorScreen from '../screens/CouponValidatorScreen';
import AppliedCouponsScreen from '../screens/AppliedCouponsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Browse Stack - Contains Coupon List and Detail screens
 */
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
 * Main Navigation - Bottom Tabs
 */
export const NavigationContainer = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 64,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
          marginTop: 4,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.faint,
      }}
    >
      <Tab.Screen
        name="Browse"
        component={BrowseStack}
        options={{
          tabBarLabel: 'Browse',
          tabBarIcon: ({ color }) => (
            <Icon name="▤" size={20} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Validate"
        component={CouponValidatorScreen}
        options={{
          tabBarLabel: 'Validator',
          tabBarIcon: ({ color }) => (
            <Icon name="✓" size={20} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AppliedCoupons"
        component={AppliedCouponsScreen}
        options={{
          tabBarLabel: 'Applied',
          tabBarIcon: ({ color }) => (
            <Icon name="◆" size={20} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const Icon = ({ name, size, color }) => (
  <Text style={{ fontSize: size, color, fontWeight: '900' }}>
    {name}
  </Text>
);
