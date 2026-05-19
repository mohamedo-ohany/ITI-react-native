import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import NavButton from "../components/ui/NavButton";

const routes = [
  { name: "Home", label: " Home" },
  { name: "Profile", label: " Profile" },
  { name: "About Us", label: "About Us" },
  { name: "Contact Us", label: "Contact Us" },
];

export default function SideBar({ navigation, state }) {
  const activeRoute = state?.routeNames[state.index];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}> My App</Text>
      </View>
      <View style={styles.menu}>
        {routes.map((route) => (
          <NavButton
            key={route.name}
            label={route.label}
            isActive={activeRoute === route.name}
            onPress={() => navigation.navigate(route.name)}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 20,
    backgroundColor: "#1976D2",
    alignItems: "center",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  menu: {
    padding: 12,
  },
});
