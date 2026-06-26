import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex15() {
  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>

      <h1>Exercício 15</h1>

      <p>
        <Link to="/pais/Brazil" className="btn">
          Brasil Selecionado
        </Link>
      </p>
    </div>
  );
}