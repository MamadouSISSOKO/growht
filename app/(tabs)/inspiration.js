import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, radius, typography } from '../../constants/theme';
import { dailyThoughts, pickDailyThought } from '../../constants/quotes';
import { todayKey } from '../../lib/date';

export default function InspirationScreen() {
  const insets = useSafeAreaInsets();
  const todayThought = pickDailyThought(todayKey());
  const others = dailyThoughts.filter((t) => t.id !== todayThought.id);

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <Text style={typography.title}>Inspiration</Text>
      <Text style={[typography.subtitle, { marginBottom: spacing.lg }]}>
        Une pensée pour nourrir ta journée
      </Text>

      <View style={styles.featured}>
        <Ionicons name="sparkles" size={22} color={colors.white} />
        <Text style={styles.featuredText}>{todayThought.text}</Text>
        <Text style={styles.featuredTheme}>{todayThought.theme.toUpperCase()}</Text>
      </View>

      <Text style={[typography.heading, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
        À explorer aussi
      </Text>

      <FlatList
        data={others}
        keyExtractor={(t) => String(t.id)}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.dot} />
            <View style={{ flex: 1 }}>
              <Text style={typography.body}>{item.text}</Text>
              <Text style={typography.small}>{item.theme}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  featured: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  featuredText: {
    color: colors.white,
    fontSize: 19,
    fontWeight: '600',
    lineHeight: 26,
    marginTop: spacing.sm,
  },
  featuredTheme: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 8,
  },
});
