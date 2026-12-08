import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";

import { fetchCountries } from "../api/fetchCountries";
import DetailsCountry from "../../components/DetailsCountry";

export default function Country() {
  const { country } = useLocalSearchParams();

  const [data, setData] = useState(null);
  

  useEffect(() => {
    const load = async () => {
      try {
        const result = await fetchCountries(country);
        setData(result.data.objects[0]);
      } catch (error) {
        console.log(error);
      }
    };

    load();
  }, [country]);


  return (
    <View>
      {data && <DetailsCountry country={data} />}
    </View>
  );
}