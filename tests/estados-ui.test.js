// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

// Parser de verdade no lugar de regex de tag: regex nao reconhece
// <SCRIPT> maiusculo nem fechamento com atributo, e remover uma vez
// pode remontar a tag a partir de pedacos aninhados. O DOMParser
// interpreta como o navegador, e a remocao e por elemento.
function corpoSemScripts(htmlFonte) {
  const documento = new DOMParser().parseFromString(htmlFonte, "text/html");
  for (const elemento of documento.body.querySelectorAll("*")) {
    const nome = elemento.localName;
    const executavel = ["script", "iframe", "object", "embed"].includes(nome);
    const nomeInvalido = !/^[a-z][a-z0-9-]*$/.test(nome);
    if (executavel) {
      elemento.remove();
      continue;
    }
    if (nomeInvalido) {
      // Desembrulha sem recriar tag: os filhos voltam como nos, e um
      // script filho continua na lista e e removido na sua vez.
      elemento.replaceWith(...elemento.childNodes);
      continue;
    }
    for (const atributo of [...elemento.attributes]) {
      // Esquema perigoso completo, sem espaco nem controle no meio:
      // javascript:, data: e vbscript: sao recusados por igual.
      const valor = atributo.value.replace(/[\u0000-\u0020]/g, "").toLowerCase();
      const esquemaPerigoso = /^(?:javascript|data|vbscript):/.test(valor);
      if (atributo.name.startsWith("on") || esquemaPerigoso) {
        elemento.removeAttribute(atributo.name);
      }
    }
  }
  return documento.body.innerHTML;
}

const html = readFileSync("index.html", "utf8");
const corpo = corpoSemScripts(html);

describe("sanitizacao do corpo para o teste de estados", () => {
  it("remove script maiusculo, fechamento com atributo e tag remontada", () => {
    const casos = [
      "<body><p>antes</p><SCRIPT>alert(1)</SCRIPT><p>depois</p></body>",
      '<body><script>alert(1)</script foo="bar"><p>depois</p></body>',
      "<body><scrip<script>removido</script>t>alert(1)</script><p>depois</p></body>",
      '<body><p onclick="alert(1)">antes</p><a href="javascript:alert(1)">depois</a></body>',
      '<body><a href="data:text/html,alert(1)">antes</a><a href="vbscript:alert(1)">depois</a></body>',
      '<body><a href="java\tscript:alert(1)">antes</a><p>depois</p></body>',
    ];
    for (const caso of casos) {
      const resultado = corpoSemScripts(caso);
      const relido = new DOMParser().parseFromString(resultado, "text/html");
      expect(relido.querySelector("script")).toBeNull();
      expect(resultado).not.toMatch(/<script/i);
      expect(resultado).not.toMatch(/onclick|javascript:|data:text|vbscript:/i);
      expect(relido.body.textContent).toContain("depois");
      expect(relido.body.textContent).not.toContain("alert(1)</script");
    }
  });

  it("mantem o corpo real da pagina sem nenhum script", () => {
    const relido = new DOMParser().parseFromString(corpo, "text/html");
    expect(relido.querySelector("script")).toBeNull();
    expect(relido.querySelector("#entrada")).not.toBeNull();
    expect(relido.querySelector("#analisar")).not.toBeNull();
  });
});

describe("estados da UI", () => {
  it("carregando, sucesso, erro de entrada vazia e vazio de link sem prompt", async () => {
    document.body.innerHTML = corpo;
    await import("../src/main.js");
    const estado = document.querySelector("#estado");
    const entrada = document.querySelector("#entrada");
    const analisar = document.querySelector("#analisar");
    // Nascimento: exemplo da dobra pre-renderizado no HTML, sem piscar
    // o estado de carregamento por cima dele (CLS, AUD-04 23/12/2026).
    expect(estado.textContent).toContain("Análise pronta");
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
