import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles.css";

export default function Ex9() {
  const { nome, email, telefone } = useParams();

  const [nomeInput, setNome] = useState(nome || "");
  const [emailInput, setEmail] = useState(email || "");
  const [telefoneInput, setTelefone] = useState(telefone || "");
  const [dados, setDados] = useState(null);

  function enviarFormulario(e) {
    e.preventDefault();

    setDados({
      nome: nomeInput,
      email: emailInput,
      telefone: telefoneInput,
    });
  }

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>
      <h1>Exercício 9</h1>
      <form onSubmit={enviarFormulario}>
        <div>
          <label>Nome:</label>
          <br />
          <input
            type="text"
            value={nomeInput}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            value={emailInput}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label>Telefone:</label>
          <br />
          <input
            type="tel"
            value={telefoneInput}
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

          <pre>{JSON.stringify(dados, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
