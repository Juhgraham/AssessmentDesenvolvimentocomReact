import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";


export default function Ex3() {
  const [mensagem, setMensagem] = useState("");

  function handleClick() {
    setMensagem("Botão clicado com sucesso!");
  }

  return (
    <div className="card" >
     <Link to="/" className="voltar">← Voltar</Link>
      <h1>Exercício 3</h1>
      <button onClick={handleClick} className="btn">
        Clique aqui
      </button>
      <p >{mensagem}</p>
    </div>
  );
}
