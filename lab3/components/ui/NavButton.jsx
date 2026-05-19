import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function NavButton({ label, onPress, isActive }) {
  return (
    <TouchableOpacity
      style={[styles.button, isActive && styles.activeButton]}
      onPress={onPress}
    >
      <Text style={[styles.text, isActive && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
  },
  activeButton: {
    backgroundColor: "#2196F3",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
  activeText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
