// Contenu 100% original écrit pour l'app (on évite les citations de livres
// ou d'auteurs réels pour ne pas avoir de problème de droits d'auteur).
// Tu pourras plus tard remplacer/enrichir ça avec ta propre voix éditoriale.

export const dailyThoughts = [
  { id: 1, text: "Un petit pas répété tous les jours compte plus qu'un grand effort ponctuel.", theme: 'Constance' },
  { id: 2, text: "Tu n'as pas besoin d'être motivé, tu as besoin d'un rituel qui ne demande pas de motivation.", theme: 'Habitudes' },
  { id: 3, text: "Le jour où tu rates un objectif ne compte pas. Celui où tu abandonnes, si.", theme: 'Résilience' },
  { id: 4, text: "Compare-toi à qui tu étais hier, jamais à qui les autres sont aujourd'hui.", theme: 'Comparaison' },
  { id: 5, text: "La discipline, c'est se rappeler ce qu'on veut vraiment.", theme: 'Discipline' },
  { id: 6, text: "Ce n'est pas le temps qui manque, c'est la clarté sur ce qui compte.", theme: 'Priorités' },
  { id: 7, text: "Chaque case cochée aujourd'hui construit la version de toi de demain.", theme: 'Croissance' },
  { id: 8, text: "Le repos fait partie du plan, pas une pause dans le plan.", theme: 'Équilibre' },
  { id: 9, text: "Fixe-toi des objectifs si petits qu'ils semblent presque trop faciles à tenir.", theme: 'Habitudes' },
  { id: 10, text: "Le progrès invisible d'aujourd'hui est le résultat visible de dans six mois.", theme: 'Patience' },
  { id: 11, text: "Tu ne rates jamais un objectif, tu remets juste la victoire à demain.", theme: 'Résilience' },
  { id: 12, text: "L'énergie suit l'attention. Regarde ce que tu veux voir grandir.", theme: 'Focus' },
  { id: 13, text: "Une bonne journée commence rarement par une grande décision, mais par un petit geste tenu.", theme: 'Constance' },
  { id: 14, text: "Le doute est normal. Continuer malgré le doute, c'est ça la confiance.", theme: 'Confiance' },
  { id: 15, text: "Ton futur toi te remerciera pour l'objectif que tu coches aujourd'hui, même minuscule.", theme: 'Croissance' },
];

export function pickDailyThought(dateKey) {
  // On dérive un index stable à partir de la date, pour que la citation du
  // jour reste la même toute la journée (et change le lendemain).
  let hash = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % dailyThoughts.length;
  }
  return dailyThoughts[Math.abs(hash) % dailyThoughts.length];
}
