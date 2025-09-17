import React from "react";
import { Tabs } from "expo-router";
import { Home, MessageCircle, PieChart, User, BookOpen } from "lucide-react-native";
import { useAuth } from "@/context/auth-context";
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
          height: 70, // Taller tab bar for easier tapping for seniors
          paddingBottom: 10, // More padding at the bottom
          paddingTop: 6, // More padding at the top
        },
        tabBarLabelStyle: {
          fontSize: 14, // Larger font for better readability for seniors
          fontWeight: '500', // Slightly bolder for better visibility
          marginTop: 4, // More space between icon and label
        },
        tabBarIconStyle: {
          marginTop: 4, // Move icons up slightly
        },
        headerShown: true,
        headerTitleStyle: {
          fontSize: 22, // Larger header title for seniors
          fontWeight: '600',
        },
        headerTitleAlign: 'center', // Center align the header title
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home size={28} color={color} />, // Larger icons for seniors
        }}
      />
      <Tabs.Screen
        name="ai-assistant"
        options={{
          title: "AI Assistant",
          tabBarLabel: "Assistant",
          tabBarIcon: ({ color, size }) => <MessageCircle size={28} color={color} />, // Larger icons for seniors
        }}
      />
      <Tabs.Screen
        name="track"
        options={{
          title: "Track Progress",
          tabBarLabel: "Track",
          tabBarIcon: ({ color, size }) => <PieChart size={28} color={color} />, // Larger icons for seniors
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: "Learn",
          tabBarIcon: ({ color, size }) => <BookOpen size={28} color={color} />, // Larger icons for seniors
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User size={28} color={color} />, // Larger icons for seniors
        }}
      />
    </Tabs>
  );
}