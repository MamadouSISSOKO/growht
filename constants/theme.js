// Système de design centralisé : toutes les couleurs et espacements de l'app
// passent par ici. Ça évite d'avoir des couleurs "en dur" éparpillées partout
// et permet de changer l'ambiance de toute l'app en un seul endroit.

export const colors = {
  background: '#F7F5F1',      // fond général, blanc cassé chaud (pas un blanc pur clinique)
  surface: '#FFFFFF',         // fond des cartes
  primary: '#2F6B4F',         // vert profond "croissance" — couleur signature de l'app
  primaryLight: '#E4F0E8',    // vert très clair pour les fonds d'icônes/badges
  accent: '#D98B3F',          // orange chaud pour les accents (streaks, highlights)
  text: '#1E2521',            // texte principal, presque noir mais chaud
  textMuted: '#6B7570',       // texte secondaire
  border: '#E7E3DC',
  danger: '#C1554A',
  white: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  full: 999,
};

export const typography = {
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 16, fontWeight: '500', color: colors.textMuted },
  heading: { fontSize: 18, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, fontWeight: '400', color: colors.text },
  small: { fontSize: 13, fontWeight: '400', color: colors.textMuted },
};
