export type Activite = {
  id: string; titre: string; categorie: string; lieu: string;
  description: string; capacite: number; inscrits: number; placesRestantes: number;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', lieu: 'FSA - Salle A', description: 'Découverte du développement mobile avec Expo.', capacite: 12, inscrits: 9, placesRestantes: 3 },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', lieu: 'FSA - Salle B', description: 'Initiation à la gestion de versions avec Git.', capacite: 18, inscrits: 18, placesRestantes: 0 },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', lieu: 'Amphithéâtre', description: 'Conférence autour de l’intelligence artificielle.', capacite: 60, inscrits: 45, placesRestantes: 15 },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', lieu: 'Laboratoire de la FSA', description: 'Visite et découverte des espaces de recherche.', capacite: 15, inscrits: 12, placesRestantes: 3 },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', lieu: 'FSA - Salle C', description: 'Atelier sur l’expérience utilisateur mobile.', capacite: 20, inscrits: 11, placesRestantes: 9 },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', lieu: 'Hall de la FSA', description: 'Rencontre autour des stages et opportunités.', capacite: 80, inscrits: 70, placesRestantes: 10 },
];
