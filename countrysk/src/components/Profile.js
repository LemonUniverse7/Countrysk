import { View, Text, Button, TextInput, Image, Pressable, Alert, ActivityIndicator } from "react-native";
import { auth, db } from "../../firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useState, useEffect } from "react";
import * as ImagePicker from 'expo-image-picker';

export default function Profile({ setCurrentIsProfile, currentUser, currentUsername, setCurrentUsername }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [image, setImage] = useState(null);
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

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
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
                        await signOut(auth).then(() => {
                            setUser(null);
                            setEmail("");
                            setPassword("");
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
                    <Text>Please sign up or sign in to continue.</Text>
                    <TextInput
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <TextInput
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <Button title="Sign Up" onPress={() => setPageState("signUp")} />
                    <Button title="Log in" onPress={handleSignIn} />
                    <Button title="Back to Passport" onPress={() => setCurrentIsProfile(false)} />
                </View>
            );
        }
        else if (pageState === "signUp") {
            return (
                <View style={styles.container}>
                    <Text>Please sign up or sign in to continue.</Text>
                    <TextInput
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                    />
                    <TextInput
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <TextInput
                        placeholder="Username"
                        value={username}
                        onChangeText={setUsername}
                    />
                    <Button title="Sign In" onPress={() => setPageState("signIn")} />
                    <Button title="Register" onPress={handleSignUp} />
                    <Button title="Back to Passport" onPress={() => setCurrentIsProfile(false)} />
                </View>
            );
        }
    }

    return (
        <View style={styles.container}>
            {profileLoading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <View>
                    <Pressable onPress={() => pickImage()}>
                        {image ? (
                            <Image source={{ uri: image }} style={styles.image} />
                        ) : (
                            <Image source={require('../../assets/images/Portrait_Placeholder.png')} style={styles.image} />
                        )}
                    </Pressable>
                    <Text>Welcome, {currentUsername}!</Text>
                    <Button title="Sign Out" onPress={handleSignOut} />
                    <Button title="Back to Passport" onPress={() => setCurrentIsProfile(false)} />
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
    },
    image: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 20,
    },
};