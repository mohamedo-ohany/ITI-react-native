import { StyleSheet, useColorScheme, View, ViewProps } from "react-native";

export function ThemedView({ style, ...otherProps }: ViewProps) {
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === "dark" ? "#000000" : "#ffffff";

  return (
    <View
      style={[styles.container, { backgroundColor }, style]}
      {...otherProps}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
