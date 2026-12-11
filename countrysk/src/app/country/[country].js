import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";

import { fetchCountries } from "../../api/fetchCountries";
import DetailsCountry from "../../components/DetailsCountry";

export default function Country() {
  const { country } = useLocalSearchParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await fetchCountries(country);
        setData(result.data.objects[0]);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    load();
  }, [country]);

  if (loading) {
    return <ActivityIndicator size="large" color="#b22222" />;
  }

    if (!data) {
    return (
      <View style={styles.center}>
        <Text>Impossible de charger ce pays</Text>
      </View>
    );
  }


  return (
    <View>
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