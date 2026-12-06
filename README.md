# CinePrinho

O **CinePrinho** é um sistema web de consulta de filmes e gerenciamento de ingressos de cinema, desenvolvido como projeto educacional utilizando JavaScript e APIs REST.

O projeto simula uma bilheteria de cinema: o cliente consulta filmes em cartaz, escolhe uma sessão, seleciona suas poltronas e realiza uma compra simulada. Também pode consultar, alterar e cancelar seus ingressos.

## Funcionalidades

- Consultar filmes em cartaz através da API da TMDB.
- Pesquisar filmes pelo título.
- Visualizar pôsteres, sinopses e avaliações.
- Selecionar o horário da sessão.
- Selecionar poltronas em um mapa interativo.
- Consultar a disponibilidade de poltronas por filme e horário.
- Calcular automaticamente a quantidade de ingressos e o valor total.
- Realizar compras simuladas.
- Consultar os ingressos adquiridos.
- Alterar as poltronas de uma reserva existente.
- Cancelar reservas e liberar as poltronas correspondentes.

## Tecnologias utilizadas

- **HTML5:** estrutura das páginas e janelas modais.
- **CSS3:** estilização e responsividade da interface.
- **JavaScript:** manipulação do DOM, eventos, módulos e requisições HTTP com `fetch`.
- **Node.js e Express:** servidor web e intermediação das consultas à TMDB.
- **dotenv:** carregamento do token da API a partir de variáveis de ambiente.
- **JSON Server (0.17.4):** API REST local e persistência dos ingressos no arquivo `db.json`.
- **TMDB (The Movie Database):** fonte de informações e pôsteres dos filmes.

## Estrutura de diretórios

```text
CinePrinho/
├── src/
│   ├── index.html
│   ├── pages/
│   │   └── cliente/
│   │       └── meus-ingressos.html
│   ├── css/
│   │   ├── global.css
│   │   ├── catalogo.css
│   │   ├── sessoes.css
│   │   ├── poltronas.css
│   │   ├── ingressos.css
│   │   └── cliente.css
│   └── js/
│       ├── app.js
│       ├── cliente/
│       │   ├── sessoes.js
│       │   ├── poltronas.js
│       │   └── meus-ingressos.js
│       ├── services/
│       │   ├── filmesService.js
│       │   └── ingressosService.js
│       └── utils/
│           └── storage.js
├── server.js
├── db.json
├── package.json
├── package-lock.json
├── .env
└── README.md
```

Os arquivos `cliente.css` e `storage.js` permanecem na estrutura original, mas estão vazios e não são utilizados atualmente. A pasta `node_modules/`, gerada pelo npm, foi omitida da árvore.

## Responsabilidade dos arquivos

### Páginas HTML

| Arquivo | Responsabilidade |
| --- | --- |
| `src/index.html` | Catálogo de filmes em cartaz, pesquisa e modais de sessão e poltronas. |
| `src/pages/cliente/meus-ingressos.html` | Listagem dos bilhetes adquiridos e modal para edição de poltronas. |

### CSS

| Arquivo | Responsabilidade |
| --- | --- |
| `global.css` | Estilos compartilhados, cores, cabeçalho, navegação e rodapé. |
| `catalogo.css` | Campo de pesquisa e cards dos filmes. |
| `sessoes.css` | Modal de detalhes do filme e escolha de horário. |
| `poltronas.css` | Mapa interativo de assentos, legenda e resumo da compra. |
| `ingressos.css` | Estilização dos bilhetes digitais e seus botões. |
| `cliente.css` | Arquivo vazio, atualmente sem uso. |

### JavaScript

| Arquivo | Responsabilidade |
| --- | --- |
| `app.js` | Carrega, exibe e filtra os filmes do catálogo. |
| `cliente/sessoes.js` | Exibe os detalhes do filme, controla a seleção de horário e abre o modal de poltronas. |
| `cliente/poltronas.js` | Gera as poltronas, consulta a ocupação, controla a seleção, calcula valores e registra ou altera reservas. |
| `cliente/meus-ingressos.js` | Lista os ingressos e controla as ações de edição e cancelamento. |
| `services/filmesService.js` | Consulta a rota `/filmes` e monta as URLs dos pôsteres. |
| `services/ingressosService.js` | Centraliza as quatro operações do CRUD de ingressos. |
| `utils/storage.js` | Arquivo vazio, atualmente sem uso. |

### Servidor e configuração

| Arquivo | Responsabilidade |
| --- | --- |
| `server.js` | Disponibiliza o frontend e a rota GET `/filmes`, que consulta a TMDB. |
| `db.json` | Armazena as reservas na coleção `ingressos`. |
| `package.json` | Define as informações e dependências do projeto. |
| `package-lock.json` | Registra as versões resolvidas das dependências. |
| `.env` | Armazena o token privado `TMDB_TOKEN`. |

