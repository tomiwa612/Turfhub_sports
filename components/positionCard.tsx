// components/PositionCard.tsx
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export function PositionCard({ item, active, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, active && styles.active]}
    >
      <Ionicons
        name={item.icon}
        size={22}
        color={active ? "#00A86B" : "#555"}
      />
      <Text style={styles.label}>{item.label}</Text>
      <Text style={[styles.short, active && { color: "#00A86B" }]}>
        {item.short}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    gap: 6,
  },
  active: {
    borderColor: "#00A86B",
    backgroundColor: "#e6f7f1",
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
  },
  short: {
    fontSize: 11,
    color: "#888",
    fontWeight: "600",
  },
});
