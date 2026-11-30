
# Abbey Road Records

Projeto desenvolvido para as avaliações P1 e P2 da disciplina de Programação na Web, com foco no desenvolvimento de uma loja virtual de discos de vinil.

Na P1, foi desenvolvido o frontend da aplicação. Na P2, foram implementadas APIs RESTful, integração com banco de dados MySQL e comunicação entre frontend e backend.

---

## Instituição

Faculdade de Tecnologia do Estado de São Paulo - FATEC

### Disciplina
Programação na Web

### Avaliação
P2 - Desenvolvimento Full Stack e integração com banco de dados

### Professor
Norton Glaser

### Alunos
- Kamily Oliveira
- Rafael Kenzo

---

## Sobre o projeto

O Abbey Road Records é uma loja virtual de discos de vinil desenvolvida como projeto acadêmico.

A aplicação apresenta um catálogo de discos de diferentes gêneros e artistas, permitindo ao usuário navegar pelos produtos, visualizar promoções, utilizar filtros, acessar informações detalhadas e realizar pedidos.

O projeto utiliza uma arquitetura composta por frontend, backend e banco de dados.

---

## Funcionalidades do Frontend

- Página inicial
- Catálogo de discos
- Página de promoções
- Filtros por categoria e artista
- Paginação de produtos
- Página de detalhes do produto
- Interface de login
- Interface de cadastro de usuário
- Carrinho de compras integrado ao banco de dados
- Alteração da quantidade de produtos na cesta
- Remoção de produtos da cesta
- Finalização de pedidos
- Layout responsivo
- Recursos de acessibilidade
- Navegação utilizando Angular Router

---

## Funcionalidades do Backend

- Desenvolvimento de APIs RESTful
- CRUD de produtos
- Consulta de produtos em promoção
- Cadastro de usuários
- Proteção de senhas utilizando Bcrypt
- Autenticação utilizando JWT
- Middleware de autenticação
- Consulta de perfil do usuário
- Adição de produtos ao carrinho
- Atualização de quantidade
- Remoção de produtos
- Limpeza do carrinho
- Validação de estoque
- Registro de pedidos
- Baixa automática de estoque
- Integração com banco de dados MySQL

---

## Tecnologias utilizadas

### Frontend

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap
- Angular Router
- HttpClient
- RxJS

### Backend

- Node.js
- Express
- JavaScript
- MySQL2
- JSON Web Token (JWT)
- Bcrypt
- Dotenv
- CORS
- Nodemon

### Banco de dados

- MySQL
- MySQL Workbench
- SQL

### Versionamento

- Git
- GitHub

---

## Arquitetura do sistema

```text
Frontend Angular
        |
        | Requisições HTTP / JSON
        |
Backend Node.js / Express
        |
        | Consultas SQL
        |
Banco de dados MySQL
```

O frontend realiza requisições HTTP para as APIs RESTful disponibilizadas pelo backend.

O backend é responsável pelas regras de negócio, autenticação, validação dos dados e comunicação com o banco de dados MySQL.

---

## Estrutura do projeto

```text
P1_Prog_Web/
├── backend/
│   ├── middlewares/
│   │   └── auth.middleware.js
│   ├── routes/
│   │   ├── produtos.routes.js
│   │   ├── usuarios.routes.js
│   │   ├── carrinho.routes.js
│   │   └── pedidos.routes.js
│   ├── .env.example
│   ├── database.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── database/
│   └── abbey_road.sql
├── public/
├── src/
│   └── app/
│       ├── cesta/
│       ├── discos/
│       ├── promocoes/
│       ├── cadastro/
│       ├── login/
│       ├── model/
│       └── services/
├── angular.json
├── package.json
├── .gitignore
└── README.md
```

---

## Banco de dados

O banco de dados utilizado no projeto é denominado `abbey_road`.

Possui seis tabelas relacionadas:

| Tabela | Responsabilidade |
| --- | --- |
| produtos | Armazenamento dos discos |
| usuarios | Cadastro dos clientes |
| carrinhos | Identificação dos carrinhos |
| itens_carrinho | Produtos adicionados ao carrinho |
| pedidos | Registro das compras |
| itens_pedido | Produtos de cada pedido |

