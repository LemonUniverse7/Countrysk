import { View, TextInput, StyleSheet, Text } from "react-native";
import Slider from "@react-native-community/slider";
import { useState } from "react";
import ZoomableMap from "../../components/ZoomableMap";

export default function Game() {
  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Can't find your country? Search here..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />

      <ZoomableMap zoom={zoom} search={search} />

      <View style={styles.sliderContainer}>
        <Text>{zoom}×</Text>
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

const styles = StyleSheet.create({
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
});