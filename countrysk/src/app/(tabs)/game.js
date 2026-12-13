import { Text, View } from "react-native";


export default function Game() {
  return (
    <View style={styles.container}>
      <Text>Welcome to the Game!</Text>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
}
