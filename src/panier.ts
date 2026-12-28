import type { LignePanier, Produit, Resume } from "./types.ts";

// Ces fonctions ne modifient jamais le tableau reçu : elles en renvoient un nouveau.
export const CODE_PROMO = "TERANGA10";
export const TAUX_REMISE_PROMO = 10;
export const BASE_POURCENTAGE = 100;
export const SEUIL_LIVRAISON_GRATUITE = 30000;
export const FRAIS_LIVRAISON = 2000;

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
  const existe = panier.some((ligne) => ligne.produit.id === produit.id);
  if (!existe) {
    return [...panier, { produit, quantite: 1 }];
  }
  return panier.map((ligne) =>
    ligne.produit.id === produit.id ? { ...ligne, quantite: ligne.quantite + 1 } : ligne,
  );
}

export function retirerDuPanier(panier: LignePanier[], idProduit: number): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== idProduit);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0);
}

export function codeValide(code: string): boolean {
  return code.trim().toUpperCase() === CODE_PROMO;
}

export function resumeCommande(panier: LignePanier[], code: string): Resume {
  const sousTotal = totalPanier(panier);
  const remise = codeValide(code)
    ? Math.round((sousTotal * TAUX_REMISE_PROMO) / BASE_POURCENTAGE)
    : 0;
  const montantApresRemise = sousTotal - remise;
  const livraison =
    sousTotal > 0 && montantApresRemise < SEUIL_LIVRAISON_GRATUITE
      ? FRAIS_LIVRAISON
      : 0;

  return {
    sousTotal,
    remise,
    livraison,
    total: montantApresRemise + livraison,
  };
}
