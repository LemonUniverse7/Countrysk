import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";

import { fetchCountryByCode } from"../api/fetchCountries";
import DetailsCountry from "../../components/DetailsCountry";

export default function Country() {
  const { country } = useLocalSearchParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await fetchCountryByCode(country);
        setData(result.data.objects[0]);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    load();
  }, [country]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#b22222" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text>Impossible de charger ce pays</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <DetailsCountry country={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});