import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts"; 
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import { useState } from "react";
import type { Produit, LignePanier } from "./types.ts";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier((prevPanier) => ajouterAuPanier(prevPanier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier((prevPanier) => retirerDuPanier(prevPanier, idProduit));
  }

  return (
    <>
     <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;