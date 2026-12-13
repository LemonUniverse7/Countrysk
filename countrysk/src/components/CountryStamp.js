import { Pressable, Text, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function CountryStamp({ country }) {
  const capital = country.capitals?.[0]?.name;
  const router = useRouter();

  const openDetails = () => {
    router.push(`/country/${country.codes.alpha_2}`);
  };

  return (
    <Pressable style={styles.stamp} onPress={openDetails}>
      <Image
        source={{ uri: country.flag.url_png }}
        style={styles.flag}
        resizeMode="contain"
      />
      <Text style={styles.name}>{country.names.common.toUpperCase()}</Text>
      {capital && <Text style={styles.detail}>{capital}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stamp: {
    flex: 1,
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: "#b22222",
    borderRadius: 10,
    padding: 16,
    margin: 12,
    alignItems: "center",
    transform: [{ rotate: "-3deg" }],
  },
  flag: {
    width: 120,
    height: 80,
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#b22222",
    textAlign: "center",
  },
  detail: {
    fontSize: 14,
    color: "#b22222",
    marginTop: 2,
    textAlign: "center",
  },
});