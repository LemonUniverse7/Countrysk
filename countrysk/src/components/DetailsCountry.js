import { Text, Image, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";

export default function DetailsCountry({ country }) {
  const capital = country.capitals[0].name;
  const description = country.descriptions.long;
  const population = country.population;
  const flagUrl = country.flag.url_png;
  const countryName = country.names.common;
  const languages = country.languages.map((l) => l.name).join(", ");
  const government = country.government_type;
  const continent = country.continents.map((c) => c.name).join(", ");
  

  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.stamp}>
        {flagUrl && <Image source={{ uri: flagUrl }} style={styles.flag} />}
        
        {countryName && (
          <Text style={styles.name}>{countryName.toUpperCase()}</Text>
        )}
        
        {capital && <Text style={styles.detail}>Capital: {capital}</Text>}
        
        {population && (
          <Text style={styles.population}>
            Population : {population.toLocaleString()}
          </Text>
        )}

        {description && <Text style={styles.description}>{description}</Text>}
        {languages && (
          <Text style={styles.detail}>Language(s): {languages}</Text>
        )}
        {government && (
          <Text style={styles.detail}>Government: {government}</Text>
        )}
        {continent && (
          <Text style={styles.detail}>Continent: {continent}</Text>
        )}
        
  
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    padding: 10,
  },
  stamp: {
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: "#b22222",
    borderRadius: 10,
    padding: 20,
    maxWidth: 400,
    alignItems: "center",
    justifyContent : "center",
    
  },
  flag: {
    width: 120,
    height: 80,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#333",
  },
  detail: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginBottom: 4,
  },
  population: {
    fontSize: 14,
    color: "#888",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
    marginTop: 8,
  },
});