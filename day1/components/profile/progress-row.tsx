import { Text, View } from 'react-native';

import { profileStyles } from '@/components/profile/profile.styles';

type ProgressRowProps = {
  label: string;
  value: number;
};

export function ProgressRow({ label, value }: ProgressRowProps) {
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <View style={profileStyles.progressRow}>
      <Text style={profileStyles.progressLabel}>{label}</Text>
      <View style={profileStyles.progressTrack}>
        <View style={[profileStyles.progressFill, { width: `${clampedValue}%` }]} />
      </View>
    </View>
  );
}