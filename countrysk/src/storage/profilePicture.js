import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";

export async function saveProfilePicture(uri, uid) {
    const destination = `${FileSystem.documentDirectory}profile_${uid}_${Date.now()}.jpg`;

    await FileSystem.copyAsync({
        from: uri,
        to: destination,
    });

    const previous = await getProfilePicture(uid);

    await AsyncStorage.setItem(`profile_picture_${uid}`, destination);

    if (previous) {
        await FileSystem.deleteAsync(previous, { idempotent: true });
    }

    return destination;
}

export async function getProfilePicture(uid) {
    return await AsyncStorage.getItem(`profile_picture_${uid}`);
}