import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const css = readFileSync("src/styles.css", "utf8");
const html = readFileSync("index.html", "utf8");
describe("personalidade mesa de luz de revisão", () => {
  it("papel creme, tinta roxa, magenta da dobra e marca-texto; sem paleta Armadaine", () => {
    expect(css).toContain("--papel:#f7f0df");
    expect(css).toContain("--tinta:#2a1a4a");
    expect(css).toContain("--magenta:#c2185b");
    expect(css).toContain("--marca:#ffd60a");
    expect(html).toContain("Prompt Escondido");
    expect(readFileSync("src/main.js", "utf8")).toContain("Abaixo da dobra");
    expect(css.toLowerCase()).not.toContain("#0a1628");
    expect(css.toLowerCase()).not.toContain("#00d4b8");
    expect(css.toLowerCase()).not.toContain("#ffb020");
  });
  it("nenhum caminho de execução nem de rede em src/bin (trava)", () => {
    for (const f of ["src/main.js", "src/lib/analisador.js", "bin/prompt-escondido.mjs"]) {
      const codigo = readFileSync(f, "utf8");
      expect(codigo, f).not.toMatch(/child_process|execSync|spawnSync|\beval\s*\(/);
      expect(codigo, f).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|new WebSocket/);
    }
  });
  it("sem travessão no texto público principal", () => {
    for (const f of ["index.html", "src/main.js"]) expect(readFileSync(f, "utf8"), f).not.toContain("\u2014");
  });
});
