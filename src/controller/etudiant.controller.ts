import { Request, Response } from "express";
import { etudiants, Etudiant } from "../models/etudiant.model";


export const getAllEtudiants = (req: Request, res: Response) => {
  res.status(200).json(etudiants);
};

export const getEtudiantById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const etudiant = etudiants.find((e) => e.id === id);

  if (!etudiant) {
    return res.status(404).json({ message: "Étudiant non trouvé" });
  }

  res.status(200).json(etudiant);
};

export const createEtudiant = (req: Request, res: Response) => {
  const { nom, prenom, age } = req.body;

  const newEtudiant: Etudiant = {
    id: etudiants.length > 0 ? etudiants[etudiants.length - 1].id + 1 : 1,
    nom,
    prenom,
    age,
  };

  etudiants.push(newEtudiant);
  res.status(201).json(newEtudiant);
};


export const updateEtudiant = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = etudiants.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Étudiant non trouvé" });
  }

  const { nom, prenom, age } = req.body;
  etudiants[index] = { id, nom, prenom, age };

  res.status(200).json(etudiants[index]);
};


export const patchEtudiant = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = etudiants.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Étudiant non trouvé" });
  }

  etudiants[index] = { ...etudiants[index], ...req.body };

  res.status(200).json(etudiants[index]);
};


export const deleteEtudiant = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = etudiants.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Étudiant non trouvé" });
  }

  etudiants.splice(index, 1);
  res.status(204).send();
};