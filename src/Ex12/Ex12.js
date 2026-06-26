import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex12() {
  const { register, handleSubmit } = useForm();
  const [dados, setDados] = useState(null);

  function enviar(data) {
    setDados(data);
  }

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>
      <h1>Exercício 12</h1>
      <form onSubmit={handleSubmit(enviar)}>
        <div>
          <label>Nome:</label>
          <br />
          <input
            type="text"
            {...register("nome", {
              required: true,
              validate: (value) => value.trim() !== ""
            })}
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            {...register("email", {
              required: true,
              validate: (value) => value.trim() !== ""
            })}
          />
        </div>

        <br />

        <div>
          <label>Telefone:</label>
          <br />
          <input
            type="text"
            {...register("telefone", {
              pattern: /^[0-9]*$/
            })}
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