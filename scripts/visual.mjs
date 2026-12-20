// Conferência visual: sobe a página local, tira screenshot nos três
// viewports e confere o DOM renderizado. Falha alto sem navegador.
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";

const porta = 4179;
const servidor = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: String(porta) }, stdio: "ignore",
});
const chrome = process.env.CHROME_BIN || "google-chrome";
const viewports = [
  ["desktop-1440x900", "1440,900"],
  ["tablet-768x1024", "768,1024"],
  ["mobile-390x844", "390,844"],
];
try {
  await new Promise((resolve) => setTimeout(resolve, 800));
  mkdirSync("tests/visual/baselines", { recursive: true });
  for (const [nome, tamanho] of viewports) {
    const destino = `tests/visual/baselines/${nome}.png`;
    execFileSync(chrome, [
      "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
      `--window-size=${tamanho}`, `--screenshot=${destino}`,
      `http://127.0.0.1:${porta}/`,
    ], { stdio: "pipe", timeout: 60000 });
    const bytes = statSync(destino).size;
    if (bytes < 5000) throw new Error(`screenshot suspeito de tela vazia: ${nome} com ${bytes} bytes`);
    console.log(`${nome}: ${bytes} bytes`);
  }
  const dom = execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--no-sandbox", "--dump-dom",
    `http://127.0.0.1:${porta}/`,
  ], { encoding: "utf8", timeout: 60000 });
  for (const trecho of ["Prompt Escondido", "Abaixo da dobra", "Travado:", "P01"]) {
    if (!dom.includes(trecho)) throw new Error(`DOM sem o trecho esperado: ${trecho}`);
  }
  if (dom.includes("undefined")) throw new Error("DOM contém undefined");
  console.log("visual: DOM renderizado com análise, dobra e trava; sem undefined");
} finally {
  servidor.kill();
}
