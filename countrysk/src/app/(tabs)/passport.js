  import { useEffect, useState } from "react";
  import { FlatList, ActivityIndicator, View, Text, StyleSheet, Pressable, Image } from "react-native";

  import { fetchCountries } from "../api/fetchCountries";
  import CountryStamp from "../../components/CountryStamp";
  import { auth } from "../../../firebaseConfig";
  import { onAuthStateChanged } from "firebase/auth";
  import Profile from "../../components/Profile";

  const VISITED = ["Taiwan", "France", "Autriche", "Belgique", "Corée du Sud"];

  export default function Passport() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentIsProfile, setCurrentIsProfile] = useState(false);
    const [user, setUser] = useState(null);
    const [username, setUsername] = useState("");

    useEffect(() => {
      const loadCountries = async () => {
        const list = [];

        for (const name of VISITED) {
          try {
            const result = await fetchCountries(name);
            const country = result.data.objects[0];
            if (country) {
              list.push(country)
            }
          } catch (error) {
            console.log("Erreur pour", name, error);
          }
        }

        setCountries(list);
        setLoading(false);
      };

      loadCountries();
    }, []);

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser);
      });

      return unsubscribe;
    }, []);

    if (loading) {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#b22222" />
        </View>
      );
    }

    if (currentIsProfile) {
      return (
        <Profile setCurrentIsProfile={setCurrentIsProfile} currentUser={user} currentUsername={username} setCurrentUsername={setUsername} />
      );
    }

    return (


      <View style={styles.container}>
        <Pressable onPress={() => setCurrentIsProfile(true)}>
          {!user ? (
            <Text>Se connecter</Text>
          ) : (
            <Image source={require('../../../assets/images/Portrait_Placeholder.png')} style={styles.image} />
          )}
        </Pressable>
        {username != "" ? (
          <Text>Bienvenue, {username}!</Text>
        ) : (
          <Text>Bienvenue!</Text>
        )}
        <Text style={styles.title}>Mon Passeport</Text>
        <Text style={styles.counter}>
          {VISITED.length} / 195 pays visités
        </Text>


        <FlatList
          data={countries}
          keyExtractor={(item) => item.uuid}
          renderItem={({ item }) => <CountryStamp country={item} />}
          numColumns={2}
        />

      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    title: {
      fontSize: 28,
      fontWeight: "bold",
      textAlign: "center",
      letterSpacing: 4,
      marginVertical: 20,
    },
    counter: {
      textAlign: "center",
      fontSize: 16,
      color: "b22222",
      marginBottom: 10,
    },
    image: {
      width: 150,
      height: 150,
      borderRadius: 75,
      marginBottom: 20,
    }

  });