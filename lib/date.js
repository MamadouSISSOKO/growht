// Petites fonctions utilitaires autour des dates.
// On stocke toujours les dates au format "YYYY-MM-DD" (ex: "2026-08-22")
// car c'est un format qui se trie et se compare facilement en texte.

export function todayKey() {
  const d = new Date();
  return toKey(d);
}

export function toKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Calcule le nombre de jours consécutifs (en partant d'aujourd'hui ou d'hier)
// où le goal a été marqué comme fait. C'est ce qu'on appelle un "streak".
export function computeStreak(history) {
  if (!history) return 0;

  let streak = 0;
  let cursor = new Date();

  // Si aujourd'hui n'est pas encore fait, on commence à compter depuis hier
  // (on ne casse pas le streak juste parce que la journée n'est pas finie)
  if (!history[toKey(cursor)]) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (history[toKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
