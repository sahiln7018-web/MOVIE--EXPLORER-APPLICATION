
import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";

export default function Layout() {
  return (
    <PaperProvider>
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ title: "Login" }} />
        <Stack.Screen name="register" options={{ title: "Registration" }} />
        <Stack.Screen name="home" options={{ title: "Movie Explorer" }} />
        <Stack.Screen name="profile" options={{ title: "My Profile" }} />
        <Stack.Screen name="watchlist" options={{ title: "My Watchlist" }} />
      </Stack>
    </PaperProvider>
  );
}
