import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../constants/theme';
import { todayKey, computeStreak } from '../lib/date';

export default function GoalCard({ goal, onToggle, onLongPress }) {
  const done = !!goal.history[todayKey()];
  const streak = computeStreak(goal.history);

  return (
    <Pressable
      onPress={onToggle}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.card,
        done && styles.cardDone,
        pressed && { opacity: 0.85 },
      ]}
    >
      <View style={[styles.checkbox, done && styles.checkboxDone]}>
        {done && <Ionicons name="checkmark" size={18} color={colors.white} />}
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[typography.body, done && styles.textDone]} numberOfLines={2}>
          {goal.title}
        </Text>
        {goal.reminderHour != null && (
          <Text style={typography.small}>
            Rappel à {String(goal.reminderHour).padStart(2, '0')}:{String(goal.reminderMinute).padStart(2, '0')}
          </Text>
        )}
      </View>

      {streak > 0 && (
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={13} color={colors.accent} />
          <Text style={styles.streakText}>{streak}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  cardDone: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryLight,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  textDone: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  streakText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
  },
});
