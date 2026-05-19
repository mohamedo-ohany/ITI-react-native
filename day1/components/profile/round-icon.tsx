import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

import { palette, profileStyles } from "@/components/profile/profile.styles";

type RoundIconProps = {
  name: keyof typeof Ionicons.glyphMap;
};

export function RoundIcon({ name }: RoundIconProps) {
  return (
    <View style={profileStyles.socialIcon}>
      <Ionicons name={name} size={20} color={palette.blue700} />
    </View>
  );
}
