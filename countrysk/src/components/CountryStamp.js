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
        resizeMode="cover"
      />
      <Text style={styles.name}>{country.names.common.toUpperCase()}</Text>
      {capital && <Text style={styles.detail}>{capital}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stamp: {
    flex: 1,
    maxWidth: "50%",
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: "#b22222",
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    padding: 16,
    margin: 12,
    alignItems: "center",
    transform: [{ rotate: "-3deg" }],
  },
  flag: {
    width: 110,
    height: 70,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: "#b22222",
    letterSpacing: 1.5,
    textAlign: "center",
  },
  detail: {
    fontSize: 12,
    color: "#b22222",
    opacity: 0.65,
    marginTop: 5,
    textAlign: "center",
  },
});