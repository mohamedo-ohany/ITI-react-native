import { Button, StyleSheet, View } from "react-native";
import PageTitle from "../ui/PageTitle";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <PageTitle title="Contact Us" />
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
