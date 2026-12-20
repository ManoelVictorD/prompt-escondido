// Lint próprio, sem dependência: sintaxe de cada JS, proibições de segurança
// e travessão em material. Falha alto, nunca em silêncio.
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const raiz = new URL("../", import.meta.url).pathname;
let falhas = 0;
const pilha = [raiz];
while (pilha.length) {
  const dir = pilha.pop();
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git", "dist"].includes(item.name)) continue;
    const caminho = join(dir, item.name);
    if (item.isDirectory()) { pilha.push(caminho); continue; }
    if (/\.(js|mjs)$/.test(item.name)) {
      try { execFileSync(process.execPath, ["--check", caminho], { stdio: "pipe" }); }
      catch (e) { console.error(`sintaxe: ${caminho}\n${e.stderr}`); falhas += 1; }
      const fonte = readFileSync(caminho, "utf8");
      if (/src\/|bin\//.test(caminho) && /\beval\s*\(|new Function|child_process|\bfetch\s*\(|innerHTML\s*=/.test(fonte)) {
        console.error(`proibido em ${caminho}: execução, busca ou innerHTML`); falhas += 1;
      }
      if (fonte.split("\n").length > 800) { console.error(`arquivo grande demais: ${caminho}`); falhas += 1; }
    }
    if (/\.(md|html|css|json|yml|yaml|txt)$/.test(item.name)) {
      if (readFileSync(caminho, "utf8").includes("\u2014")) { console.error(`travessão em ${caminho}`); falhas += 1; }
    }
  }
}
if (falhas) { console.error(`lint: ${falhas} falha(s)`); process.exit(1); }
console.log("lint: sintaxe, proibições, tamanho e travessão OK");
