import { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  ActivityIndicator,
  View,
  Text,
  Pressable,
  Image,
} from "react-native";
import { useFocusEffect } from "expo-router";

import CountryStamp from "../../components/CountryStamp";
import { auth, db } from "../../../firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import Profile from "../../components/Profile";
import PressableContent from "../../components/PressableContent";
import { getCountry } from "../../storage/countryCache";
import { getVisited } from "../../storage/visited";
import { MAIN_COLOR } from "../../../assets/styleConst";
import * as FileSystem from "expo-file-system/legacy";

export default function Passport() {
  const [countries, setCountries] = useState([]);
  const [visited, setVisited] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIsProfile, setCurrentIsProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [image, setImage] = useState(null);

  useFocusEffect(
    useCallback(() => {
      const loadCountries = async () => {
        try {
          const codes = await getVisited();
          setVisited(codes);

          const list = [];

          for (const code of codes) {
            try {
              const country = await getCountry(code);
              if (country) {
                list.push(country);
              }
            } catch (error) {
              console.log("Erreur pour", code, error);
            }
          }

          setCountries(list);
        } catch (error) {
          console.log("Erreur chargement pays", error);
        } finally {
          setLoading(false);
        }
      };

      loadCountries();
    }, [user]),
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (!firebaseUser) {
        setUsername("");
        setImage(null);
        return;
      }

      try {
        const userRef = doc(db, "users", firebaseUser.uid);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
          const data = userDoc.data();

          setUsername(data.username || "");

          const imageUri = data.imageUri;

          if (imageUri) {
            const fileInfo = await FileSystem.getInfoAsync(imageUri); // Summoned in case the image was either deleted, moved, renamed or if we log in from another device

            if (fileInfo.exists) {
              setImage(imageUri);
            } else {
              await setDoc(userRef, { imageUri: "" }, { merge: true });
              setImage(null);
            }
          } else {
            setImage(null);
          }
        }
      } catch (error) {
        console.error("Error loading user profile:", error);
      }
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={MAIN_COLOR} />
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
      <Text style={styles.title}>My Passport</Text>
      {!user ? (
        <Pressable onPress={() => setCurrentIsProfile(true)}>
          <PressableContent title="Sign In" category="main" />
        </Pressable>
      ) : (
        <Pressable
          style={({ pressed }) => [
            styles.profileContainer,
            { opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => setCurrentIsProfile(true)}
        >
          <Image
            source={
              image
                ? { uri: image }
                : require("../../../assets/images/Portrait_Placeholder.png")
            }
            style={styles.image}
            resizeMode="contain"
          />
        </Pressable>
      )}
      {username != "" ? <Text style={styles.loginText}>{username}</Text> : null}
      <Text style={styles.counter}>{visited.length} / 195 visited countries</Text>

      <FlatList
        data={countries}
        keyExtractor={(item) => item.uuid}
        renderItem={({ item }) => <CountryStamp country={item} />}
        numColumns={2}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No visited countries yet, start exploring!</Text>
        }
      />
    </View>
  );
}

const styles = {
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F0E6",
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 4,
    marginTop: 24,
    marginBottom: 24,
  },
  counter: {
    alignSelf: "center",
    backgroundColor: "#f0e3e3",
    color: MAIN_COLOR,
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 32,
  },
  profileContainer: {
    alignSelf: "center",
    marginBottom: 4,
    padding: 4,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: MAIN_COLOR,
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
    color: MAIN_COLOR,
    marginTop: 12,
    marginBottom: 4,
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    color: "#888",
    fontSize: 16,
  },
};
