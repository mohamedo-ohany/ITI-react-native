import { StyleSheet } from 'react-native';

export const palette = {
  white: '#FFFFFF',
  blue50: '#F3F8FF',
  blue100: '#D8E8FF',
  blue300: '#8BB8FF',
  blue500: '#2A7FFF',
  blue700: '#1658BA',
  blue900: '#0A327A',
};

export const profileStyles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.blue50,
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  container: {
    width: '100%',
    maxWidth: 420,
  },
  heroCard: {
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: palette.blue100,
    backgroundColor: palette.white,
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  avatar: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 2,
    borderColor: palette.blue300,
    overflow: 'hidden',
    marginBottom: 14,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    color: palette.blue900,
    fontSize: 30,
    fontWeight: '700',
  },
  role: {
    color: palette.blue700,
    fontSize: 16,
    marginTop: 4,
    marginBottom: 14,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.blue100,
  },
  section: {
    backgroundColor: palette.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.blue100,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    color: palette.blue900,
    fontSize: 28,
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoLabel: {
    color: palette.blue900,
    fontSize: 16,
    fontWeight: '600',
  },
  infoValue: {
    color: palette.blue700,
    fontSize: 16,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressLabel: {
    width: 110,
    color: palette.blue900,
    fontSize: 16,
    fontWeight: '600',
  },
  progressTrack: {
    flex: 1,
    height: 10,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: palette.blue100,
  },
  progressFill: {
    height: '100%',
    borderRadius: 8,
    backgroundColor: palette.blue500,
  },
  iconListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  iconListText: {
    color: palette.blue700,
    fontSize: 16,
    flex: 1,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: palette.blue700,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 34,
    marginTop: 4,
    marginBottom: 24,
  },
  buttonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '700',
  },
});