O banco de dados utiliza chaves primárias, chaves estrangeiras, restrições de integridade e transações SQL.

O arquivo contendo a estrutura e os dados de demonstração está disponível em:

```text
database/abbey_road.sql
```

---

## Principais endpoints da API

### Produtos

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/produtos | Listar produtos |
| GET | /api/produtos/promocoes | Listar promoções |
| GET | /api/produtos/:codigo | Consultar produto |
| POST | /api/produtos | Cadastrar produto |
| PUT | /api/produtos/:codigo | Atualizar produto |
| DELETE | /api/produtos/:codigo | Excluir produto |

### Usuários

| Método | Endpoint | Descrição |
| --- | --- | --- |
| POST | /api/usuarios/cadastro | Cadastrar usuário |
| POST | /api/usuarios/login | Autenticar usuário |
| GET | /api/usuarios/perfil | Consultar perfil |

### Carrinho

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | /api/carrinho | Consultar carrinho |
| POST | /api/carrinho/itens | Adicionar produto |
| PUT | /api/carrinho/itens/:codigo | Atualizar quantidade |
| DELETE | /api/carrinho/itens/:codigo | Remover produto |
| DELETE | /api/carrinho | Esvaziar carrinho |

### Pedidos

| Método | Endpoint | Descrição |
| --- | --- | --- |
| POST | /api/pedidos | Finalizar pedido |

---

## Como executar o projeto

### Pré-requisitos

- Node.js compatível com a versão do Angular utilizada
- NPM
- MySQL Server
- MySQL Workbench ou cliente SQL equivalente
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/KamyOliver/P1_Prog_Web.git
cd P1_Prog_Web
```

### 2. Configurar o banco de dados

Abra o MySQL Workbench e estabeleça uma conexão com o servidor MySQL local.

Abra e execute o arquivo:

```text
database/abbey_road.sql
```

O script será responsável pela criação do banco de dados, das tabelas e pela importação dos registros de demonstração.

Recomenda-se utilizar um ambiente de desenvolvimento, pois a importação pode substituir tabelas existentes com os mesmos nomes.

### 3. Configurar o backend

Na pasta principal do projeto, execute:

```bash
cd backend
npm install
cp .env.example .env
```

No Windows, caso necessário, copie o arquivo `.env.example` manualmente e renomeie a cópia para `.env`.

Abra o arquivo `.env` e configure as seguintes variáveis:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=SUA_SENHA_MYSQL
DB_NAME=abbey_road
PORT=3000
JWT_SECRET=SUA_CHAVE_SECRETA
```

Substitua a senha pela senha do servidor MySQL local.

Para gerar uma chave secreta JWT, execute:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copie a chave gerada para a variável JWT_SECRET.

O arquivo `.env` não deve ser publicado no GitHub.

### 4. Iniciar o backend

Dentro da pasta backend, execute:

```bash
node server.js
```

Ou utilize o Nodemon:

```bash
npx nodemon server.js
```

O servidor estará disponível em:

http://localhost:3000

Para verificar o funcionamento da API de produtos, acesse:

http://localhost:3000/api/produtos

### 5. Iniciar o frontend

Abra outro terminal na pasta principal do projeto e execute:

```bash
npm install
npx ng serve
```

O frontend estará disponível em:

http://localhost:4200

O servidor MySQL, o backend e o frontend devem permanecer em execução durante a utilização do sistema.

---

## Demonstração do sistema

Para a demonstração acadêmica, foi utilizado um cliente fictício previamente cadastrado no banco de dados.

### Dados do cliente de teste

- E-mail: teste@example.com
- Senha: Teste12345!

Essas credenciais são exclusivas do cliente fictício e não correspondem às credenciais administrativas do banco de dados.

### Autenticação para demonstração

Com o frontend e o backend em execução, acesse:

http://localhost:4200

Abra o console das ferramentas de desenvolvedor do navegador e execute o seguinte código de autenticação:

