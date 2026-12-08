import { Pressable, Text, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function CountryStamp({ country }) {
  const capital = country.capitals[0].name;
  const router = useRouter();

  const openDetails = () => {
    router.push(`/country/${country.names.common}`);
  };

  return (
    <Pressable style={styles.stamp} onPress={openDetails}>
      <Image source={{ uri: country.flag.url_png }} style={styles.flag} />
      <Text style={styles.name}>{country.names.common.toUpperCase()}</Text>
      {capital && <Text style={styles.detail}>{capital}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stamp: {
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: "#b22222",
    borderRadius: 10,
    padding: 20,
    margin: 20,
    alignItems: "center",
    transform: [{ rotate: "-3deg" }],
  },
  flag: {
    width: 120,
    height: 80,
    marginBottom: 8,
    sizeContain: "cover",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#b22222",
  },
  
});