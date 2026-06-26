import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles.css";

export default function Ex6() {
  const { pais } = useParams();
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [paisSelecionado, setPaisSelecionado] = useState(
    pais || ""
  );

  useEffect(() => {
    async function buscarPaises() {
      try {
        const resposta = await fetch(
          "https://countriesnow.space/api/v0.1/countries/positions"
        );
        const resultado = await resposta.json();

        const dados = resultado.data;

        const paisesOrdenados = dados.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        setPaises(paisesOrdenados);
      } catch (erro) {
        console.error("Erro ao buscar países:", erro);
      } finally {
        setCarregando(false);
      }
    }

    buscarPaises();
  }, []);

  return (
    <div className="card">
      <Link to="/" className="voltar">← Voltar</Link>
      <h1>Exercício 6</h1>

      <label
        htmlFor="paises"
      >
        Selecione um país:
      </label>

      {carregando ? (
        <p>Carregando países...</p>
      ) : (
        <select
          id="paises"
          value={paisSelecionado}
          onChange={(e) => setPaisSelecionado(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        >
          <option value="">Escolha um país</option>

          {paises.map((pais) => (
            <option key={pais.iso2} value={pais.name}>
              {pais.name}
            </option>
          ))}
        </select>
      )}

      <div style={{ marginTop: "20px" }}>
        <small>Total de países carregados: {paises.length}</small>
      </div>
    </div>
  );
}
