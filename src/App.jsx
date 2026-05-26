import { useState } from "react";
import "./App.css";

function App() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState("");

  function sumar() {
    setResultado(Number(numero1) + Number(numero2));
  }

  function restar() {
    setResultado(Number(numero1) - Number(numero2));
  }

  function multiplicar() {
    setResultado(Number(numero1) * Number(numero2));
  }

  function dividir() {
    if (Number(numero2) === 0) {
      setResultado("No se puede dividir entre 0");
      return;
    }

    setResultado(Number(numero1) / Number(numero2));
  }

  function limpiar() {
    setNumero1("");
    setNumero2("");
    setResultado("");
  }

  return (
    <div className="contenedor">
      <h1>🧮 Calculadora React</h1>

      <input
        type="number"
        placeholder="Número 1"
        value={numero1}
        onChange={(e) => setNumero1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Número 2"
        value={numero2}
        onChange={(e) => setNumero2(e.target.value)}
      />

      <div className="botones">
        <button onClick={sumar}>Sumar</button>
        <button onClick={restar}>Restar</button>
        <button onClick={multiplicar}>Multiplicar</button>
        <button onClick={dividir}>Dividir</button>
        <button onClick={limpiar}>Limpiar</button>
      </div>

      <h2>Resultado: {resultado}</h2>
    </div>
  );
}

export default App;