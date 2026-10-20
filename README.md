# Estrutura Inicial do Projeto

O **CinePrinho** é um **sistema web** para **gerenciamento e consulta de ingressos de cinema**

O projeto tem como objetivo simular o funcionamento de um sistema de ingressos de cinema, permitindo que administradores gerenciem os ingressos disponíveis e que clientes consultem e selecionem esses ingressos.

---

## Perfis de Usuário

### Cliente
O **cliente** é o usuário que **acessa o sistema** para consultar os ingressos disponíveis.

Funcionalidades previstas:

- Visualizar os ingressos disponíveis.
- Consultar informações dos ingressos.
- Pesquisar e filtrar ingressos.
- Selecionar ingressos para uma compra simulada.
- Visualizar os ingressos selecionados ou adquiridos na simulação.
- Consultar os detalhes de cada ingresso.

### Admin

O **administrador** é responsável pelo **gerenciamento dos ingressos** cadastrados no sistema.

Funcionalidades previstas:

- Visualizar o painel administrativo.
- Cadastrar novos ingressos.
- Listar todos os ingressos cadastrados.
- Consultar os detalhes de um ingresso.
- Editar informações de ingressos existentes.
- Excluir ingressos.
- Controlar a disponibilidade dos ingressos.

---

## Estrutura de Diretórios
```
CinePrinho/
├── src/
│   ├── index.html
│   ├── pages/
│   │   ├── cliente/
│   │   │   ├── ingressos.html
│   │   │   └── meus-ingressos.html
│   │   └── admin/
│   │       ├── dashboard.html
│   │       └── ingressos.html
│   ├── css/
│   │   ├── global.css
│   │   ├── cliente.css
│   │   └── admin.css
│   ├── js/
│   │   ├── app.js
│   │   ├── cliente/
│   │   │   └── ingressos.js
│   │   ├── admin/
│   │   │   └── ingressos.js
│   │   ├── services/
│   │   │   └── ingressoService.js
│   │   └── utils/
│   │       └── storage.js
│   └── assets/
│       ├── img/
│       └── icons/
└── README.md
```
---

## Responsabilidade dos Arquivos

#### Diretório src/
- Contém todos os arquivos da aplicação web.

#### src/index.html
- Página inicial do sistema. Será responsável por apresentar a entrada do CinePrinho e direcionar o usuário para a área do cliente ou do administrador, conforme a navegação implementada.

#### src/pages/cliente/
Contém as páginas destinadas aos clientes.

- ingressos.html: apresenta os ingressos disponíveis para consulta e seleção.
- meus-ingressos.html: apresenta os ingressos associados ao cliente na simulação.

#### src/pages/admin/
Contém as páginas destinadas à administração do sistema.

- dashboard.html: apresenta uma visão geral dos ingressos cadastrados e das informações administrativas.
- ingressos.html: disponibiliza a interface de gerenciamento dos ingressos, incluindo cadastro, listagem, edição e exclusão.

#### src/css/
Centraliza os arquivos de estilização.

- global.css: estilos compartilhados, variáveis CSS, tipografia, cores, botões e componentes comuns.
- cliente.css: estilos específicos das páginas do cliente.
- admin.css: estilos específicos do painel administrativo.

#### src/js/
Centraliza os scripts e a lógica da aplicação.

- app.js: inicialização geral da aplicação e funcionalidades compartilhadas.
- cliente/ingressos.js: carregamento, pesquisa, filtragem e seleção dos ingressos pelo cliente.
- admin/ingressos.js: implementação das ações administrativas de cadastro, consulta, edição e exclusão.
- services/ingressoService.js: centralização das operações de negócio relacionadas aos ingressos.
- utils/storage.js: funções auxiliares para persistência e recuperação de dados locais.

#### src/assets/
Armazena os recursos visuais do sistema.

- img/: imagens, banners e materiais visuais.
- icons/: ícones utilizados na interface.
