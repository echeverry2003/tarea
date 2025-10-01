import { useState } from "react";
import "./numero.css";

// Función para verificar si un número es primo
function esPrimo(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

export default function Mecanismo() {
  const [entrada, setEntrada] = useState("");
  const [numeros, setNumeros] = useState([]);

  const manejarCambio = (e) => {
    setEntrada(e.target.value);
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    // Convertir la entrada en lista de números
    const lista = entrada
      .split(",")
      .map((n) => parseInt(n.trim()))
      .filter((n) => !isNaN(n));
    setNumeros(lista);
  };

  const obtenerClaseNumero = (n) => {
    if (esPrimo(n)) return "numero-primo";
    return n % 2 === 0 ? "numero-par" : "numero-impar";
  };

  return (
    <div className="contenedor">
      <h1>Visualizador de Números</h1>
      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          value={entrada}
          onChange={manejarCambio}
          placeholder="Ejemplo: 2, 3, 4, 5, 10"
        />
        <button type="submit">Mostrar</button>
      </form>

      <div className="numeros-lista">
        {numeros.map((n, i) => (
          <div key={i} className={`numero ${obtenerClaseNumero(n)}`}>
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}
