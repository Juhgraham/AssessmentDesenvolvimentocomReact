import { faker } from "@faker-js/faker";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex7() {
  const [busca, setBusca] = useState("");

  const produtos = useMemo(() => {
    return Array.from(
      { length: 100 },
      () => faker.commerce.productName()
    );
  }, []);

  const produtosFiltrados = produtos.filter((produto) =>
    produto.toLowerCase().startsWith(busca.toLowerCase())
  );

  return (
    <div className="card">
      <Link to="/"  className="voltar">
        ← Voltar
      </Link>
      <br />
      <h1>Exercício 7</h1>
      <input
        type="text"
        placeholder="Digite o nome do produto"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      {produtosFiltrados.map((produto, index) => (
        <p key={index}>{produto}</p>
      ))}
    </div>
  );
}