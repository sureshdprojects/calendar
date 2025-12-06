import { Tabs } from 'expo-router';
import React from 'react';
import { FontAwesome5 } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const primaryColor = '#FF9933';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: primaryColor,
        tabBarInactiveTintColor: '#C0C0C0',
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          height: 80, // Increased height for better touch area
          backgroundColor: 'white',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -5 },
          shadowOpacity: 0.05,
          shadowRadius: 20,
          elevation: 5,
          borderTopWidth: 0,
          paddingBottom: 20, // Adjust for safe area
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: 'Poppins_500Medium',
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="calendar" color={color} />,
        }}
      />
      <Tabs.Screen
        name="festivals"
        options={{
          title: 'Festivals',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="calendar-check" color={color} />,
        }}
      />
      <Tabs.Screen
        name="rashi"
        options={{
          title: 'Rashi',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="star" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bhakti"
        options={{
          title: 'Bhakti',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="music" color={color} />,
        }}
      />
    </Tabs>
  );
}
