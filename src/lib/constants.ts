export const SPORTS = [
  "Randonnée",
  "Running",
  "Marche",
  "Tennis",
  "Padel",
  "Badminton",
  "Danse",
  "Cyclisme",
  "Fitness",
  "Escalade",
  "Golf",
  "Volley",
  "Équitation",
  "Natation",
  "Ski",
  "Autre",
] as const;

export const INTENTIONS = [
  { value: "partenaires", label: "Trouver des partenaires de sport" },
  { value: "amitie", label: "Me faire des amis" },
  { value: "rencontre", label: "Faire une rencontre amoureuse" },
] as const;

/** Nombre de préinscrits à partir duquel les sorties s'ouvrent dans une ville. */
export const SEUIL_OUVERTURE_VILLE = 150;

/** Le nombre total de préinscrits n'est affiché qu'à partir de ce seuil (pas de compteur à zéro). */
export const MIN_AFFICHAGE_TOTAL = 50;

/** En dessous de ce nombre, une ville n'est pas affichée publiquement (anonymat). */
export const MIN_AFFICHAGE_VILLE = 5;

export const GRANDES_VILLES = [
  "Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Montpellier",
  "Strasbourg", "Bordeaux", "Lille", "Rennes", "Reims", "Toulon", "Saint-Étienne",
  "Le Havre", "Grenoble", "Dijon", "Angers", "Nîmes", "Villeurbanne",
  "Clermont-Ferrand", "Aix-en-Provence", "Brest", "Tours", "Amiens", "Limoges",
  "Annecy", "Perpignan", "Metz", "Besançon", "Orléans", "Rouen", "Mulhouse",
  "Caen", "Nancy", "Argenteuil", "Saint-Denis", "Montreuil", "Boulogne-Billancourt",
  "Versailles", "Évry-Courcouronnes", "Massy", "Créteil", "Pau", "La Rochelle",
  "Poitiers", "Avignon", "Bayonne", "Ajaccio", "Bastia",
];
