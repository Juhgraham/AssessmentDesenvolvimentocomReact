import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex14() {
  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>

      <h1>Exercício 14</h1>

      <p>
        <Link to="/usuario/admin" className="btn">
          Administrador Selecionado
        </Link>
      </p>

      <br />

      <p>
        <Link to="/usuario/colaborador" className="btn">
          Colaborador Selecionado
        </Link>
      </p>
    </div>
  );
}