## Integração com APIs

### TMDB

A aplicação consulta os filmes em cartaz na região brasileira, solicitando informações em português.

```text
GET https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&region=BR
```

O Express recebe a requisição do frontend em `GET /filmes`, adiciona o token de autenticação, consulta a TMDB e retorna o array `results` ao navegador.

As imagens são carregadas a partir de:

```text
https://image.tmdb.org/t/p/w500
```

Documentação: https://developer.themoviedb.org/docs/getting-started

Este projeto utiliza dados da TMDB e não é endossado nem certificado pela TMDB.

### JSON Server — CRUD de ingressos

A API local está disponível em `http://localhost:3000/ingressos`.

| Operação | Método HTTP | Rota | Função |
| --- | --- | --- | --- |
| Create | POST | `/ingressos` | `comprarIngresso(ingresso)` |
| Read | GET | `/ingressos` | `listarIngressos()` |
| Update | PATCH | `/ingressos/:id` | `alterarIngresso(id, dados)` |
| Delete | DELETE | `/ingressos/:id` | `cancelarIngresso(id)` |

Ao comprar um ingresso, o sistema registra a reserva. A edição atualiza as poltronas e o valor total sem criar um novo registro. O cancelamento exclui a reserva, tornando suas poltronas disponíveis novamente.

Documentação: https://github.com/typicode/json-server/tree/v0.17.4

## Modelo de dados

Exemplo ilustrativo de uma reserva armazenada no `db.json`:

```json
{
  "ingressos": [
    {
      "id": 1,
      "filmeId": 157336,
      "titulo": "Interestelar",
      "poster": "/imagem.jpg",
      "horario": "19:00",
      "poltronas": ["D4", "D5"],
      "precoUnitario": 25,
      "valorTotal": 50
    }
  ]
}
```

O ID é gerado pelo JSON Server. A disponibilidade das poltronas é calculada a partir das reservas do mesmo filme e horário. Durante a edição, o próprio ingresso é excluído dessa consulta para que seus assentos possam ser selecionados novamente.

## Como executar

### Pré-requisitos

- Node.js 22 ou superior, com npm.
- Conexão com a internet para consultar a TMDB.
- Conta na TMDB com um API Read Access Token.

### 1. Instalar as dependências

Na raiz do projeto:

```bash
npm install
```

### 2. Configurar o token

Crie um arquivo `.env` na raiz do projeto, ao lado de `server.js`, e adicione:

```env
TMDB_TOKEN=SEU_TOKEN_AQUI
```

O token pode ser obtido em https://www.themoviedb.org/settings/api.

Não publique o token no GitHub. Crie um `.gitignore` na raiz, caso ainda não exista, contendo:

```gitignore
node_modules/
.env
```

### 3. Configurar o banco de dados

O projeto já possui um `db.json`. Para uma instalação sem reservas, seu conteúdo inicial pode ser:

```json
{
  "ingressos": []
}
```

Não substitua o conteúdo caso queira preservar as reservas existentes.

### 4. Iniciar os servidores

Abra dois terminais na raiz do projeto.

**Terminal 1 — JSON Server:**

```bash
npx json-server --watch db.json --port 3000
```

**Terminal 2 — Express:**

```bash
node server.js
```

Mantenha os dois servidores em execução.

### 5. Acessar a aplicação

| Endereço | Finalidade |
| --- | --- |
| http://localhost:3001 | Catálogo de filmes |
| http://localhost:3001/pages/cliente/meus-ingressos.html | Meus ingressos |
| http://localhost:3001/filmes | Consulta dos filmes da TMDB |
| http://localhost:3000/ingressos | API REST dos ingressos |

Não é necessário utilizar o Live Server, pois o Express já disponibiliza os arquivos da aplicação.

## Fluxo de utilização

1. Acessar o catálogo e selecionar um filme.
2. Escolher um dos horários disponíveis.
3. Selecionar as poltronas livres e conferir o valor total.
4. Confirmar a compra simulada.
5. Acessar **Meus ingressos** para consultar, alterar ou cancelar a reserva.

## Escopo e limitações

O CinePrinho é uma simulação educacional voltada exclusivamente ao cliente, sem área administrativa. Cada filme possui três horários fictícios (16:00, 19:00 e 21:30), uma sala virtual de 48 poltronas (6 fileiras de 8 lugares) e preço fixo de R$ 25,00 por ingresso.

A programação não possui seleção de datas. Não há autenticação, separação de reservas por usuário, pagamentos reais ou garantia de consistência entre compras simultâneas. Os horários e a ocupação são definidos pela aplicação, não pela TMDB.
