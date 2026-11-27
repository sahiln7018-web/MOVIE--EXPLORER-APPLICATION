
import { router } from "expo-router";
import {
    collection,
    deleteDoc,
    doc,
    getDocs
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { ActivityIndicator, Button, Card, Text } from "react-native-paper";
import { auth, db } from "../../lib/firebase";

export default function Watchlist() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWatchlist = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        router.replace("/" as any);
        return;
      }

      const snapshot = await getDocs(
        collection(db, "users", user.uid, "watchlist")
      );

      const savedMovies = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      }));

      setMovies(savedMovies);
    } catch (error) {
      console.log("Watchlist Error:", error);
      Alert.alert("Error", "Could not load watchlist");
    } finally {
      setLoading(false);
    }
  };

  const removeMovie = async (movieId: string) => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      await deleteDoc(
        doc(db, "users", user.uid, "watchlist", movieId)
      );

      loadWatchlist();
    } catch (error) {
      Alert.alert("Error", "Could not remove movie");
    }
  };

  useEffect(() => {
    loadWatchlist();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineLarge">❤️ My Watchlist</Text>

      {loading && <ActivityIndicator animating={true} />}

      {!loading && movies.length === 0 && (
        <Text>No movies saved yet. Add movies from Home!</Text>
      )}

      {movies.map(movie => (
        <Card key={movie.id} style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge">{movie.title}</Text>
            <Text>Year: {movie.year || "Not available"}</Text>
            <Button
              mode="outlined"
              textColor="red"
              onPress={() => removeMovie(movie.id)}
            >
              Remove
            </Button>
          </Card.Content>
        </Card>
      ))}

      <Button
        mode="contained"
        onPress={() => router.push("/home" as any)}
        style={styles.button}
      >
        Back to Movies
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  card: {
    marginVertical: 8
  },
  button: {
    marginVertical: 20
  }
});
