// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import RingkasanMatkulScreen from './screens/RingkasanMatkulScreen';
import DaftarPertemuanScreen from './screens/DaftarPertemuanScreen';
import JadwalPerHariScreen from './screens/JadwalPerHariScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#111827',
          tabBarInactiveTintColor: '#9CA3AF',
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Ringkasan') {
              iconName = 'book-outline';
            } else if (route.name === 'Pertemuan') {
              iconName = 'list-outline';
            } else if (route.name === 'Jadwal') {
              iconName = 'calendar-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanMatkulScreen}
          options={{ title: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{ title: 'Pertemuan' }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalPerHariScreen}
          options={{ title: 'Jadwal' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
