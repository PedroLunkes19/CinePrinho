
const API_URL = "/filmes";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export async function listarFilmes() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Erro ao carregar filmes");
    }

    return await response.json();
}

export function obterPoster(posterPath) {
    if (!posterPath) {
        return null;
    }

    return IMAGE_URL + posterPath;
}
