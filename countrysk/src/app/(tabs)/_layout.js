import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { MAIN_COLOR } from "../../../assets/styleConst";

const icon =
  (name) =>
  ({ color }) => <Ionicons name={name} size={24} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: MAIN_COLOR }}>
      <Tabs.Screen
        name="map"
        options={{ title: "Map", tabBarIcon: icon("game-controller") }}
      />
      <Tabs.Screen
        name="passport"
        options={{ title: "Passport", tabBarIcon: icon("book") }}
      />
    </Tabs>
  );
}
