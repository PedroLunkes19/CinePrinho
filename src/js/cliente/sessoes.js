import { abrirPoltronas } from "./poltronas.js";
import { obterPoster } from "../services/filmesService.js";

const modal = document.getElementById("modal-sessao");
const horarios = document.getElementById("horarios");
const botaoPoltronas = document.getElementById("escolher-poltronas");

const HORARIOS = ["16:00", "19:00", "21:30"];

let filmeSelecionado = null;
let horarioSelecionado = null;

export function abrirSessoes(filme) {
    filmeSelecionado = filme;
    horarioSelecionado = null;

    botaoPoltronas.disabled = true;

    document.getElementById("modal-titulo").textContent =
        filme.title;

    document.getElementById("modal-sinopse").textContent =
        filme.overview;

    document.getElementById("modal-avaliacao").textContent =
        `★ ${filme.vote_average.toFixed(1)}`;

    const imagem = document.getElementById("modal-poster");
    const poster = obterPoster(filme.poster_path);

    imagem.alt = filme.title;

    if (poster) {
        imagem.src = poster;
    } else {
        imagem.removeAttribute("src");
    }

    exibirHorarios();

    modal.showModal();
}

function exibirHorarios() {
    horarios.innerHTML = "";

    HORARIOS.forEach(horario => {
        const botao = document.createElement("button");

        botao.textContent = horario;

        botao.addEventListener("click", () => {
            selecionarHorario(horario);
        });

        horarios.appendChild(botao);
    });
}

function selecionarHorario(horario) {
    horarioSelecionado = horario;

    const botoes = horarios.querySelectorAll("button");

    botoes.forEach(botao => {
        botao.classList.toggle(
            "selecionado",
            botao.textContent === horario
        );
    });

    botaoPoltronas.disabled = false;
}

document.getElementById("fechar-modal")
    .addEventListener("click", () => {
        modal.close();
    });

botaoPoltronas.addEventListener("click", async () => {

    modal.close();

    await abrirPoltronas(
        filmeSelecionado,
        horarioSelecionado
    );
});