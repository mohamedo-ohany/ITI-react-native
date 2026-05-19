import { StyleSheet, Text, TextProps, useColorScheme } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "title" | "link" | "default";
};

export function ThemedText({
  style,
  type = "default",
  ...otherProps
}: ThemedTextProps) {
  const colorScheme = useColorScheme();
  const textColor = colorScheme === "dark" ? "#ffffff" : "#000000";
  const textStyle =
    type === "title" ? styles.title : type === "link" ? styles.link : undefined;

  return (
    <Text style={[{ color: textColor }, textStyle, style]} {...otherProps} />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  link: {
    color: "#007aff",
    textDecorationLine: "underline",
  },
});
