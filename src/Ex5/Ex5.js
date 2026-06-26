import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles.css";

export default function Ex5() {
  const { tipo } = useParams();

  const [admin, setAdmin] = useState(
    tipo === "admin"
  );

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>

      <br />

      <h1>Exercício 5</h1>

      <label>
        <input
          type="checkbox"
          checked={admin}
          onChange={() => setAdmin(!admin)}
        />
        Administrador
      </label>

      <p>
        {admin
          ? "O usuário atual é Administrador"
          : "O usuário atual é Colaborador"}
      </p>
    </div>
  );
}