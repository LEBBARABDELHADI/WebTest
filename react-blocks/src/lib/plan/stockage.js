// Où vit le plan d'un espace. Partagé par « Mon plan », la page Certification et l'Atelier : même fichier, même copie locale.
export const configPlan = espace => ({
  id: `plan-${espace}`, stockage: `react-blocs-plan-${espace}`, chemin: `react-blocks/src/data/plan-${espace}.json`, données: {}, créerSiAbsent: true,
})
