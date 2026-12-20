// Servidor estático local para conferência visual. Só leitura, só a raiz.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const raiz = new URL("../", import.meta.url).pathname;
const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json", ".txt": "text/plain", ".xml": "application/xml" };
const porta = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  const caminho = normalize(join(raiz, req.url === "/" ? "index.html" : decodeURIComponent(req.url.split("?")[0])));
  if (!caminho.startsWith(raiz)) { res.writeHead(403).end("fora da raiz"); return; }
  try {
    const dados = await readFile(caminho);
    res.writeHead(200, { "content-type": tipos[extname(caminho)] || "application/octet-stream" }).end(dados);
  } catch { res.writeHead(404).end("não encontrado"); }
}).listen(porta, () => console.log(`http://127.0.0.1:${porta}/`));
