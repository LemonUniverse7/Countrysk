import { View, Text, Button, TextInput, Image, Pressable, Alert } from "react-native";
import { auth, db } from "../../../firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useState } from "react";
import * as ImagePicker from 'expo-image-picker';

export default function Passport() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState(null);
    const [image, setImage] = useState(null);
    const [pageState, setPageState] = useState("signIn");
    const [username, setUsername] = useState("");
    const [profileUsername, setProfileUsername] = useState("");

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
            setProfileUsername(username);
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
                setProfileUsername(userDoc.data().username);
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
        try {
            Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Sign Out', onPress: async () => {
                        await auth.signOut().then(() => {
                            setUser(null);
                            setEmail("");
                            setPassword("");
                        });
                    }
                }
            ]
            );
        } catch (error) {
            const errorCode = error.code;
            const errorMessage = error.message;
            Alert.alert('Error', errorMessage);
        }
    }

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
                </View>
            );
        }
    }

    return (
        <View style={styles.container}>
            <Pressable onPress={() => pickImage()}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.image} />
                ) : (
                    <Image source={require('../../../assets/images/Portrait_Placeholder.png')} style={styles.image} />
                )}
            </Pressable>
            <Text>Welcome, {profileUsername}!</Text>
            <Button title="Sign Out" onPress={handleSignOut} />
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