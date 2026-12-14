import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";

import { getCountry } from "../../storage/countryCache";
import DetailsCountry from "../../components/DetailsCountry";
import { MAIN_COLOR } from "../../../assets/styleConst";

export default function Country() {
  const { country } = useLocalSearchParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getCountry(country);
        setData(result);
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
        <ActivityIndicator size="large" color={MAIN_COLOR} />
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

const styles = {
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
};