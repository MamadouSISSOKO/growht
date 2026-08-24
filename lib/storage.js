import { apiFetch } from './api';

// Avant : ce fichier lisait/écrivait dans AsyncStorage (sur le téléphone).
// Maintenant : il parle à l'API growht-api. Le reste de l'app (GoalsContext,
// les écrans) n'a pas besoin de savoir que la source de vérité a changé —
// c'est tout l'intérêt de passer par ce fichier plutôt que d'appeler fetch
// directement depuis les composants.

export async function fetchGoals() {
  return apiFetch('/goals');
}

export async function createGoal({ title, reminderHour = null, reminderMinute = null }) {
  return apiFetch('/goals', {
    method: 'POST',
    body: { title, reminderHour, reminderMinute },
  });
}

export async function deleteGoal(id) {
  await apiFetch(`/goals/${id}`, { method: 'DELETE' });
}

export async function toggleGoalToday(id) {
  return apiFetch(`/goals/${id}/toggle`, { method: 'POST' });
}
