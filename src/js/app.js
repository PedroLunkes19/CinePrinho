import { abrirSessoes } from "./cliente/sessoes.js";
import { listarFilmes, obterPoster } from "./services/filmesService.js";

const catalogo = document.getElementById("catalogo");
const pesquisa = document.getElementById("pesquisa");

let filmes = [];

function exibirFilmes(lista) {
    catalogo.innerHTML = "";

    lista.forEach(filme => {
        const card = document.createElement("article");
        card.classList.add("filme-card");

        const imagem = document.createElement("img");
        const poster = obterPoster(filme.poster_path);

        if (poster) {
            imagem.src = poster;
        }

        imagem.alt = filme.title;

        const titulo = document.createElement("h3");
        titulo.textContent = filme.title;

        const avaliacao = document.createElement("p");
        avaliacao.textContent = 
            `★ ${filme.vote_average.toFixed(1)}`;

        const botao = document.createElement("button");
        botao.textContent = "Ver sessões";
        botao.addEventListener("click", () => { abrirSessoes(filme); });

        card.append(imagem, titulo, avaliacao, botao);

        catalogo.appendChild(card);
    });

    if (lista.length === 0) {
        catalogo.textContent = "Nenhum filme encontrado.";
    }
}

async function carregarFilmes() {
    catalogo.textContent = "Carregando filmes...";

    try {
        filmes = await listarFilmes();

        exibirFilmes(filmes);
    } catch (erro) {
        catalogo.textContent = "Erro ao carregar filmes.";
        console.error(erro);
    }
}

pesquisa.addEventListener("input", () => {
    const texto = pesquisa.value.toLowerCase();

    const filtrados = filmes.filter(filme =>
        filme.title.toLowerCase().includes(texto)
    );

    exibirFilmes(filtrados);
});

carregarFilmes();
