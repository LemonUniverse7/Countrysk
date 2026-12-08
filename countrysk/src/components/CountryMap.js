import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function CountryMap({ country }) {
  const lat = country.coordinates.lat;
  const lng = country.coordinates.lng;

  if (typeof lat !== "number" || typeof lng !== "number") return null;

  return (
    <View style={styles.box}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: lat,
          longitude: lng,
          latitudeDelta: 10,
          longitudeDelta: 10,
        }}
      >
        <Marker
          coordinate={{ latitude: lat, longitude: lng }}
          title={country.names.common}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    height: 300,
    borderRadius: 10,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
});