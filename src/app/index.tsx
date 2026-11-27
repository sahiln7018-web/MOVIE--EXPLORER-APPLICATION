
import { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";

import { router } from "expo-router";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      Alert.alert("Success", "Login successful");

      router.replace("/home" as any);

    } catch (error) {

      Alert.alert("Login Failed", "Invalid email or password");

    }
  };

  return (

    <View style={styles.container}>

      <Text variant="headlineLarge">
        🎬 Movie Explorer
      </Text>

      <Text variant="bodyMedium">
        Login to explore your favourite movies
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
        onPress={login}
      >
        Login
      </Button>

      <Button
        onPress={() => router.push("/register" as any)}
      >
        Create New Account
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
