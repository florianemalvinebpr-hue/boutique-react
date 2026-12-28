import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts"; 
import { Catalogue } from "./components/Catalogue.tsx";
function App() {
  return (
    <div>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />
    </div>

  );
}
export default App;