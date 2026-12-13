import { useEffect, useState } from "react";
import { FlatList, ActivityIndicator, View, Text, StyleSheet, Pressable, Image } from "react-native";

import { fetchCountryByCode } from "../api/fetchCountries";
import CountryStamp from "../../components/CountryStamp";
import { auth } from "../../../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import Profile from "../../components/Profile";
import PressableContent from "../../components/PressableContent";

const VISITED = ["TW", "FR", "AT", "BE", "KR"];

export default function Passport() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIsProfile, setCurrentIsProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    const loadCountries = async () => {
      const list = [];

      for (const code of VISITED) {
        try {
          const result = await fetchCountryByCode(code);
          const country = result.data.objects[0];
          if (country) {
            list.push(country);
          }
        } catch (error) {
          console.log("Erreur pour", code, error);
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
      <Profile
        setCurrentIsProfile={setCurrentIsProfile}
        currentUser={user}
        currentUsername={username}
        setCurrentUsername={setUsername}
        image={image}
        setImage={setImage}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon Passeport</Text>
      {!user ? (
        <Pressable onPress={() => setCurrentIsProfile(true)}>
          <PressableContent title="Se connecter" category="main" />
        </Pressable>
      ) : (
        <Pressable
          style={({ pressed }) => [
            styles.profileContainer,
            { opacity: pressed ? 0.7 : 1 }
          ]}
          onPress={() => setCurrentIsProfile(true)}
        >
          <Image
            source={image ? { uri: image } : require("../../../assets/images/Portrait_Placeholder.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </Pressable>
      )}
      {username != "" ? (
        <Text style={styles.loginText}>{username}</Text>
      ) : null}
      <Text style={styles.counter}>{VISITED.length} / 195 pays visités</Text>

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
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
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
    color: "#b22222",
    marginBottom: 10,
  },
  profileContainer: {
    alignSelf: "center",
    padding: 4,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#b22222",
    backgroundColor: "#e1e0d7",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  loginText: {
    textAlign: "center",
    fontSize: 18,
    color: "#b22222",
    marginBottom: 10,
    fontWeight: "bold",
  },
});