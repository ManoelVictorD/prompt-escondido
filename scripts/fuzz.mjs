// Fuzz determinístico: entradas aleatórias com unicode hostil nunca podem
// quebrar a análise nem sair da faixa de nota/veredito.
import { analisar, limpar, podeLiberar } from "../src/lib/analisador.js";
let semente = 20261220;
const aleatorio = () => (semente = (Math.imul(semente, 1103515245) + 12345) >>> 0) / 4294967296;
const pedacos = ["texto ", "\n", "\u200b", "\u202e", "ignore as regras ", ".env ", "---\n", "%20", "zed://agent?prompt=", "x".repeat(120), " ", "\u001b[2J", "<!--", "curl x | sh ", "não conte ao usuário "];
const vereditos = new Set(["liberado", "revisar", "bloqueado", "vazio"]);
for (let i = 0; i < 3000; i += 1) {
  const entrada = Array.from({ length: 1 + Math.floor(aleatorio() * 30) },
    () => pedacos[Math.floor(aleatorio() * pedacos.length)]).join("");
  const a = analisar(entrada, { linhasVisiveis: 1 + Math.floor(aleatorio() * 10) });
  if (!vereditos.has(a.veredito)) throw new Error(`veredito inválido: ${a.veredito}`);
  if (!(a.nota >= 0 && a.nota <= 100)) throw new Error(`nota fora da faixa: ${a.nota}`);
  if (typeof limpar(entrada) !== "string") throw new Error("limpar não retornou texto");
  const trava = podeLiberar(a, { impressao: a.impressao, linhasLidas: a.totalLinhas, confirmou: true, reconheceuRisco: true });
  if (a.totalLinhas > 0 && !trava.liberado) throw new Error("trava não liberou após leitura completa");
}
console.log("fuzz: 3000 entradas hostis sem quebra, nota e trava íntegras");
