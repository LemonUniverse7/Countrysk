import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchCountryByCode } from "../app/api/fetchCountries";

const PREFIX = "country:";
const memory = {};

export async function getCountry(code) {
  
  // si le pays est déjà en mémoire, on le retourne
  if (memory[code]) {
    return memory[code];
  }
  
  // Sinon, on regarde si le pays est en cache
  const text = await AsyncStorage.getItem(PREFIX + code);
  if (text !== null) { // Si le pays est en cache
    const saved = JSON.parse(text);
    memory[code] = saved;
    return saved;
  }

  //  Si pas en cache -> API
  const result = await fetchCountryByCode(code);
  const country = result.data.objects[0];

  if (country) {
    memory[code] = country;
    await AsyncStorage.setItem(PREFIX + code, JSON.stringify(country));
  }

  return country;
}