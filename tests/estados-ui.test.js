// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

const html = readFileSync("index.html", "utf8");
const corpo = html.match(/<body>([\s\S]*)<\/body>/)[1]
  .replace(/<script[\s\S]*?<\/script>/g, "");

describe("estados da UI", () => {
  it("carregando, sucesso, erro de entrada vazia e vazio de link sem prompt", async () => {
    document.body.innerHTML = corpo;
    await import("../src/main.js");
    const estado = document.querySelector("#estado");
    const entrada = document.querySelector("#entrada");
    const analisar = document.querySelector("#analisar");
    // Nascimento: exemplo da dobra carregado, estado carregando visível.
    expect(estado.textContent).toContain("Carregando");
    await vi.waitFor(() => expect(estado.textContent).toContain("Análise pronta"));
    expect(document.body.textContent).toContain("Abaixo da dobra");
    expect(document.querySelector("#motivo-trava").textContent).toContain("Travado");
    // Erro: entrada vazia.
    entrada.value = "";
    analisar.click();
    expect(estado.textContent).toContain("Carregando");
    await vi.waitFor(() => expect(estado.textContent).toContain("Cole um link ou texto primeiro"));
    expect(estado.className).toContain("erro");
    expect(document.querySelector("#secao-resultado").hidden).toBe(true);
    // Vazio: link sem prompt embutido, destino nunca buscado.
    entrada.value = "https://exemplo.com/sem-prompt";
    analisar.click();
    await vi.waitFor(() => expect(document.body.textContent).toContain("Nenhum prompt extraído"));
    // Sucesso: prompt limpo pelo caso embutido.
    const botoes = [...document.querySelectorAll("#botoes-casos button")];
    botoes.find((b) => b.textContent === "Prompt limpo e curto").click();
    await vi.waitFor(() => expect(document.body.textContent).toContain("Sem trecho oculto"));
    expect(estado.className).toContain("ok");
  });
});
