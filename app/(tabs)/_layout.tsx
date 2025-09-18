import React from "react";
import { Tabs } from "expo-router";
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from "@/context/auth-context";
import { Platform } from 'react-native';
import Colors from "@/constants/colors";

export default function TabLayout() {
  const { user, isAnonymous } = useAuth();

  // Allow both authenticated and anonymous users to access tabs
  if (!user && !isAnonymous) {
    return null;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray[400],
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: Colors.gray[200],
          height: 80,
          paddingBottom: Platform.OS === 'ios' ? 28 : 12,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
          marginTop: 4,
          fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
        },
        tabBarIconStyle: {
          marginTop: 6,
        },
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.gray[200],
          backgroundColor: '#FFFFFF',
        },
        headerShown: true,
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '700',
          fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
          color: Colors.gray[800],
        },
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="home" size={24} color={color} solid />
          ),
        }}
      />
      <Tabs.Screen
        name="ai-assistant"
        options={{
          title: "AI Assistant",
          tabBarLabel: "Assistant",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="robot" size={24} color={color} solid />
          ),
        }}
      />
      <Tabs.Screen
        name="track"
        options={{
          title: "Track Progress",
          tabBarLabel: "Track",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="chart-line" size={24} color={color} solid />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: "Learn",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="book-reader" size={24} color={color} solid />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="user-circle" size={24} color={color} solid />
          ),
        }}
      />
    </Tabs>
  );
}