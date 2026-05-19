import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { palette, profileStyles } from '@/components/profile/profile.styles';

type IconListItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
};

export function IconListItem({ icon, text }: IconListItemProps) {
  return (
    <View style={profileStyles.iconListItem}>
      <Ionicons name={icon} size={18} color={palette.blue700} />
      <Text style={profileStyles.iconListText}>{text}</Text>
    </View>
  );
}