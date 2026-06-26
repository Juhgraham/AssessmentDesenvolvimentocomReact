import { Link } from "react-router-dom";
import styles from "./Menu.module.css";

export default function Menu() {
  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Lista de Exercícios</h1>

      <div className={styles.lista}>
        <Link className={styles.link} to="/ex1">
          Exercício 1
        </Link>
        <Link className={styles.link} to="/ex2">
          Exercício 2
        </Link>
        <Link className={styles.link} to="/ex3">
          Exercício 3
        </Link>
        <Link className={styles.link} to="/ex4">
          Exercício 4
        </Link>
        <Link className={styles.link} to="/ex5">
          Exercício 5
        </Link>
        <Link className={styles.link} to="/ex6">
          Exercício 6
        </Link>
        <Link className={styles.link} to="/ex7">
          Exercício 7
        </Link>
        <Link className={styles.link} to="/ex8">
          Exercício 8
        </Link>
        <Link className={styles.link} to="/ex9">
          Exercício 9
        </Link>
        <Link className={styles.link} to="/ex10">
          Exercício 10
        </Link>
        <Link className={styles.link} to="/ex11">
          Exercício 11
        </Link>
        <Link className={styles.link} to="/ex12">
          Exercício 12
        </Link>
        <Link className={styles.link} to="/ex14">
          Exercício 14
        </Link>
        <Link className={styles.link} to="/ex15">
          Exercício 15
        </Link>
        <Link className={styles.link} to="/ex16">
          Exercício 16
        </Link>
      </div>
    </div>
  );
}
