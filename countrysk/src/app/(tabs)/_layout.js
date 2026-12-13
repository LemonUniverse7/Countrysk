import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const icon =
  (name) =>
  ({ color }) => <Ionicons name={name} size={24} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#b22222" }}>
      <Tabs.Screen
        name="game"
        options={{ title: "Game", tabBarIcon: icon("game-controller") }}
      />
      <Tabs.Screen
        name="passport"
        options={{ title: "Passport", tabBarIcon: icon("book") }}
      />
    </Tabs>
  );
}
