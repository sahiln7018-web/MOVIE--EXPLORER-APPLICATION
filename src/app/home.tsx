
import { router } from "expo-router";
import { doc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { ActivityIndicator, Button, Card, Text } from "react-native-paper";
import { auth, db } from "../../lib/firebase";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.testingapis.com/api/Movies?limit=15")
      .then(response => {
        if (!response.ok) throw new Error("API failed");
        return response.json();
      })
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        Alert.alert("Error", "Unable to load movies");
        setLoading(false);
      });
  }, []);

  const addToWatchlist = async (movie: any) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "Please login first");
        return;
      }

      await setDoc(
        doc(db, "users", user.uid, "watchlist", String(movie.id)),
        {
          title: movie.title,
          year: movie.year || "Not available"
        }
      );

      Alert.alert("Success", "Movie added to Watchlist!");
    } catch (error) {
      console.log("Watchlist Error:", error);
      Alert.alert("Error", "Could not save movie");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineLarge">🎬 Movie Explorer</Text>
      <Text variant="bodyLarge">Discover Movies</Text>

      <Button
        mode="contained"
        onPress={() => router.push("/watchlist" as any)}
        style={styles.button}
      >
        ❤️ My Watchlist
      </Button>

      {loading && <ActivityIndicator animating={true} />}

      {movies.map(movie => (
        <Card key={movie.id} style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge">{movie.title}</Text>
            <Text>Year: {movie.year || "Not available"}</Text>

            <Button
              mode="contained"
              onPress={() => addToWatchlist(movie)}
              style={styles.button}
            >
              + Add to Watchlist
            </Button>
          </Card.Content>
        </Card>
      ))}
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
    marginVertical: 10
  }
});
