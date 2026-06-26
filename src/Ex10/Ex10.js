import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex10() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dados, setDados] = useState(null);

  function enviar(e) {
    e.preventDefault();

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();
    const telefoneLimpo = telefone.trim();

    if (!nomeLimpo || !emailLimpo) {
      alert("Nome e Email são obrigatórios!!");
      return;
    }

    if (telefoneLimpo && isNaN(telefoneLimpo)) {
      alert("Telefone deve conter apenas números");
      return;
    }

    setDados({
      nome: nomeLimpo,
      email: emailLimpo,
      telefone: telefoneLimpo
    });
  }

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>
      <h1>Exercício 10</h1>
      <form onSubmit={enviar}>
        <div>
          <label>Nome:</label>
          <br />
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Telefone:</label>
          <br />
          <input
            type="text"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>

        <br />

        <button type="submit" className="btn">
          Enviar
        </button>
      </form>

      {dados && (
        <div>
          <h3>JSON Gerado:</h3>

          <pre>
            {JSON.stringify(dados, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}