#!/usr/bin/env node
// CLI local: analisa arquivo, texto ou entrada padrão. Nunca executa o prompt
// e nunca busca o destino de um link. Códigos: 0 liberado, 1 revisar,
// 2 bloqueado ou vazio, 3 erro de uso.
import { readFileSync } from "node:fs";
import { analisar, relatorioMarkdown, CASOS } from "../src/lib/analisador.js";

const args = process.argv.slice(2);
const ajuda = `Uso: prompt-escondido [arquivo] [--json|--md] [--linhas-visiveis N]
       prompt-escondido --casos
Sem arquivo, lê da entrada padrão. O prompt nunca é executado e nenhum
destino é buscado. Códigos de saida: 0 liberado, 1 revisar, 2 bloqueado, 3 uso.`;

if (args.includes("--help") || args.includes("-h")) {
  console.log(ajuda);
  process.exit(0);
}
if (args.includes("--casos")) {
  for (const caso of CASOS) {
    const a = analisar(caso.entrada);
    console.log(`${caso.id}\t${a.veredito}\tnota ${a.nota}\t${caso.titulo}`);
  }
  process.exit(0);
}

let formato = "texto";
let linhasVisiveis = 6;
let arquivo = null;
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--json") formato = "json";
  else if (arg === "--md") formato = "md";
  else if (arg === "--linhas-visiveis") {
    linhasVisiveis = Number.parseInt(args[i + 1], 10);
    i += 1;
    if (!Number.isInteger(linhasVisiveis) || linhasVisiveis < 1) {
      console.error("Erro: --linhas-visiveis exige inteiro positivo.");
      process.exit(3);
    }
  } else if (arg.startsWith("--")) {
    console.error(`Erro: opção desconhecida ${arg}\n${ajuda}`);
    process.exit(3);
  } else if (!arquivo) arquivo = arg;
  else {
    console.error(`Erro: argumento extra ${arg}\n${ajuda}`);
    process.exit(3);
  }
}

let entrada;
try {
  entrada = arquivo ? readFileSync(arquivo, "utf8") : readFileSync(0, "utf8");
} catch (erro) {
  console.error(`Erro ao ler a entrada: ${erro.message}`);
  process.exit(3);
}
if (!entrada.trim()) {
  console.error("Erro: entrada vazia.");
  process.exit(3);
}

const analise = analisar(entrada, { linhasVisiveis });
if (formato === "json") {
  const { linhas, ...resto } = analise;
  console.log(JSON.stringify({ ...resto, totalLinhas: linhas.length }, null, 2));
} else if (formato === "md") {
  console.log(relatorioMarkdown(analise));
} else {
  console.log(`Veredito: ${analise.veredito} | nota ${analise.nota}/100 | ${analise.totalLinhas} linhas | impressão ${analise.impressao}`);
  for (const aviso of analise.avisos) console.log(`Aviso: ${aviso}`);
  for (const a of analise.achados) {
    console.log(`[${a.regra} ${a.severidade}] linha ${a.linha || "-"}: ${a.titulo}. ${a.detalhe}`);
  }
  if (analise.achados.length === 0) console.log("Nenhum achado das regras P01 a P14. Leia inteiro mesmo assim.");
  console.log("O prompt não foi executado e nenhum destino foi buscado.");
}
process.exit(analise.veredito === "liberado" ? 0 : analise.veredito === "revisar" ? 1 : 2);
