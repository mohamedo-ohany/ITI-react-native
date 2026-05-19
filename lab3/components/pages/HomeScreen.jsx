import React from "react";
import { View, StyleSheet, Button } from "react-native";
import PageTitle from "../ui/PageTitle";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <PageTitle title="Home Page" />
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