```javascript
fetch('http://127.0.0.1:3000/api/usuarios/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'teste@example.com',
    senha: 'Teste12345!'
  })
})
.then(res => res.json())
.then(dados => {
  if (dados.token) {
    sessionStorage.setItem('token', dados.token);
    console.log('Cliente autenticado com sucesso!');
  } else {
    console.error(dados.mensagem);
  }
});
```

Após aparecer a mensagem de autenticação realizada com sucesso, atualize a página.

O token JWT será armazenado temporariamente no sessionStorage do navegador e possui validade de duas horas.

Caso o token expire ou a sessão seja encerrada, repita o procedimento.

### Testar o fluxo de compra

1. Acesse o menu Discos.
2. Escolha um produto que possua estoque disponível.
3. Clique no botão Comprar.
4. Acesse o carrinho de compras.
5. Altere a quantidade do produto, se desejar.
6. Clique em Finalizar compra.
7. Verifique a mensagem de confirmação.

Durante esse processo, o sistema realiza requisições para a API RESTful, que registra as informações no banco de dados.

---

## Verificação da integração com MySQL

Para comprovar o armazenamento dos produtos adicionados ao carrinho, execute no MySQL Workbench:

```sql
USE abbey_road;

SELECT * FROM carrinhos;

SELECT * FROM itens_carrinho;
```

Após finalizar a compra, execute:

```sql
SELECT * FROM pedidos;

SELECT * FROM itens_pedido;

SELECT * FROM itens_carrinho;

SELECT codigo, banda, album, estoque
FROM produtos;
```

Essas consultas permitem verificar:

- Registro dos produtos adicionados ao carrinho.
- Registro dos pedidos realizados.
- Armazenamento dos itens comprados.
- Limpeza automática do carrinho.
- Atualização automática do estoque.

---

## Regras de negócio

- Cada usuário possui no máximo um carrinho.
- O sistema verifica a disponibilidade dos produtos em estoque.
- A quantidade adicionada ao carrinho não pode ultrapassar o estoque disponível.
- Produtos repetidos no carrinho possuem suas quantidades atualizadas.
- O preço com desconto é calculado pelo banco de dados.
- O sistema impede a finalização de pedidos com o carrinho vazio.
- Ao finalizar um pedido, o sistema registra a compra, reduz o estoque e esvazia o carrinho.
- As operações de finalização são realizadas utilizando transações SQL.
- As senhas dos clientes são armazenadas utilizando hashes gerados pelo Bcrypt.

---

## Responsividade e acessibilidade

O projeto utiliza Media Queries para adaptar a interface a diferentes tamanhos de tela, incluindo computadores, tablets e celulares.

Também foram implementados recursos de acessibilidade para melhorar a experiência de navegação dos usuários.

O layout desenvolvido na P1 foi preservado durante a implementação da P2.

---

## Escopo e limitações

O foco da integração da P2 foi o fluxo de compra, desde a adição de produtos ao carrinho pela página Discos até o registro do pedido e a atualização automática do estoque no banco de dados.

A autenticação do cliente no frontend é realizada temporariamente para fins de demonstração acadêmica.

As demais páginas do projeto original foram preservadas, incluindo catálogo, promoções, detalhes, login e cadastro, mas não estão todas integradas às APIs nesta versão.

O pagamento é simulado, sem integração com plataformas financeiras.

O projeto foi desenvolvido para execução local e acadêmica, não sendo destinado à utilização em produção. As operações administrativas de produtos ainda necessitam de controle específico de permissões.

---

## Finalidade acadêmica

O projeto foi desenvolvido para aplicar os conhecimentos adquiridos na disciplina de Programação na Web, envolvendo:

- Desenvolvimento frontend
- Desenvolvimento backend
- APIs RESTful
- Métodos HTTP
- Integração com banco de dados
- Operações CRUD
- Banco de dados relacional
- Autenticação com JWT
- Regras de negócio
- Transações SQL
- Desenvolvimento Full Stack
- Versionamento de código

---

## Desenvolvedores

- Kamily Oliveira
- Rafael Kenzo

FATEC - Faculdade de Tecnologia do Estado de São Paulo

2026
