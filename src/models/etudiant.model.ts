export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  age: number;
}

export let etudiants: Etudiant[] = [
  { id: 1, nom: "Dupont", prenom: "Jean", age: 20 },
  { id: 2, nom: "Martin", prenom: "Sophie", age: 22 },
];