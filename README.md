# 📚 Exercícios de React — Faculdade

Coleção de exercícios práticos desenvolvidos em React para a disciplina de desenvolvimento front-end. Cada exercício aborda um conceito específico da biblioteca.

## 🛠️ Tecnologias utilizadas

- [React](https://react.dev/)
- [React Router DOM](https://reactrouter.com/) — navegação entre exercícios
- [React Hook Form](https://react-hook-form.com/) — gerenciamento de formulários (Ex11 e Ex12)
- [Faker.js](https://fakerjs.dev/) — geração de dados falsos (Ex7)
- [REST Countries API](https://restcountries.com/) — listagem de países (Ex6)
- [TheMealDB API](https://www.themealdb.com/) — categorias de refeições (Ex8)

## 📁 Estrutura do projeto

```
src/
├── App.js
├── index.js
├── styles.css
├── Ex1/   # Card com pergunta e resposta
├── Ex2/   # Botão com evento onClick
├── Ex3/   # useState com mensagem de feedback
├── Ex4/   # Reutilização de componente (Ex1)
├── Ex5/   # Checkbox com renderização condicional
├── Ex6/   # useEffect + fetch (API de países)
├── Ex7/   # useMemo + filtro de lista
├── Ex8/   # useEffect + fetch (API de refeições)
├── Ex9/   # Formulário controlado simples
├── Ex10/  # Formulário controlado com validação manual
├── Ex11/  # Formulário com React Hook Form
├── Ex12/  # Formulário com React Hook Form + validações
└── Ex13/  # Roteamento geral com React Router (menu principal)
```

## 📝 Descrição dos exercícios

| # | Conceito principal | Descrição |
|---|---|---|
| Ex1 | Props + useState | Card que recebe `pergunta` e `resposta` via props e alterna a visibilidade da resposta |
| Ex2 | Eventos | Botão simples que dispara um `alert` ao ser clicado |
| Ex3 | useState + evento | Botão que atualiza uma mensagem na tela ao ser clicado |
| Ex4 | Reutilização de componentes | Reutiliza o componente `Ex1` com props diferentes |
| Ex5 | Renderização condicional | Checkbox que alterna o papel do usuário entre Administrador e Colaborador |
| Ex6 | useEffect + fetch | Busca lista de países da REST Countries API e exibe em um `<select>` |
| Ex7 | useMemo + filtro | Lista de 100 produtos gerados com Faker.js, filtrável por digitação |
| Ex8 | useEffect + fetch | Busca categorias da TheMealDB e exibe imagem e descrição da categoria selecionada |
| Ex9 | Formulário controlado | Formulário com nome, email e telefone que exibe os dados em JSON ao enviar |
| Ex10 | Validação manual | Mesmo formulário do Ex9, com validação manual dos campos obrigatórios e formato do telefone |
| Ex11 | React Hook Form | Formulário com nome, email e telefone usando `react-hook-form` |
| Ex12 | React Hook Form + validação | Mesmo formulário do Ex11, com regras de validação (`required`, `pattern`) |
| Ex13 | React Router | Menu principal com roteamento para todos os exercícios anteriores |

## 🚀 Como rodar o projeto

**Pré-requisitos:** Node.js instalado na máquina.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/nome-do-repo.git

# Entre na pasta
cd nome-do-repo

# Instale as dependências
npm install

# Inicie o projeto
npm start
```

O projeto abrirá em `http://localhost:3000`.

## 🔗 Alternativa — CodeSandbox

O projeto também pode ser visualizado diretamente no [CodeSandbox](https://codesandbox.io/p/sandbox/compassionate-nightingale-k56zpl) sem precisar instalar nada localmente.
