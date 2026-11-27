import type { Personagem } from "./tipos";

const BASE = import.meta.env.BASE_URL;

export async function buscarPersonagens(): Promise<Personagem[]> {
    const resposta = await fetch(BASE + "personagens.json");

    if (!resposta.ok) {
        throw new Error("Falha ao buscar personagens: " + resposta.status);
    }

    const dados: Personagem[] = await resposta.json();

    return dados.map((p) => ({
        ...p,
        imagem: BASE + p.imagem.replace(/^\//, ""),
    }));
}