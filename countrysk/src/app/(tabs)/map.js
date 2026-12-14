import { View, TextInput, Text } from "react-native";
import Slider from "@react-native-community/slider";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import ZoomableMap from "../../components/ZoomableMap";

export default function Map() {
  const router = useRouter();
  
  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState(null);

  useEffect(() => {
    if (country) {

      const selectedCountry = country;
      setCountry(null); // Reset the country state to null after navigation because otherwise we can't go back to the same country right after
      router.push({
        pathname: "/country/[country]",
        params: { country: selectedCountry },
      });
    }
  }, [country]);


  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Can't find your country? Search here..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />

      <ZoomableMap zoom={zoom} search={search} country={country} setCountry={setCountry} />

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
  searchInput: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    elevation: 4,
    margin: 10,
  },
  sliderContainer: {
    width: "100%",
    marginVertical: 20,
    paddingHorizontal: 20,
  },
};