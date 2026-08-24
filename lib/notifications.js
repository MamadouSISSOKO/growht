import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure comment les notifications s'affichent quand l'app est ouverte
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermission() {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// On utilise l'id du goal comme identifiant de notification : ça permet
// de la retrouver facilement pour l'annuler plus tard (ex: quand le goal
// est coché comme fait).
export async function scheduleReminder(goal) {
  await cancelReminder(goal.id);

  if (goal.reminderHour == null || goal.reminderMinute == null) return;

  const now = new Date();
  const target = new Date();
  target.setHours(goal.reminderHour, goal.reminderMinute, 0, 0);

  // Si l'heure est déjà passée aujourd'hui, on ne programme rien pour
  // aujourd'hui (le prochain rappel sera reprogrammé demain au chargement)
  if (target <= now) return;

  await Notifications.scheduleNotificationAsync({
    identifier: String(goal.id),
    content: {
      title: 'Growht 🌱',
      body: `Tu n'as pas encore coché "${goal.title}" aujourd'hui.`,
      sound: Platform.OS !== 'web',
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: target,
    },
  });
}

export async function cancelReminder(goalId) {
  await Notifications.cancelScheduledNotificationAsync(String(goalId)).catch(() => {});
}
