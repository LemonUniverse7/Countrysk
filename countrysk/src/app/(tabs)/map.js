import { View, TextInput, Text, FlatList, Pressable } from "react-native";
import Slider from "@react-native-community/slider";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import ZoomableMap from "../../components/ZoomableMap";
import { fetchAllCountries } from "../../hooks/fetchCountries";
import { GestureDetector, useNativeGesture } from "react-native-gesture-handler";

export default function Map() {
  const router = useRouter();
  const nativeGesture = useNativeGesture({});

  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState(null);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    async function loadCountries() {
      try {
        const data = await fetchAllCountries();
        setCountries(data);
      } catch (error) {
        console.error("Error loading countries:", error);
      }
    }

    loadCountries();
  }, []);

  const filteredCountries = search.trim()
    ? countries.filter((item) =>
      item.names.common.toLowerCase().includes(search.trim().toLowerCase())
    )
    : [];

  useEffect(() => {
    if (country) {
      const selectedCountry = country;
      setCountry(null);

      router.push({
        pathname: "/country/[country]",
        params: { country: selectedCountry },
      });
    }
  }, [country]);


  function selectCountry(countryCode) {
    setSearch("");

    setCountry(countryCode.toLowerCase());
  }


  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Can't find your country? Search here..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />

        {search.trim().length > 0 && (
          <GestureDetector gesture={nativeGesture}>
            <FlatList
              style={styles.suggestions}
              nestedScrollEnabled
              scrollEnabled
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator
              data={filteredCountries}
              keyExtractor={(item) => item.codes.alpha_2}
              ListEmptyComponent={
                <Text style={styles.noResults}>
                  No country found.
                </Text>
              }
              renderItem={({ item }) => (
                <Pressable
                  style={styles.countryItem}
                  onPress={() => selectCountry(item.codes.alpha_2)}
                >
                  <Text style={styles.flag}>{item.flag.emoji}</Text>
                  <Text style={styles.countryName}>{item.names.common}</Text>
                </Pressable>
              )}
            />
          </GestureDetector>
        )}
      </View>

      <ZoomableMap zoom={zoom} setCountry={setCountry} />

      <View style={styles.sliderContainer}>
        <Text>{zoom}x</Text>
        <Slider
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={zoom}
          onValueChange={setZoom}
        />
      </View>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "space-between",
  },

  searchContainer: {
    margin: 10,
    zIndex: 10,
    elevation: 10,
  },

  searchInput: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    elevation: 4,
  },

  suggestions: {
    position: "absolute",
    top: 55,
    left: 0,
    right: 0,
    height: 250,
    backgroundColor: "white",
    borderRadius: 12,
    elevation: 5,
    zIndex: 20,
  },

  countryItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },

  flag: {
    fontSize: 24,
    marginRight: 12,
  },

  countryName: {
    fontSize: 16,
  },

  noResults: {
    padding: 15,
    color: "#888",
    textAlign: "center",
  },

  sliderContainer: {
    width: "100%",
    marginVertical: 20,
    paddingHorizontal: 20,
  },
};