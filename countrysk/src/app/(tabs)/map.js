import { View, TextInput, Text, FlatList, Pressable, Alert } from "react-native";
import Slider from "@react-native-community/slider";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import ZoomableMap from "../../components/ZoomableMap";
import { fetchAllCountries } from "../../hooks/fetchCountries";
import { GestureDetector, useNativeGesture } from "react-native-gesture-handler";
import { MAIN_COLOR } from "../../../assets/styleConst";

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
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search for a country..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Text style={styles.clearButton}>✕</Text>
            </Pressable>
          )}
        </View>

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
                  onPress={() => {
                    if (item.codes.alpha_2) {
                      selectCountry(item.codes.alpha_2);
                    }
                    else {
                      Alert.alert("Country code is missing for:", item.names.common);
                    }
                  }}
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
        <View style={styles.zoomHeader}>
          <Text style={styles.zoomLabel}>MAP ZOOM</Text>
          <Text style={styles.zoomValue}>{zoom}x</Text>
        </View>

        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={zoom}
          onValueChange={setZoom}
          thumbTintColor={MAIN_COLOR}
          minimumTrackTintColor={MAIN_COLOR}
          maximumTrackTintColor="#D8D2C8"
        />

        <View style={styles.sliderLabels}>
          <Text style={styles.sliderHint}>1x · Min</Text>
          <Text style={styles.sliderHint}>5x · Max</Text>
        </View>
      </View>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "space-between",
    backgroundColor: "#F5F0E6",
  },

  searchContainer: {
    marginHorizontal: 16,
    marginTop: 12,
    zIndex: 10,
    elevation: 10,
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 52,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: "#EEE9E0",
  },

  searchIcon: {
    fontSize: 26,
    color: MAIN_COLOR,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    paddingVertical: 0,
  },

  clearButton: {
    fontSize: 17,
    color: "#999",
    padding: 6,
    fontWeight: "bold",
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
    marginHorizontal: 16,
    marginBottom: 20,
    marginTop: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  zoomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  zoomLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
    color: "#888",
  },

  zoomValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: MAIN_COLOR,
  },

  slider: {
    width: "100%",
    height: 40,
    marginTop: 6,
  },

  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -2,
  },

  sliderHint: {
    fontSize: 11,
    color: "#999",
  }
};