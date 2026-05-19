import { Text, View } from 'react-native';

import { profileStyles } from '@/components/profile/profile.styles';

type InfoRowProps = {
  label: string;
  value: string;
};

export function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View style={profileStyles.infoRow}>
      <Text style={profileStyles.infoLabel}>{label}</Text>
      <Text style={profileStyles.infoValue}>{value}</Text>
    </View>
  );
}