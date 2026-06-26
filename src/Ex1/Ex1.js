import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex1({ pergunta, resposta }) {
  const [mostrarResposta, setMostrarResposta] = useState(false);

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>
      <h1 >Exercício 1</h1>
      <p >Pergunta: {pergunta}</p>

      {mostrarResposta && (
        <div >
          <p >Resposta: {resposta}</p>
        </div>
      )}

      <button
        onClick={() => setMostrarResposta(!mostrarResposta)}
        className="btn">
        {mostrarResposta ? "Ocultar resposta" : "Mostrar resposta"}
      </button>
    </div>
  );
}
