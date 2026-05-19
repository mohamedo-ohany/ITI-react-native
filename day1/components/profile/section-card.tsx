import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { profileStyles } from '@/components/profile/profile.styles';

type SectionCardProps = {
  title: string;
  children: ReactNode;
};

export function SectionCard({ title, children }: SectionCardProps) {
  return (
    <View style={profileStyles.section}>
      <Text style={profileStyles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}