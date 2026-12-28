import type { LignePanier, Produit, Tri } from "./types.ts";

const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF" });

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "aucun":
      return [...produits];
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }));
    default: {
      const triInconnu: never = tri;
      throw new Error(`Tri non pris en charge : ${triInconnu}`);
    }
  }
}

export function estTri(valeur: string): valeur is Tri {
  return (
    valeur === "aucun" ||
    valeur === "prix-croissant" ||
    valeur === "prix-decroissant" ||
    valeur === "nom"
  );
}

export function panierVersTexte(panier: LignePanier[]): string {
  return JSON.stringify(
    panier.map((ligne) => ({
      id: ligne.produit.id,
      quantite: ligne.quantite,
    })),
  );
}

function estObjet(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function texteVersPanier(
  texte: string | null,
  catalogue: Produit[],
): LignePanier[] {
  if (texte === null) {
    return [];
  }

  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return [];
  }

  if (!Array.isArray(donnees)) {
    return [];
  }

  const lignesStockees: unknown[] = donnees;
  const panier: LignePanier[] = [];
  for (const valeur of lignesStockees) {
    if (!estObjet(valeur)) {
      continue;
    }

    const { id, quantite } = valeur;
    if (
      typeof id !== "number" ||
      !Number.isInteger(id) ||
      typeof quantite !== "number" ||
      !Number.isInteger(quantite) ||
      quantite <= 0
    ) {
      continue;
    }

    const produit = catalogue.find((element) => element.id === id);
    if (!produit || produit.stock <= 0) {
      continue;
    }

    const ligneExistante = panier.find((ligne) => ligne.produit.id === id);
    const quantiteExistante = ligneExistante?.quantite ?? 0;
    const quantiteFinale = Math.min(produit.stock, quantiteExistante + quantite);
    if (ligneExistante) {
      ligneExistante.quantite = quantiteFinale;
    } else {
      panier.push({ produit, quantite: quantiteFinale });
    }
  }

  return panier;
}
