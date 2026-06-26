import Ex1 from "../Ex1/Ex1";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Ex4() {
  return (
    <div className="card">
      <Ex1
      pergunta="Quais são as desvantagens de implementar um inline event?"
      resposta="Inline events podem deixar o código mais difícil de ler e manter, misturando lógica com interface. Além disso, dificultam a reutilização de funções e podem prejudicar a organização da aplicação."
    />
    </div>
    
  );
}