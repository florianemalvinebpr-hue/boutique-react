import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts"; 
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { useState } from "react";
import type { Categorie, LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<Categorie | "toutes">("toutes");

  function ajouter(produit: Produit): void {
    setPanier((prevPanier) => ajouterAuPanier(prevPanier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier((prevPanier) => retirerDuPanier(prevPanier, idProduit));
  }

  const texte = recherche.trim().toLocaleLowerCase("fr");
const produitsAffiches = catalogue.filter((p) => {
  const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
  const correspondRecherche = p.nom.toLocaleLowerCase("fr").includes(texte);
  return bonneCategorie && correspondRecherche;
});

  return (
    <>
     <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <div className="filtres">
  <input
    type="search"
    placeholder="Rechercher un produit"
    value={recherche}
    onChange={(evenement) => setRecherche(evenement.target.value)}
  />
  <select
    value={categorie}
    onChange={(evenement) =>
      setCategorie(evenement.target.value as Categorie | "toutes")
    }
  >
    <option value="toutes">Toutes</option>
    <option value="vetements">Vêtements</option>
    <option value="chaussures">Chaussures</option>
    <option value="accessoires">Accessoires</option>
    <option value="maison">Maison</option>
  </select>
</div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;