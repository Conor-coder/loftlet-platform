import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/constants/colors";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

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

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            fontWeight: "600",
          },
          headerBackTitle: "Back",
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="listing/[id]" 
          options={{ 
            title: "Listing Details",
            headerTitleAlign: "center",
          }} 
        />
        <Stack.Screen 
          name="auth/login" 
          options={{ 
            title: "Log In",
            headerTitleAlign: "center",
            presentation: "modal",
          }} 
        />
        <Stack.Screen 
          name="auth/signup" 
          options={{ 
            title: "Sign Up",
            headerTitleAlign: "center",
            presentation: "modal",
          }} 
        />
        <Stack.Screen 
          name="messages/[id]" 
          options={{ 
            title: "Conversation",
            headerTitleAlign: "center",
          }} 
        />
        <Stack.Screen 
          name="bookings/[id]" 
          options={{ 
            title: "Booking Details",
            headerTitleAlign: "center",
          }} 
        />
        <Stack.Screen 
          name="create-listing" 
          options={{ 
            title: "Create Listing",
            headerTitleAlign: "center",
          }} 
        />
        <Stack.Screen 
          name="settings" 
          options={{ 
            title: "Settings",
            headerTitleAlign: "center",
          }} 
        />
        <Stack.Screen 
          name="edit-profile" 
          options={{ 
            title: "Edit Profile",
            headerTitleAlign: "center",
          }} 
        />
      </Stack>
    </>
  );
}