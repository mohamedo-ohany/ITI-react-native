import { StyleSheet, View, Button } from "react-native";
import PageTitle from "../ui/PageTitle";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <PageTitle title="About Us" />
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
