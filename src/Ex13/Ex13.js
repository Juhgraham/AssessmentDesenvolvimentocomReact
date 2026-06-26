import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from "./Menu";

import Ex1 from "../Ex1/Ex1";
import Ex2 from "../Ex2/Ex2";
import Ex3 from "../Ex3/Ex3";
import Ex4 from "../Ex4/Ex4";
import Ex5 from "../Ex5/Ex5";
import Ex6 from "../Ex6/Ex6";
import Ex7 from "../Ex7/Ex7";
import Ex8 from "../Ex8/Ex8";
import Ex9 from "../Ex9/Ex9";
import Ex10 from "../Ex10/Ex10";
import Ex11 from "../Ex11/Ex11";
import Ex12 from "../Ex12/Ex12";
import Ex14 from "../Ex14/Ex14";
import Ex16 from "../Ex16/Ex16";
import Ex15 from "../Ex15/Ex15";

export default function Ex13() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />

        <Route
          path="/ex1"
          element={
            <Ex1
              pergunta="O que é React?"
              resposta="React é uma biblioteca JavaScript para criação de interfaces."
            />
          }
        />

        <Route path="/ex2" element={<Ex2 />} />
        <Route path="/ex3" element={<Ex3 />} />
        <Route path="/ex4" element={<Ex4 />} />
        <Route path="/ex5" element={<Ex5 />} />
        <Route path="/ex6" element={<Ex6 />} />
        <Route path="/ex7" element={<Ex7 />} />
        <Route path="/ex8" element={<Ex8 />} />
        <Route path="/ex9" element={<Ex9 />} />
        <Route path="/ex10" element={<Ex10 />} />
        <Route path="/ex11" element={<Ex11 />} />
        <Route path="/ex12" element={<Ex12 />} />
        <Route path="/ex14" element={<Ex14 />} />
        <Route path="/usuario/:tipo" element={<Ex5 />} />
        <Route path="/ex15" element={<Ex15 />} />

        <Route path="/pais/:pais" element={<Ex6 />} />

        <Route path="/ex16" element={<Ex16 />} />
        <Route path="/formulario/:nome/:email/:telefone" element={<Ex9 />} />
      </Routes>
    </BrowserRouter>
  );
}
