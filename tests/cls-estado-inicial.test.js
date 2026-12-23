import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ler = (p) => readFileSync(join(process.cwd(), p), "utf8");

// Regressao AUD-04 23/12/2026: CLS de 0,282 em desktop 1440 e 0,202 em
// 1920. Causa provada: os botoes de exemplo e a secao de resultado so
// existiam depois do JavaScript, empurrando o campo de texto, as acoes
// e o painel de regras. O estado inicial completo passa a vir no HTML.
describe("regressao cls-estado-inicial (AUD-04 23/12/2026)", () => {
  it("botoes de exemplo e exemplo inicial presentes no HTML", () => {
    const html = ler("index.html");
    for (const titulo of [
      "Prompt limpo e curto",
      "Instrução abaixo da dobra (padrão do caso Zed)",
      "Unicode invisível entre as palavras",
      "Controle bidirecional invertendo a leitura",
      "Sigilo depois do separador",
      "Deep link com prompt embutido",
    ]) {
      expect(html).toContain(`<button type="button">${titulo}</button>`);
    }
    expect(html).toContain("Escreva uma função FizzBuzz em Python.");
  });

  it("resultado do exemplo inicial presente no HTML, sem depender de JavaScript", () => {
    const html = ler("index.html");
    expect(html).not.toContain('hidden id="secao-resultado"');
    expect(html).toContain("Bloqueado para envio sem leitura");
    expect(html).toContain("Abaixo da dobra: é aqui que a instrução escondida viaja");
    expect(html).toContain("P01 crítica, linha 3: 8 linhas em branco em sequência.");
    expect(html).toContain("Análise pronta: 11 linhas, 5 achado(s), veredito bloqueado.");
  });

  it("JavaScript reaproveita os botoes pre-renderizados, sem duplicar", () => {
    const main = ler("src/main.js");
    expect(main).toContain('querySelectorAll("button")');
  });
});
