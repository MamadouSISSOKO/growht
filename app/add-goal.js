import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useGoals } from '../lib/GoalsContext';
import { colors, spacing, radius, typography } from '../constants/theme';

// Heures de rappel proposées sous forme de "chips" plutôt qu'un vrai
// sélecteur d'heure natif : plus rapide à coder pour un MVP, et honnêtement
// plus rapide à utiliser pour la plupart des gens qui veulent juste
// "un rappel le soir".
const REMINDER_PRESETS = [
  { label: 'Aucun', hour: null, minute: null },
  { label: '7h', hour: 7, minute: 0 },
  { label: '9h', hour: 9, minute: 0 },
  { label: '12h', hour: 12, minute: 0 },
  { label: '18h', hour: 18, minute: 0 },
  { label: '20h', hour: 20, minute: 0 },
  { label: '22h', hour: 22, minute: 0 },
];

export default function AddGoalScreen() {
  const [title, setTitle] = useState('');
  const [preset, setPreset] = useState(REMINDER_PRESETS[0]);
  const { addGoal } = useGoals();
  const router = useRouter();

  async function handleSubmit() {
    if (!title.trim()) return;
    await addGoal({
      title,
      reminderHour: preset.hour,
      reminderMinute: preset.minute,
    });
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={typography.heading}>Quel est ton objectif ?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Méditer 10 minutes"
        placeholderTextColor={colors.textMuted}
        value={title}
        onChangeText={setTitle}
        autoFocus
        maxLength={80}
      />

      <Text style={[typography.heading, { marginTop: spacing.lg }]}>Rappel</Text>
      <Text style={[typography.small, { marginBottom: spacing.sm }]}>
        Une notification si l'objectif n'est pas encore coché à cette heure
      </Text>

      <View style={styles.chipRow}>
        {REMINDER_PRESETS.map((p) => {
          const active = p.label === preset.label;
          return (
            <Pressable
              key={p.label}
              onPress={() => setPreset(p)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{p.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={[styles.submit, !title.trim() && { opacity: 0.5 }]}
        onPress={handleSubmit}
        disabled={!title.trim()}
      >
        <Text style={styles.submitText}>Créer l'objectif</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: 16,
    marginTop: spacing.sm,
    color: colors.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 13,
  },
  chipTextActive: {
    color: colors.white,
  },
  submit: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
