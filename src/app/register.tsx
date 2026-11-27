
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import { router } from "expo-router";
import { auth, db } from "../../lib/firebase";

export default function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Please enter all details");
      return;
    }

    try {

      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await setDoc(doc(db, "users", result.user.uid), {
        email: email,
        createdAt: new Date().toISOString()
      });

      Alert.alert("Success", "Account created successfully");

      router.replace("/home" as any);

   } catch (error: any) {
  console.log("REGISTRATION ERROR:", error.code, error.message);
  Alert.alert(
    "Registration Failed",
    error.code + ": " + error.message
  );
}
  };

  return (

    <View style={styles.container}>

      <Text variant="headlineLarge">
        🎬 Create Account
      </Text>

      <Text variant="bodyMedium">
        Register to explore movies
      </Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={register}
      >
        Register
      </Button>

      <Button onPress={() => router.replace("/")}>
        Back to Login
      </Button>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    gap: 15
  },

  input: {
    backgroundColor: "white"
  }

});
