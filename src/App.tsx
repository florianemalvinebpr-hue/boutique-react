import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { useState } from "react";
import type { Categorie, LignePanier, Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";
import { BarreFiltres } from "./components/BarreFiltres.tsx";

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
  const produitsAffiches = catalogue.filter((produit) => {
    const bonneCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const correspondRecherche = produit.nom
      .toLocaleLowerCase("fr")
      .includes(texte);
    return bonneCategorie && correspondRecherche;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;