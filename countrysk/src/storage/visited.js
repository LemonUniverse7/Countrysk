import AsyncStorage from "@react-native-async-storage/async-storage";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";

// ---------- local ----------

async function getLocal() {
  const text = await AsyncStorage.getItem("visited");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

async function saveLocal(list) {
  await AsyncStorage.setItem("visited", JSON.stringify(list));
}


// ---------- bdd ----------

async function getRemote(user) {
  const snap = await getDoc(doc(db, "users", user.uid));

  if (snap.exists()) {
    return snap.data().visitedCountries || [];
  }
  return [];
}

async function saveRemote(user, list) {
  await setDoc(
    doc(db, "users", user.uid),
    { visitedCountries: list },
    { merge: true }
  );
}


export async function getVisited() {
  const local = await getLocal();
  const user = auth.currentUser;

  // pas co -> local
  if (!user) {
    return local;
  }

  try {
    const remote = await getRemote(user);

    // MERGE local -> to ce qui manque
    const merged = [...local];
    for (const code of remote) {
      if (!merged.includes(code)) {
        merged.push(code);
      }
    }

    await saveLocal(merged);
    await saveRemote(user, merged);
    return merged;
  } catch (error) {
    console.log("Sync impossible", error);
    return local;
  }
}

export async function addVisited(code) {
  const list = await getVisited();

  if (list.includes(code)) {
    return "exists";
  }

  list.push(code);
  await saveLocal(list);

  const user = auth.currentUser;
  if (user) {
    try {
      await saveRemote(user, list);
    } catch (error) {
      console.log("ajout impossible", error);
    }
  }

  return "added";
}

export async function removeVisited(code) {
  const list = await getVisited();
  const newList = list.filter((c) => c !== code);

  await saveLocal(newList);

  const user = auth.currentUser;
  if (user) {
    try {
      await saveRemote(user, newList);
    } catch (error) {
      console.log("delete impossible", error);
    }
  }

  return true;
}

export async function clearVisited() {
    await AsyncStorage.removeItem("visited");
}