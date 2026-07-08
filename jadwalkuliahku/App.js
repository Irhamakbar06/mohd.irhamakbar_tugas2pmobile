// App.js
// Entry point aplikasi JadwalKuliahKu - Bottom Tab Navigation

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { SummaryScreen, MeetingScreen, ScheduleScreen } from './screens';
import { colors } from './styles';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
            tabBarActiveTintColor: colors.secondary,
            tabBarInactiveTintColor: colors.textSecondary,
            tabBarStyle: { backgroundColor: colors.card },
            tabBarIcon: ({ color, size, focused }) => {
              let iconName;
              if (route.name === 'Ringkasan') {
                iconName = focused ? 'book' : 'book-outline';
              } else if (route.name === 'Pertemuan') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Jadwal') {
                iconName = focused ? 'time' : 'time-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="Ringkasan"
            component={SummaryScreen}
            options={{ title: 'Ringkasan Kuliah' }}
          />
          <Tab.Screen
            name="Pertemuan"
            component={MeetingScreen}
            options={{ title: 'Daftar Pertemuan' }}
          />
          <Tab.Screen
            name="Jadwal"
            component={ScheduleScreen}
            options={{ title: 'Jadwal per Hari' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}