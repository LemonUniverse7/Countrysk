import {
  Text,
  Image,
  StyleSheet,
  View,
  ScrollView,
} from "react-native";
import CountryMap from "./CountryMap";

export default function DetailsCountry({ country }) {
  if (!country) return null;

  const capital = country.capitals?.[0]?.name;
  const description = country.descriptions?.long;
  const population = country.population;
  const flagUrl = country.flag?.url_png;
  const countryName = country.names?.common;
  const languages = country.languages
    ?.map((l) => l.name)
    .filter(Boolean)
    .join(", ");
    
  const government = country.government_type;
  const continent = Array.isArray(country.continents)
    ? country.continents
        .map((c) => (typeof c === "string" ? c : c?.name))
        .filter(Boolean)
        .join(", ")
    : "";

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.stamp}>
        {flagUrl && (
          <Image
            source={{ uri: flagUrl }}
            style={styles.flag}
            resizeMode="contain"
          />
        )}

        {countryName && (
          <Text style={styles.name}>{countryName.toUpperCase()}</Text>
        )}

        {capital && <Text style={styles.detail}>Capital : {capital}</Text>}

        {typeof population === "number" && (
          <Text style={styles.population}>
            Population : {population.toLocaleString()}
          </Text>
        )}

        {description && <Text style={styles.description}>{description}</Text>}

        <View style={styles.pillsContainer}>
          {languages ? (
            <View style={styles.pill}>
              <Text style={styles.pillText}>Language : {languages}</Text>
            </View>
          ) : null}

          {government ? (
            <View style={styles.pill}>
              <Text style={styles.pillText}>Government : {government}</Text>
            </View>
          ) : null}

          {continent ? (
            <View style={styles.pill}>
              <Text style={styles.pillText}>Continent : {continent}</Text>
            </View>
          ) : null}
        </View>

        <CountryMap country={country} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    padding: 10,
    paddingBottom: 40,
    alignItems: "center",
  },
  stamp: {
    borderWidth: 3,
    borderColor: "#b22222",
    borderRadius: 10,
    padding: 20,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    justifyContent: "center",
  },
  flag: {
    width: 120,
    height: 80,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginBottom: 6,
  },
  detail: {
    fontSize: 15,
    fontWeight: "600",
    color: "#666",
    marginBottom: 4,
    textAlign: "center",
  },
  population: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
    marginVertical: 8,
    lineHeight: 20,
  },
  pillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
    marginBottom: 12,
  },
  pill: {
    backgroundColor: "#f3e8e8",
    borderWidth: 1,
    borderColor: "#b22222",
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 10,
    maxWidth: "100%",
  },
  pillText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
    textAlign: "center",
  },
});