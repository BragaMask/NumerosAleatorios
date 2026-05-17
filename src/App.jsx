import { useState } from "react";


function App() {
  const[valorMin, setvalorMin] = useState(0);
  const[valorMax, setvalorMax] = useState(100);

  return (
    <div>
      <h1>Sorteador de Números</h1>
      <input type="number"
      value={valorMin}
      onChange={(e) => setvalorMin(e.target.value)}
      
      />
      <input type="number"
      value={valorMax}
      onChange={(e) => setvalorMax(e.target.value)} 
      />

      
    </div>
  );
}

export default App;