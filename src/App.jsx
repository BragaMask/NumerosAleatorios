import { useState } from "react";


function App() {
  const[valorMin, setvalorMin] = useState(1);
  const[valorMax, setvalorMax] = useState(10);
  const[resultado, setResultado] = useState(null);
  const[corFundo, setCorFundo] = useState("light");

  function trocarCorFundo() {
    if (corFundo === "light") {
      setCorFundo("dark")
    }
    else{
      setCorFundo("light")
    }
  }

  function buttonNumAleatorio() {
    const min = Number(valorMin);
    const max = Number(valorMax);
    
    const resultado = Math.floor(Math.random() * (max - min + 1)) + min;


    setResultado(resultado);
  }

  return (
    <div className={`container-principal ${corFundo}`}>
      <h1>Sorteador de Números</h1>
      <input type="number"
      value={valorMin}
      onChange={(e) => setvalorMin(e.target.value)}
      
      />
      <input type="number"
      value={valorMax}
      onChange={(e) => setvalorMax(e.target.value)} 
      />

      <button onClick={buttonNumAleatorio}>Sortear</button>
      <h2>Número Sorteado: {resultado}</h2>
      <button onClick={trocarCorFundo}>Trocar Cor do Fundo</button>
    </div>
  );
}

export default App;