import { Link } from "react-router-dom";

export default function Ex16() {
  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>

      <h1>Exercício 16</h1>

      <p>
        <Link
          to="/formulario/Juliana/juliana@email.com/11999999999"
          className="btn"
        >
          Formulário Preenchido
        </Link>
      </p>
    </div>
  );
}