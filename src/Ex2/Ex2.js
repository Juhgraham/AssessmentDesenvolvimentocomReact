import { Link } from "react-router-dom";


export default function Ex2() {
  return (
    <div className="card">
      <Link to="/" className="voltar">← Voltar</Link>
      <h1 >Exercício 2</h1>
      <button
        onClick={() => alert("Você clicou no botão!")}
        className="btn">
        Clique aqui
      </button>
    </div>
  );
}