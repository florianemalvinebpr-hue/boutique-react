import type { Categorie } from "../types.ts";

type BarreFiltresProps = {
  recherche: string;
  categorie: Categorie | "toutes";
  onRechercheChange: (texte: string) => void;
  onCategorieChange: (categorie: Categorie | "toutes") => void;
};

export function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(evenement) => onRechercheChange(evenement.target.value)}
      />
      <select
        value={categorie}
        onChange={(evenement) =>
          onCategorieChange(evenement.target.value as Categorie | "toutes")
        }
      >
        <option value="toutes">Toutes</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}