import { listarIngressos, cancelarIngresso } from "../services/ingressosService.js";
import { obterPoster } from "../services/filmesService.js";
import { abrirPoltronas } from "./poltronas.js";

const lista = document.getElementById("lista-ingressos");

async function carregarIngressos() {

    lista.textContent = "Carregando ingressos...";

    try {
        const ingressos = await listarIngressos();

        exibirIngressos(ingressos);

    } catch (erro) {
        lista.textContent = "Erro ao carregar ingressos.";
        console.error(erro);
    }
}


function exibirIngressos(ingressos) {

    lista.innerHTML = "";

    if (ingressos.length === 0) {
        lista.textContent = "Você ainda não possui ingressos.";
        return;
    }

    ingressos.forEach(ingresso => {

        const bilhete = document.createElement("article");

        bilhete.classList.add("bilhete");

        bilhete.innerHTML = `
            <div class="bilhete-cabecalho">
                <span class="numero-ingresso"></span>
                <span>INGRESSO DIGITAL</span>
            </div>

            <div class="bilhete-conteudo">

                <img class="bilhete-poster">

                <div class="bilhete-dados">
                    <h3 class="bilhete-titulo"></h3>

                    <p class="bilhete-horario"></p>

                    <p class="bilhete-poltronas"></p>

                    <p class="bilhete-quantidade"></p>

                    <strong class="bilhete-valor"></strong>
                </div>

            </div>

            <div class="bilhete-acoes">

                <button class="btn-alterar">
                    Alterar poltronas
                </button>

                <button class="btn-cancelar">
                    Cancelar
                </button>

            </div>
        `;

        const imagem = bilhete.querySelector(".bilhete-poster");
        const poster = obterPoster(ingresso.poster);

        if (poster) {
            imagem.src = poster;
        }

        imagem.alt = ingresso.titulo;

        bilhete.querySelector(".numero-ingresso")
            .textContent = `CINEPRINHO #${ingresso.id}`;

        bilhete.querySelector(".bilhete-titulo")
            .textContent = ingresso.titulo;

        bilhete.querySelector(".bilhete-horario")
            .textContent = `Sessão: ${ingresso.horario}`;

        bilhete.querySelector(".bilhete-poltronas")
            .textContent = `Poltronas: ${ingresso.poltronas.join(", ")}`;

        bilhete.querySelector(".bilhete-quantidade")
            .textContent = `${ingresso.poltronas.length} ingresso(s)`;

        bilhete.querySelector(".bilhete-valor")
            .textContent = ingresso.valorTotal.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

        bilhete.querySelector(".btn-cancelar")
            .addEventListener("click", () => {
                cancelarCompra(ingresso.id);
        });

        bilhete.querySelector(".btn-alterar")
            .addEventListener("click", () => {
                editarCompra(ingresso);
        });

        lista.appendChild(bilhete);
    });
}


function editarCompra(ingresso) {

    const filme = {
        id: ingresso.filmeId,
        title: ingresso.titulo,
        poster_path: ingresso.poster
    };

    abrirPoltronas(
        filme,
        ingresso.horario,
        ingresso
    );
}

async function cancelarCompra(id) {

    const confirmado = confirm(
        "Deseja realmente cancelar esta compra?"
    );

    if (!confirmado) {
        return;
    }

    try {

        const sucesso = await cancelarIngresso(id);

        if (!sucesso) {
            throw new Error("Erro ao cancelar ingresso");
        }

        await carregarIngressos();

    } catch (erro) {

        alert("Não foi possível cancelar a compra.");
        console.error(erro);
    }
}

carregarIngressos();