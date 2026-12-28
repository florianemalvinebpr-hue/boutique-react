import { Entete } from "./components/Entete.tsx";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
function App() {
  return (
    <div>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </div>

  );
}
export default App;