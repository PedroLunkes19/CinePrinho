import { obterPoster } from "../services/filmesService.js";
import { listarIngressos, comprarIngresso, alterarIngresso } from "../services/ingressosService.js";

const FILEIRAS = ["A", "B", "C", "D", "E", "F"];
const COLUNAS = 8;
const PRECO_INGRESSO = 25;

let filmeSelecionado = null;
let horarioSelecionado = null;
let ingressoEmEdicao = null;

let poltronasSelecionadas = [];
let poltronasOcupadas = [];

const modal = document.getElementById("modal-poltronas");
const mapa = document.getElementById("mapa-poltronas");

const botaoConfirmar = document.getElementById("confirmar-compra");

export async function abrirPoltronas(
    filme,
    horario,
    ingresso = null
) {

    filmeSelecionado = filme;
    horarioSelecionado = horario;

    ingressoEmEdicao = ingresso;

    poltronasSelecionadas = ingresso
        ? [...ingresso.poltronas]
        : [];

    poltronasOcupadas = [];

    botaoConfirmar.textContent = ingresso
        ? "Salvar alterações"
        : "Confirmar compra";

    document.getElementById("poltronas-titulo")
        .textContent = filme.title;

    document.getElementById("poltronas-sessao")
        .textContent = `Sessão: ${horario}`;

    const imagem = document.getElementById("poltronas-poster");
    const poster = obterPoster(filme.poster_path);

    imagem.alt = filme.title;

    if (poster) {
        imagem.src = poster;
    } else {
        imagem.removeAttribute("src");
    }

    try {

        await carregarPoltronasOcupadas();

        gerarPoltronas();
        atualizarResumo();

        modal.showModal();

    } catch (erro) {

        alert("Não foi possível consultar as poltronas.");
        console.error(erro);
    }
}


document.getElementById("fechar-poltronas")
    .addEventListener("click", () => {
        modal.close();
    });




function criarPoltrona(lugar, numero) {
    const botao = document.createElement("button");

    botao.classList.add("poltrona");
    botao.title = lugar;
    botao.setAttribute("aria-label", lugar);

    botao.innerHTML = `
        <svg viewBox="0 0 36 36">

            <rect class="encosto"
                x="5" y="2" width="26"
                height="23" rx="6"/>

            <rect class="assento"
                x="7" y="20" width="22"
                height="11" rx="4"/>

            <rect class="braco"
                x="1" y="13" width="6"
                height="18" rx="3"/>

            <rect class="braco"
                x="29" y="13" width="6"
                height="18" rx="3"/>

            <text x="18" y="16"
                text-anchor="middle">
                ${numero}
            </text>

        </svg>
    `;

    if (poltronasOcupadas.includes(lugar)) {
        botao.classList.add("ocupada");
        botao.disabled = true;
    } else if (poltronasSelecionadas.includes(lugar)) {
        botao.classList.add("selecionada");
    }

    botao.addEventListener("click", () => {
        selecionarPoltrona(lugar, botao);
    });

    return botao;
}

function gerarPoltronas() {
    mapa.innerHTML = "";

    FILEIRAS.forEach(letra => {
        const fileira = document.createElement("div");
        fileira.classList.add("fileira");

        const identificador = document.createElement("span");
        identificador.textContent = letra;

        fileira.appendChild(identificador);

        for (let numero = 1; numero <= COLUNAS; numero++) {

            const lugar = letra + numero;

            const botao = criarPoltrona(lugar, numero);

            fileira.appendChild(botao);
        }

        mapa.appendChild(fileira);
    });
}


function selecionarPoltrona(lugar, botao) {

    if (poltronasSelecionadas.includes(lugar)) {

        poltronasSelecionadas =
            poltronasSelecionadas.filter(p => p !== lugar);

        botao.classList.remove("selecionada");

    } else {

        poltronasSelecionadas.push(lugar);

        botao.classList.add("selecionada");
    }

    atualizarResumo();
}

async function carregarPoltronasOcupadas() {

    const ingressos = await listarIngressos();

    const ingressosSessao = ingressos.filter(ingresso =>

        ingresso.filmeId === filmeSelecionado.id &&

        ingresso.horario === horarioSelecionado &&

        ingresso.id !== ingressoEmEdicao?.id
    );

    poltronasOcupadas = ingressosSessao.flatMap(
        ingresso => ingresso.poltronas
    );
}

function atualizarResumo() {

    const quantidade = poltronasSelecionadas.length;
    const total = quantidade * PRECO_INGRESSO;

    document.getElementById("lugares-selecionados")
        .textContent = poltronasSelecionadas.join(", ") || "Nenhuma";

    document.getElementById("quantidade-ingressos")
        .textContent = quantidade;

    document.getElementById("valor-total")
        .textContent = total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    botaoConfirmar.disabled = quantidade === 0;
}

let salvando = false;

async function confirmarCompra() {

    if (poltronasSelecionadas.length === 0 || salvando) {
        return;
    }

    salvando = true;
    botaoConfirmar.disabled = true;

    // Bloqueia alterações enquanto a requisição é executada.
    mapa.inert = true;

    try {

        await carregarPoltronasOcupadas();

        const existeConflito = poltronasSelecionadas.some(
            lugar => poltronasOcupadas.includes(lugar)
        );

        if (existeConflito) {

            alert("Algumas poltronas não estão mais disponíveis.");

            poltronasSelecionadas = poltronasSelecionadas.filter(
                lugar => !poltronasOcupadas.includes(lugar)
            );

            gerarPoltronas();

            return;
        }

        const dados = {
            poltronas: [...poltronasSelecionadas],

            valorTotal:
                poltronasSelecionadas.length *
                PRECO_INGRESSO
        };

        if (ingressoEmEdicao) {

            await alterarIngresso(
                ingressoEmEdicao.id,
                dados
            );

            alert("Ingresso alterado com sucesso!");

        } else {

            const ingresso = {
                filmeId: filmeSelecionado.id,
                titulo: filmeSelecionado.title,
                poster: filmeSelecionado.poster_path,
                horario: horarioSelecionado,
                precoUnitario: PRECO_INGRESSO,
                ...dados
            };

            await comprarIngresso(ingresso);

            alert("Compra realizada com sucesso!");
        }

        modal.close();

        window.location.href =
            "/pages/cliente/meus-ingressos.html";

    } catch (erro) {

        alert("Não foi possível salvar o ingresso.");
        console.error(erro);

    } finally {

        salvando = false;
        mapa.inert = false;

        atualizarResumo();
    }
}

botaoConfirmar.addEventListener("click", confirmarCompra);