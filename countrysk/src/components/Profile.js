import { View, Text, TextInput, Image, Pressable, Alert, ActivityIndicator } from "react-native";
import { auth, db } from "../../firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { useState, useEffect } from "react";
import * as ImagePicker from 'expo-image-picker';
import PressableContent from "./PressableContent";
import { MAIN_COLOR } from "../../assets/styleConst";
import { saveProfilePicture } from "../storage/profilePicture";
import { clearVisited } from "../storage/visited";

export default function Profile({ setCurrentIsProfile, currentUser, currentUsername, setCurrentUsername, image, setImage }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [pageState, setPageState] = useState("signIn");
    const [username, setUsername] = useState("");
    const [user, setUser] = useState(currentUser);
    const [profileLoading, setProfileLoading] = useState(true);


    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert('Permission required', 'Permission to access the media library is required.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1
        });

        if (!result.canceled) {
            try {
                const uri = await saveProfilePicture(result.assets[0].uri, user.uid);

                await updateDoc(doc(db, "users", user.uid), {
                    imageUri: uri
                });

                setImage(uri);

            } catch (error) {
                console.error("Error saving profile picture:", error);
                Alert.alert("Error", "Unable to save profile picture.");
            }
        }
    };

    async function handleSignUp() {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            await setDoc(doc(db, "users", user.uid), {
                id: user.uid,
                email: user.email,
                username: username,
                createdAt: new Date(),
                visitedCountries: [],
                imageUri: null,
            });
            setUser(user);
            setCurrentUsername(username);
            setPageState("signedIn");
            setEmail("");
            setPassword("");
            setUsername("");

        } catch (error) {
            const errorCode = error.code;
            const errorMessage = error.message;
            Alert.alert('Error', errorMessage);
        };
    }
    async function handleSignIn() {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            const userDoc = await getDoc(doc(db, "users", user.uid));

            if (userDoc.exists()) {
                setCurrentUsername(userDoc.data().username);
            }
            setUser(user);
            setEmail("");
            setPassword("");
            setUsername("");
        } catch (error) {
            const errorCode = error.code;
            const errorMessage = error.message;
            Alert.alert('Error', errorMessage);
        }
    }

    async function handleSignOut() {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Sign Out', onPress: async () => {
                    try {
                        await clearVisited();
                        await signOut(auth).then(() => {
                            setUser(null);
                            setEmail("");
                            setPassword("");
                            setCurrentUsername("");
                            setImage(null);
                        });
                    } catch (error) {
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        Alert.alert('Error', errorMessage);
                    }

                }

            }
        ]
        );
    }

    useEffect(() => {
        setUser(currentUser);
    }, [currentUser]);

    useEffect(() => {
        const loadProfile = async () => {
            if (!currentUser) {
                setCurrentUsername("");
                setProfileLoading(false);
                return;
            }

            setProfileLoading(true);

            try {
                const userDoc = await getDoc(doc(db, "users", currentUser.uid));

                if (userDoc.exists()) {
                    setCurrentUsername(userDoc.data().username);
                    setImage(userDoc.data().imageUri || null);
                }
            } catch (error) {
                console.error("Error fetching user profile:", error);
            } finally {
                setProfileLoading(false);
            }
        };

        loadProfile();
    }, [currentUser]);

    if (!user) {
        if (pageState === "signIn") {
            return (
                <View style={styles.container}>
                    <Text style={styles.formTitle}>Please sign up or sign in to continue.</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor="#999"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#999"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <Pressable onPress={handleSignIn}>
                        <PressableContent title="Log in" category="main" />
                    </Pressable>
                    <Pressable onPress={() => setPageState("signUp")}>
                        <PressableContent title="Don't have an account? Sign Up" category="secondary" />
                    </Pressable>
                    <Pressable onPress={() => setCurrentIsProfile(false)}>
                        <PressableContent title="Back to Passport" category="secondary" />
                    </Pressable>
                </View>
            );
        }
        else if (pageState === "signUp") {
            return (
                <View style={styles.container}>
                    <Text style={styles.formTitle}>Please sign up or sign in to continue.</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor="#999"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#999"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        placeholderTextColor="#999"
                        value={username}
                        onChangeText={setUsername}
                    />
                    <Pressable onPress={handleSignUp}>
                        <PressableContent title="Register" category="main" />
                    </Pressable>
                    <Pressable onPress={() => setPageState("signIn")}>
                        <PressableContent title="Already have an account? Sign In" category="secondary" />
                    </Pressable>
                    <Pressable onPress={() => setCurrentIsProfile(false)}>
                        <PressableContent title="Back to Passport" category="secondary" />
                    </Pressable>
                </View>
            );
        }
    }

    return (
        <View style={styles.container}>
            {profileLoading ? (
                <ActivityIndicator size="large" color={MAIN_COLOR} />
            ) : (
                <View>
                    <Pressable style={styles.imagePressable} onPress={() => pickImage()}>
                        {image ? (
                            <Image source={{ uri: image }} style={styles.image} />
                        ) : (
                            <Image source={require('../../assets/images/Portrait_Placeholder.png')} style={styles.image} />
                        )}
                    </Pressable>
                    <Text style={styles.formTitle}>Welcome, {currentUsername}!</Text>
                    <Pressable onPress={handleSignOut}>
                        <PressableContent title="Sign Out" category="secondary" />
                    </Pressable>
                    <Pressable onPress={() => setCurrentIsProfile(false)}>
                        <PressableContent title="Back to Passport" category="secondary" />
                    </Pressable>
                </View>
            )}
        </View>
    );
}

const styles = {
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 25,
        backgroundColor: "#f5f3ed",
    },
    formTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: MAIN_COLOR,
        marginBottom: 8,
        textAlign: "center",
    },
    description: {
        fontSize: 15,
        color: "#666",
        marginBottom: 25,
        textAlign: "center",
    },
    input: {
        width: 280,
        height: 50,
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#d2aaa0",
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        color: "#333",
    },
    image: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 20,
        borderWidth: 3,
        borderColor: MAIN_COLOR,
    },
    imagePressable: {
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
};