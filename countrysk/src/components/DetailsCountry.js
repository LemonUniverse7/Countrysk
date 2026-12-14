import { useEffect, useState } from "react";
import { Text, Image, View, ScrollView, Pressable, Alert, ActivityIndicator } from "react-native";
import PressableContent from "./PressableContent";
import CountryMap from "./CountryMap";
import { addVisited, removeVisited, getVisited } from "../storage/visited";
import { MAIN_COLOR } from "../../assets/styleConst";

export default function DetailsCountry({ country }) {
  const code = country.codes.alpha_2;

  const [isVisited, setIsVisited] = useState(false);
  const [isCheckingVisited, setIsCheckingVisited] = useState(true);

  // au loading check si country dans visited
  useEffect(() => {
    if (!code) return;

    const checkVisited = async () => {
      try {
        const list = await getVisited();
        setIsVisited(list.includes(code));
      } catch (error) {
        console.log("Erreur vérification visité :", error);
      } finally {
        setIsCheckingVisited(false);
      }
    };

    checkVisited();
  }, [code]);

  if (!country) return null;

  const name = country.names?.common;
  const capital = country.capitals?.[0]?.name;
  const description = country.descriptions?.long;
  const population = country.population;
  const flagUrl = country.flag?.url_png;
  const government = country.government_type;

  const languages = country.languages?.map((l) => l.name).filter(Boolean) ?? [];
  const continents = country.continents?.join(", ") ?? "";

  const handleToggle = async () => {
    try {
      if (isVisited) {
        await removeVisited(code);
        Alert.alert("Tampon effacé", `On rembobine : ${name} n'a jamais eu lieu `);
      } else {
        await addVisited(code);
        Alert.alert("Ça, c'est fait !!!", `${name} est tamponné ! Quel sera le prochain ?`);
      }
      setIsVisited(!isVisited);
    } catch (error) {
      console.log("Erreur mise à jour visité :", error);
      Alert.alert("Erreur", "Impossible de mettre à jour ce pays.");
    }
  };

  if (!country || isCheckingVisited) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={MAIN_COLOR} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.stamp}>
        {flagUrl && (
          <Image
            source={{ uri: flagUrl }}
            style={styles.flag}
            resizeMode="contain"
          />
        )}
        <Text style={styles.name}>{name?.toUpperCase()}</Text>
        {capital && <Text style={styles.capital}>{capital}</Text>}
      </View>

      <View style={styles.section}>
        {typeof population === "number" && (
          <View style={styles.row}>
            <Text style={styles.label}>Population</Text>
            <Text style={styles.value}>
              {population.toLocaleString("fr-FR")}
            </Text>
          </View>
        )}

        {continents !== "" && (
          <View style={styles.row}>
            <Text style={styles.label}>Continent</Text>
            <Text style={styles.value}>{continents}</Text>
          </View>
        )}

        {government && (
          <View style={styles.row}>
            <Text style={styles.label}>Government</Text>
            <Text style={styles.value}>{government}</Text>
          </View>
        )}
      </View>

      {languages.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.title}>Languages</Text>
          <View style={styles.pills}>
            {languages.map((lang) => (
              <Text key={lang} style={styles.pill}>
                {lang}
              </Text>
            ))}
          </View>
        </View>
      )}

      {description && (
        <View style={styles.section}>
          <Text style={styles.title}>About</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      )}

      <Pressable onPress={handleToggle}>
        <PressableContent
          title={
            isVisited
              ? "Retirer de mes pays visités"
              : "Ajouter à mes pays visités"
          }
          category={isVisited ? "secondary" : "main"}
        />
      </Pressable>

      <View style={styles.map}>
        <CountryMap country={country} />
      </View>
    </ScrollView>
  );
}

const RED = MAIN_COLOR;

const styles = {
  screen: {
    backgroundColor: "#faf6ee",
  },
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  stamp: {
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: RED,
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    marginBottom: 28,
  },
  flag: {
    width: 150,
    height: 100,
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: RED,
    letterSpacing: 2,
    textAlign: "center",
  },
  capital: {
    fontSize: 15,
    color: RED,
    marginTop: 4,
  },

  section: {
    marginBottom: 24,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  label: {
    fontSize: 15,
    color: "#777",
  },
  value: {
    fontSize: 15,
    color: "#222",
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
    marginLeft: 16,
  },

  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    backgroundColor: "#f0e3e3",
    color: RED,
    fontSize: 14,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
    overflow: "hidden",
  },

  description: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
  },

  map: {
    borderRadius: 10,
    overflow: "hidden",
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#faf6ee",
    justifyContent: "center",
    alignItems: "center",
  }
};