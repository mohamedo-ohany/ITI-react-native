import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";

import { IconListItem } from "@/components/profile/icon-list-item";
import { InfoRow } from "@/components/profile/info-row";
import { profileStyles } from "@/components/profile/profile.styles";
import { ProgressRow } from "@/components/profile/progress-row";
import { RoundIcon } from "@/components/profile/round-icon";
import { SectionCard } from "@/components/profile/section-card";

const profileDetails = [
  { label: "Age:", value: "20" },
  { label: "Residence:", value: "damanhour" },
  { label: "Freelancer:", value: "Available" },
  { label: "Address:", value: "damanhour, Egypt" },
];

const languages = [
  { label: "Arabic", value: 90 },
  { label: "English", value: 92 },
  { label: "Spanish", value: 68 },
  { label: "German", value: 80 },
];

const skills = [
  { label: "HTML", value: 95 },
  { label: "CSS", value: 92 },
  { label: "JavaScript", value: 70 },
  { label: "React Native", value: 78 },
];

const extraSkills = [
  { icon: "rocket-outline" as const, text: "Bootstrap, React-Bootstrap" },
  { icon: "diamond-outline" as const, text: "Flutter, Flutter-Awesome" },
  { icon: "code-slash-outline" as const, text: "ReactJS" },
  { icon: "logo-github" as const, text: "Git - GitHub" },
];

const socialIcons = [
  "logo-facebook",
  "logo-twitter",
  "logo-instagram",
] as const;

export default function HomeScreen() {
  return (
    <ScrollView
      style={profileStyles.page}
      contentContainerStyle={profileStyles.scrollContent}
    >
      <View style={profileStyles.container}>
        <View style={profileStyles.heroCard}>
          <View style={profileStyles.avatar}>
            <Image
              source={require("@/assets/images/batman.png")}
              contentFit="cover"
              style={profileStyles.avatarImage}
            />
          </View>
          <Text style={profileStyles.name}>Mohamed hany</Text>
          <Text style={profileStyles.role}>Front End Developer/batman</Text>
          <View style={profileStyles.socialRow}>
            {socialIcons.map((icon) => (
              <RoundIcon key={icon} name={icon} />
            ))}
          </View>
        </View>

        <SectionCard title="Profile">
          {profileDetails.map((item) => (
            <InfoRow key={item.label} label={item.label} value={item.value} />
          ))}
        </SectionCard>

        <SectionCard title="Languages">
          {languages.map((item) => (
            <ProgressRow
              key={item.label}
              label={item.label}
              value={item.value}
            />
          ))}
        </SectionCard>

        <SectionCard title="Skills">
          {skills.map((item) => (
            <ProgressRow
              key={item.label}
              label={item.label}
              value={item.value}
            />
          ))}
        </SectionCard>

        <SectionCard title="Extra Skills">
          {extraSkills.map((item) => (
            <IconListItem key={item.text} icon={item.icon} text={item.text} />
          ))}
        </SectionCard>

        <View style={profileStyles.button}>
          <Text style={profileStyles.buttonText}>Download CV</Text>
        </View>
      </View>
    </ScrollView>
  );
}
