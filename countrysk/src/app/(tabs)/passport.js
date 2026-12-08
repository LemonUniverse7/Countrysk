import { useEffect, useState } from "react";
import { FlatList, ActivityIndicator, View, Text, StyleSheet } from "react-native";

import { fetchCountries } from "../api/fetchCountries";
import CountryStamp from "../../components/CountryStamp";

const VISITED = ["Taiwan", "France","Autriche","Belgique","Corée du Sud"];

export default function Stamps() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCountries = async () => {
      const list = [];

      for (const name of VISITED) {
        try {
          const result = await fetchCountries(name);
          const country = result.data.objects[0];
          if(country) {
            list.push(country)
          }
        } catch (error) {
          console.log("Erreur pour", name, error);
        }
      }

      setCountries(list);
      setLoading(false);
    };

    loadCountries();
  }, []);

  if (loading) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#b22222" />
    </View>
  );
}

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon Passeport</Text>
      <Text style={styles.counter}>
      {VISITED.length} / 195 pays visités
      </Text>

     
      <FlatList
        data={countries}
        keyExtractor={(item) => item.uuid}
        renderItem={({ item }) => <CountryStamp country={item} />}
        numColumns={2}
      />
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 4,
    marginVertical: 20,
  },
  counter : {
    textAlign: "center",
    fontSize:16,
    color : "b22222",
    marginBottom : 10,
  }

});