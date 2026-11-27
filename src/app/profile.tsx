
import { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

import { Button, Card, Text } from "react-native-paper";

import { auth, db } from "../../lib/firebase";

import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { router } from "expo-router";

export default function Profile() {

  const [email, setEmail] = useState("");

  useEffect(() => {

    const getProfile = async () => {

      const user = auth.currentUser;

      if (user) {

        const result = await getDoc(
          doc(db, "users", user.uid)
        );

        if (result.exists()) {
          setEmail(result.data().email);
        }

      }

    };

    getProfile();

  }, []);

  const logout = async () => {

    try {

      await signOut(auth);

      Alert.alert("Success", "Logged out successfully");

      router.replace("/" as any);

    } catch (error) {

      Alert.alert("Error", "Logout failed");

    }

  };

  return (

    <View style={styles.container}>

      <Text variant="headlineLarge">
        My Profile
      </Text>

      <Text variant="bodyMedium">
        Welcome to Movie Explorer!
      </Text>

      <Card style={styles.card}>

        <Card.Content>

          <Text variant="titleMedium">
            Registered Email
          </Text>

          <Text variant="bodyLarge">
            {email}
          </Text>

        </Card.Content>

      </Card>

      <Button
        mode="contained"
        onPress={logout}
      >
        Logout
      </Button>

      <Button
        onPress={() => router.replace("/home" as any)}
      >
        Back to Home
      </Button>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    gap: 20
  },

  card: {
    padding: 10
  }

});

