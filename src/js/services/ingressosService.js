const API_URL = "http://localhost:3000/ingressos";

export async function listarIngressos() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Erro ao consultar ingressos");
    }

    return await response.json();
}

export async function comprarIngresso(ingresso) {

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ingresso)
    });

    if (!response.ok) {
        throw new Error("Erro ao registrar ingresso");
    }

    return await response.json();
}

export async function alterarIngresso(id, dados) {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!response.ok) {
        throw new Error("Erro ao alterar ingresso");
    }

    return await response.json();
}

export async function cancelarIngresso(id) {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    return response.ok;
}