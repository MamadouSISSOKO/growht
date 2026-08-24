import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchGoals, createGoal, deleteGoal as apiDeleteGoal, toggleGoalToday } from './storage';
import { scheduleReminder, cancelReminder, requestNotificationPermission } from './notifications';
import { useAuth } from './AuthContext';

const GoalsContext = createContext(null);

// L'API renvoie completions: [{ date: "2026-08-24T00:00:00.000Z", done: true }, ...]
// GoalCard et lib/date.js attendent history: { "2026-08-24": true, ... }
// (même format que l'ancien AsyncStorage) — on convertit ici, une seule fois,
// pour ne pas avoir à toucher au reste de l'app déjà écrit.
function toHistory(completions) {
  const history = {};
  completions.forEach((c) => {
    history[c.date.slice(0, 10)] = c.done;
  });
  return history;
}

export function GoalsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    const remote = await fetchGoals();
    const withHistory = remote.map((g) => ({ ...g, history: toHistory(g.completions) }));
    setGoals(withHistory);
    return withHistory;
  }, []);

  // Dès qu'on se connecte : on charge les goals depuis l'API et on
  // reprogramme les rappels. Dès qu'on se déconnecte : on vide l'état local
  // (les goals du user précédent ne doivent pas rester affichés).
  useEffect(() => {
    if (!isAuthenticated) {
      setGoals([]);
      setLoaded(false);
      return;
    }
    (async () => {
      await requestNotificationPermission();
      const fresh = await refresh();
      fresh.forEach(scheduleReminder);
      setLoaded(true);
    })();
  }, [isAuthenticated, refresh]);

  const addGoal = useCallback(async ({ title, reminderHour = null, reminderMinute = null }) => {
    const goal = await createGoal({ title, reminderHour, reminderMinute });
    await refresh();
    await scheduleReminder(goal);
  }, [refresh]);

  const deleteGoal = useCallback(async (id) => {
    await apiDeleteGoal(id);
    await cancelReminder(String(id));
    await refresh();
  }, [refresh]);

  // Coche/décoche le goal pour AUJOURD'HUI. Le serveur décide si c'était
  // déjà fait ou non (voir toggleToday côté API) — on ne fait ici que
  // réagir à sa réponse, jamais de calcul en local.
  const toggleToday = useCallback(async (id) => {
    const { doneToday } = await toggleGoalToday(id);
    const fresh = await refresh();

    if (doneToday) {
      await cancelReminder(String(id)); // fait -> plus besoin du rappel du jour
    } else {
      const goal = fresh.find((g) => g.id === id);
      if (goal) await scheduleReminder(goal); // décoché -> on reprogramme le rappel
    }
  }, [refresh]);

  return (
    <GoalsContext.Provider value={{ goals, loaded, addGoal, deleteGoal, toggleToday }}>
      {children}
    </GoalsContext.Provider>
  );
}

export function useGoals() {
  const ctx = useContext(GoalsContext);
  if (!ctx) throw new Error('useGoals doit être utilisé à l\'intérieur de <GoalsProvider>');
  return ctx;
}
