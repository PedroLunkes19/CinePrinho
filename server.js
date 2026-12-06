
const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.static("src"));

app.get("/filmes", async (req, res) => {
    try {
        const response = await fetch(
            "https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&region=BR",
            {
                headers: {
                    Authorization: `Bearer ${process.env.TMDB_TOKEN}`
                }
            }
        );

        if (!response.ok) {
            return res.status(response.status).json({
                erro: "Erro ao consultar a TMDB"
            });
        }

        const dados = await response.json();

        res.json(dados.results);

    } catch (erro) {
        res.status(500).json({
            erro: "Erro ao buscar filmes"
        });
    }
});

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});
