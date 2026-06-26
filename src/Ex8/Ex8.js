import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex8() {
  const [categorias, setCategorias] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

  useEffect(() => {
    async function buscarCategorias() {
      const resposta = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );

      const dados = await resposta.json();

      setCategorias(dados.categories);
      setCategoriaSelecionada(dados.categories[0]);
    }

    buscarCategorias();
  }, []);

  function selecionarCategoria(event) {
    const categoria = categorias.find(
      (cat) => cat.idCategory === event.target.value
    );

    setCategoriaSelecionada(categoria);
  }

  return (
    <div className="card">
      <Link to="/" className="voltar">
        ← Voltar
      </Link>
      <h1>Exercício 8</h1>
      <br />
      <select onChange={selecionarCategoria} style={{ padding: "8px", width: "250px" }}>
        {categorias.map((categoria) => (
          <option
            key={categoria.idCategory}
            value={categoria.idCategory}
          >
            {categoria.strCategory}
          </option>
        ))}
      </select>

      {categoriaSelecionada && (
        <div>
          <h2>{categoriaSelecionada.strCategory}</h2>

          <img
            src={categoriaSelecionada.strCategoryThumb}
            alt={categoriaSelecionada.strCategory}
            width="200"
          />

          <p>{categoriaSelecionada.strCategoryDescription}</p>
        </div>
      )}
    </div>
  );
}