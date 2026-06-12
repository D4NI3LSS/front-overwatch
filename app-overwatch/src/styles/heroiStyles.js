import { StyleSheet } from 'react-native';

// Paleta de cores Overwatch
const OW_NAVY    = '#0a1628';
const OW_BLUE    = '#1e3a5f';
const OW_ORANGE  = '#f99e1a';
const OW_WHITE   = '#ffffff';
const OW_GRAY    = '#8a9bb0';
const OW_RED     = '#c0392b';
const OW_GREEN   = '#27ae60';
const OW_CARD    = '#12223d';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: OW_NAVY,
    paddingTop: 52,
    paddingHorizontal: 16,
  },

  // Header
  header: {
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    color: OW_ORANGE,
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: OW_GRAY,
    fontSize: 13,
    marginTop: 2,
    letterSpacing: 1,
  },

  // Form
  form: {
    backgroundColor: OW_CARD,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: OW_BLUE,
  },
  label: {
    color: OW_ORANGE,
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
    marginTop: 6,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: OW_BLUE,
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    backgroundColor: OW_NAVY,
    color: OW_WHITE,
  },
  textArea: {
    height: 72,
    textAlignVertical: 'top',
  },

  // Selector de função
  selectorRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  selectorBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: OW_BLUE,
    backgroundColor: OW_NAVY,
  },
  selectorBtnActive: {
    backgroundColor: OW_ORANGE,
    borderColor: OW_ORANGE,
  },
  selectorText: {
    color: OW_GRAY,
    fontWeight: 'bold',
    fontSize: 12,
  },
  selectorTextActive: {
    color: OW_NAVY,
  },

  // Dificuldade (estrelas)
  starsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  starBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: OW_BLUE,
    backgroundColor: OW_NAVY,
  },
  starBtnActive: {
    backgroundColor: OW_ORANGE,
    borderColor: OW_ORANGE,
  },
  starText: {
    color: OW_GRAY,
    fontWeight: 'bold',
  },
  starTextActive: {
    color: OW_NAVY,
  },

  // Botões de ação
  button: {
    backgroundColor: OW_ORANGE,
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: OW_NAVY,
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  cancelButton: {
    backgroundColor: OW_BLUE,
    marginTop: 8,
  },
  cancelButtonText: {
    color: OW_WHITE,
  },

  // Card de herói
  card: {
    backgroundColor: OW_CARD,
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: OW_BLUE,
  },
  heroImage: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: OW_BLUE,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  heroName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: OW_WHITE,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginLeft: 8,
  },
  badgeTanque: { backgroundColor: '#2980b9' },
  badgeDano:   { backgroundColor: '#c0392b' },
  badgeSuporte: { backgroundColor: '#27ae60' },
  badgeText: {
    color: OW_WHITE,
    fontSize: 11,
    fontWeight: 'bold',
  },
  heroDesc: {
    color: OW_GRAY,
    marginVertical: 6,
    fontSize: 13,
    lineHeight: 19,
  },
  heroDiff: {
    color: OW_ORANGE,
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    flex: 1,
    backgroundColor: OW_BLUE,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: OW_RED,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionText: {
    color: OW_WHITE,
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyText: {
    color: OW_GRAY,
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
  },
});
