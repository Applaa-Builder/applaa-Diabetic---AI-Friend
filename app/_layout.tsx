import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform } from "react-native";
import { ErrorBoundary } from "./error-boundary";
import { AuthProvider } from "@/context/auth-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { trpc, trpcClient } from "@/lib/trpc";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Create a client for React Query
const queryClient = new QueryClient();

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) {
      console.error(error);
      throw error;
    }
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ErrorBoundary>
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <RootLayoutNav />
          </AuthProvider>
        </QueryClientProvider>
      </trpc.Provider>
    </ErrorBoundary>
  );
}

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="food-analysis" 
        options={{ 
          presentation: "modal",
          headerShown: true,
          title: "Food Analysis"
        }} 
      />
      <Stack.Screen 
        name="medication-details/[id]" 
        options={{ 
          headerShown: true,
          title: "Medication Details"
        }} 
      />
      <Stack.Screen 
        name="reminders" 
        options={{ 
          headerShown: true,
          title: "Reminders",
          presentation: "modal"
        }} 
      />
      <Stack.Screen 
        name="profile/edit" 
        options={{ 
          headerShown: true,
          title: "Edit Profile"
        }} 
      />
      <Stack.Screen 
        name="help/basics" 
        options={{ 
          headerShown: true,
          title: "Help & FAQ"
        }} 
      />
      <Stack.Screen 
        name="help/contact" 
        options={{ 
          headerShown: true,
          title: "Contact Support"
        }} 
      />
    </Stack>
  );
}