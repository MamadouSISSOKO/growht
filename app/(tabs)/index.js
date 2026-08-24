import { View, Text, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGoals } from '../../lib/GoalsContext';
import { useAuth } from '../../lib/AuthContext';
import { colors, spacing, radius, typography } from '../../constants/theme';
import { todayKey } from '../../lib/date';
import GoalCard from '../../components/GoalCard';

export default function TodayScreen() {
  const { goals, loaded, toggleToday, deleteGoal } = useGoals();
  const { logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const doneCount = goals.filter((g) => g.history[todayKey()]).length;
  const total = goals.length;

  function confirmDelete(goal) {
    Alert.alert(
      'Supprimer cet objectif ?',
      `"${goal.title}" sera supprimé définitivement.`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: () => deleteGoal(goal.id) },
      ]
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      <View style={styles.header}>
        <View>
          <Text style={typography.title}>Aujourd'hui</Text>
          <Text style={typography.subtitle}>
            {total === 0
              ? 'Ajoute ton premier objectif'
              : `${doneCount} / ${total} objectifs atteints`}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Pressable style={styles.logoutButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={22} color={colors.textMuted} />
          </Pressable>
          <Pressable style={styles.addButton} onPress={() => router.push('/add-goal')}>
            <Ionicons name="add" size={26} color={colors.white} />
          </Pressable>
        </View>
      </View>

      {total > 0 && (
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${total ? (doneCount / total) * 100 : 0}%` },
            ]}
          />
        </View>
      )}

      {loaded && total === 0 && (
        <View style={styles.empty}>
          <Ionicons name="leaf-outline" size={40} color={colors.primary} />
          <Text style={[typography.heading, { marginTop: spacing.sm, textAlign: 'center' }]}>
            Rien pour l'instant
          </Text>
          <Text style={[typography.small, { textAlign: 'center', marginTop: 4 }]}>
            Appuie sur + pour créer ton premier objectif quotidien.
          </Text>
        </View>
      )}

      <FlatList
        data={goals}
        keyExtractor={(g) => String(g.id)}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        renderItem={({ item }) => (
          <GoalCard
            goal={item}
            onToggle={() => toggleToday(item.id)}
            onLongPress={() => confirmDelete(item)}
          />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },
  empty: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
});
